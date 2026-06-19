# 🎬 AI Content Production Engine
A full-stack, containerized AI production dashboard designed to automate the creation of YouTube SEO metadata, 3D animation scripts (Blender), and general educational content. 
This engine is built with a separated presentation layer (React) and business logic layer (FastAPI) to ensure a modular, scalable, and enterprise-grade architecture.

## 🏗️ System Architecture
The project is divided into two distinct environments communicating via HTTP REST APIs:

1. **Backend (`FastGen-api`)**: A Dockerized FastAPI Python server acting as the "kitchen." It handles all secure AI model routing, prompt engineering, and file generation.
2. **Frontend (`fastgen-ui`)**: A Vite + React web application acting as the "dining room." It provides a sleek, dark-themed UI for creators to interface with the AI models.

## ✨ Core Features

* **🎥 YouTube Production Suite**
  * **SEO Metadata Generation**: Automatically generates optimized titles, descriptions, and tags tailored for young children and toddlers.
  * **3D Script Writer**: Transforms basic video ideas into structured Blender animation cues, specifically formatted for character animations (e.g., Praa the strawberry).
* **🤖 General Content Assistant**
  * Open-ended AI generation for writing tweets, drafting educational worksheets, or brainstorming new character adventures.
* **🐳 Infrastructure as Code**
  * Fully containerized backend using Docker and `docker-compose` for instant, environment-agnostic deployment.

## 🚀 Getting Started

### 1. Starting the Backend (Docker)
Ensure Docker Desktop is running on your machine.
```bash
cd FastGen-api

# Build the isolated Python environment and start the API in detached mode
docker-compose up -d --build

The API will be live at: http://127.0.0.1:8000
Interactive API Documentation (Swagger): http://127.0.0.1:8000/docs

2. Starting the Frontend (React)
Open a new terminal window to start the user interface.

cd fastgen-ui
# Install dependencies (only required the first time)
npm install
# Start the Vite development server
npm run dev

Frontend:React, Vite, Axios (Network Requests), Vanilla CSS (Dark Theme UI)
Backend:Python 3.x, FastAPI, Uvicorn, Docker & Docker Compose
