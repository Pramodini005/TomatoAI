from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
import os

from app.config import settings
from app.database import engine, Base
from app.routers import auth, predict, history, analytics, admin, reports
from app.middleware.rate_limiter import limiter

# Create tables (In a real app, use Alembic migrations)
async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

app = FastAPI(
    title="Tomato Disease AI API",
    description="API for detecting tomato leaf diseases using ANN",
    version="1.0.0",
)

# Exception handlers for RFC 7807 Problem Details
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    import traceback
    traceback.print_exc()
    return JSONResponse(
        status_code=500,
        content={
            "type": "about:blank",
            "title": "Internal Server Error",
            "status": 500,
            "detail": "An unexpected error occurred."
        }
    )

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(predict.router)
app.include_router(history.router)
app.include_router(analytics.router)
app.include_router(admin.router)
app.include_router(reports.router)

# Ensure public/heatmaps exists for static files
os.makedirs("public/heatmaps", exist_ok=True)
app.mount("/api/predict/heatmap", StaticFiles(directory="public/heatmaps"), name="heatmaps")

@app.on_event("startup")
async def startup_event():
    await init_db()

@app.get("/")
def read_root():
    return {"message": "Welcome to Tomato Disease AI API. Visit /docs for Swagger."}
