import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_root():
    """Test the base API endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"status": "online", "message": "NexusFlow API is running"}

def test_ai_generate_tasks_invalid():
    """Test AI endpoint with missing data."""
    response = client.post("/api/ai/generate-tasks", json={})
    assert response.status_code == 422  # Validation Error

def test_cors_headers():
    """Test that CORS headers are present."""
    response = client.options("/api/ai/generate-tasks", headers={
        "Origin": "http://localhost:3000",
        "Access-Control-Request-Method": "POST"
    })
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == "*"
