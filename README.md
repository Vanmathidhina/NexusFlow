# 🚀 NexusFlow — AI-Powered Team Collaboration Platform

<div align="center">

**Simplify workflows. Improve visibility. Empower teams.**

[![Built with Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![Deployed on Cloud Run](https://img.shields.io/badge/Deployed-Cloud%20Run-4285F4?logo=google-cloud&logoColor=white)](https://cloud.google.com/run)
[![Firebase](https://img.shields.io/badge/Backend-Firebase-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)

</div>

---

## 🎯 Problem Statement

> Design a platform that improves team coordination and communication. The system should simplify workflows and improve visibility of tasks.

## ✨ Features

### 🤖 AI-Powered Task Management
- **Smart Task Breakdown**: Describe your project in natural language → Gemini AI generates structured tasks with priorities, deadlines, and effort estimates
- **AI Daily Standup**: Automatic daily summary of team progress and blockers
- **Workflow Suggestions**: AI analyzes team patterns and suggests optimizations

### 📋 Visual Project Boards
- **Kanban Boards**: Drag-and-drop task management with customizable columns
- **Timeline View**: Gantt-chart style project timeline
- **Multiple Views**: Switch between Board, List, and Calendar views

### 📊 Real-Time Analytics
- **Team Dashboard**: Live progress tracking with burndown charts
- **Workload Distribution**: Visual team capacity planning
- **Bottleneck Detection**: AI identifies workflow bottlenecks

### 💬 Integrated Communication
- **Task-Linked Chat**: Contextual messaging tied to specific tasks
- **Smart Notifications**: AI-prioritized alerts so nothing important is missed

### 🔒 Enterprise-Grade Security
- **Google Authentication**: Secure sign-in via Firebase Auth
- **Secret Manager**: All API keys stored in Google Cloud Secret Manager
- **Role-Based Access**: Team roles with granular permissions

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│              Google Cloud Run                    │
│  ┌─────────────┐     ┌─────────────────────┐   │
│  │  Next.js     │◄───►│  FastAPI Backend     │   │
│  │  Frontend    │     │  + Gemini AI         │   │
│  └─────────────┘     └──────────┬──────────┘   │
│                                  │               │
│         ┌────────────────────────┼──────┐       │
│         ▼                        ▼      ▼       │
│  ┌─────────────┐  ┌──────────┐ ┌──────────┐   │
│  │  Firestore   │  │ Firebase │ │  Secret  │   │
│  │  Database    │  │   Auth   │ │  Manager │   │
│  └─────────────┘  └──────────┘ └──────────┘   │
└─────────────────────────────────────────────────┘
```

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React, Vanilla CSS |
| Backend | Python FastAPI |
| AI Engine | Google Gemini API |
| Database | Firebase Firestore |
| Authentication | Firebase Auth (Google Sign-In) |
| Secrets | Google Cloud Secret Manager |
| Deployment | Google Cloud Run |
| Containerization | Docker |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker
- Google Cloud SDK (`gcloud`)

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/NexusFlow.git
cd NexusFlow

# Copy environment variables
cp .env.example .env
# Edit .env with your API keys

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && pip install -r requirements.txt && cd ..

# Run with Docker
docker-compose up --build
```

### Access
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 📝 Google Services Used

1. **Google Gemini AI** — Intelligent task breakdown and workflow suggestions
2. **Firebase Authentication** — Secure Google Sign-In
3. **Firebase Firestore** — Real-time NoSQL database
4. **Google Cloud Run** — Serverless container deployment
5. **Google Cloud Secret Manager** — Secure secrets storage
6. **Google Cloud Logging** — Application monitoring
7. **Google Artifact Registry** — Docker image storage

## 📄 License

MIT License — Built for PromptWars Hackathon 2026
