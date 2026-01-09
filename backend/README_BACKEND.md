# SENTINEL Local Backend

This backend replaces the Azure-based architecture with a fully local Python stack.

## Tech Stack
- **Framework**: FastAPI
- **Database**: SQLite (local `sentinel.db` file)
- **ML Models**: 
  - Text: HuggingFace Transformers (DistilBERT)
  - Voice: SpeechRecognition + Librosa
- **Auth**: JWT (OAuth2)

## Setup & Run

### 1. Install Dependencies
(If not already done)
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

> **Note**: This includes PyTorch and Transformers, which may take time to download.

### 2. Run the Server
```bash
cd backend
uvicorn app.main:app --reload
```
The server will start at `http://localhost:8000`.

### 3. API Documentation
Open `http://localhost:8000/docs` to see the interactive Swagger UI and test endpoints manually.

## Directory Structure
- `app/main.py`: Entry point & CORS
- `app/api/`: API Endpoints (`auth`, `checkin`, `risk`)
- `app/services/ml_service.py`: Local ML logic
- `app/models/`: Database models
- `sentinel.db`: SQLite database (auto-created on first run)

## Frontend Integration
The frontend `vite.config.ts` has been configured to proxy `/api` requests to this backend.
