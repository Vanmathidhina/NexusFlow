from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
import os
import google.generativeai as genai
from pydantic import BaseModel
from typing import List, Optional
import firebase_admin
from firebase_admin import credentials, firestore

app = FastAPI(title="NexusFlow API")

# Initialize Firebase Admin
service_account_path = os.getenv("FIREBASE_SERVICE_ACCOUNT_PATH")
if service_account_path and os.path.exists(service_account_path):
    cred = credentials.Certificate(service_account_path)
    firebase_admin.initialize_app(cred)
    db = firestore.client()
else:
    print("Firebase Service Account not found, running without Firestore.")
    db = None

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_security_headers(request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    return response

# Gemini Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

from pydantic import BaseModel, Field, StringConstraints
from typing import Annotated

class AIRequest(BaseModel):
    prompt: Annotated[str, StringConstraints(min_length=5, max_length=1000, strip_whitespace=True)] = Field(
        ..., 
        description="The project description to generate tasks for."
    )

@app.get("/")
async def root():
    """
    Health check endpoint.
    Returns the current status of the NexusFlow API.
    """
    return {"status": "online", "message": "NexusFlow API is running"}

@app.post("/api/ai/generate-tasks")
async def generate_tasks(request: AIRequest):
    """
    AI Task Generation endpoint.
    Uses Google Gemini Pro to generate structured project tasks 
    from a user-provided text prompt.
    """
    if not request.prompt or len(request.prompt) < 5:
        raise HTTPException(status_code=400, detail="Project description is too short.")

    if not GEMINI_API_KEY:
        return {"response": "Gemini API key not configured. Here are some default tasks:\n- Set up project\n- Design UI\n- Implement Backend"}
    
    try:
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content(
            f"You are an expert project manager. Breakdown the following project description into a structured list of tasks with priorities and estimates: {request.prompt}"
        )
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run(app, host="0.0.0.0", port=port)
