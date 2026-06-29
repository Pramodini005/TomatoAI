# Installation Guide

## Prerequisites
- Node.js (v20+)
- Python (3.11+)
- Docker (optional, for containerized deployment)

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and activate it:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   venv\Scripts\activate     # Windows
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy environment file and configure:
   ```bash
   cp .env.example .env
   ```
5. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   The backend will be available at `http://localhost:8000`. Swagger UI at `/docs`.

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Model Training (Optional)
If you wish to retrain the model on the PlantVillage dataset:
1. Ensure the dataset is downloaded to `../PlantVillage` relative to the backend.
2. Run the training script:
   ```bash
   cd backend/ml
   python train.py
   ```
3. Evaluate the model:
   ```bash
   python evaluate.py
   ```
