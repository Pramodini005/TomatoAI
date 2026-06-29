# Deployment Guide

## Docker Deployment

The easiest way to deploy the application is using Docker Compose.

1. Ensure Docker and Docker Compose are installed on your server.
2. Clone the repository.
3. Configure the `.env` file in the `backend` directory.
4. From the root of the project, run:
   ```bash
   docker-compose up -d --build
   ```
5. The frontend will be accessible on port `3000` (e.g., `http://your-server-ip:3000`).
6. The backend API will be accessible on port `8000`.

## Cloud Deployment (Render/Railway)

### Backend (Render Web Service)
1. Connect your repository to Render.
2. Create a new Web Service.
3. Root Directory: `backend`
4. Environment: `Python`
5. Build Command: `pip install -r requirements.txt`
6. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
7. Add environment variables from `.env.example`.

### Frontend (Vercel / Netlify)
1. Connect your repository.
2. Framework Preset: `Vite`
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Set `VITE_API_BASE_URL` to the deployed backend URL.
