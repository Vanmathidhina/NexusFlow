#!/bin/bash

# NexusFlow One-Click Deployment Script for Google Cloud Run
# 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀 🚀

# 1. Configuration
# Load .env file
if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

PROJECT_ID=$GCP_PROJECT_ID
REGION="us-central1"

echo "Using Project ID: $PROJECT_ID"
echo "Deploying to Region: $REGION"

# Ensure we are in the correct project
gcloud config set project $PROJECT_ID

# 2. Deploy Backend
echo "📦 Deploying Backend to Cloud Run..."
cd backend
gcloud run deploy nexus-backend \
  --source . \
  --region $REGION \
  --allow-unauthenticated \
  --project $PROJECT_ID \
  --set-env-vars="GEMINI_API_KEY=$GEMINI_API_KEY"

# Get the Backend URL
BACKEND_URL=$(gcloud run services describe nexus-backend --region $REGION --project $PROJECT_ID --format='value(status.url)')
echo "✅ Backend deployed at: $BACKEND_URL"

# 3. Deploy Frontend
echo "📦 Deploying Frontend to Cloud Run..."
cd ../frontend
gcloud run deploy nexus-frontend \
  --source . \
  --region $REGION \
  --allow-unauthenticated \
  --project $PROJECT_ID \
  --set-env-vars="NEXT_PUBLIC_BACKEND_URL=$BACKEND_URL"

# Get the Frontend URL
FRONTEND_URL=$(gcloud run services describe nexus-frontend --region $REGION --project $PROJECT_ID --format='value(status.url)')


echo "🚀 SUCCESS! Your app is live!"
echo "🔗 Frontend: $FRONTEND_URL"
echo "🔗 Backend: $BACKEND_URL"
