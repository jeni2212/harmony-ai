"""
Harmony AI - FastAPI Backend
Music generation API powered by MusicGen (facebook/musicgen-small)
"""

import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import create_tables
from routers import music

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

# Create static directories before app initialization
os.makedirs("static/audio", exist_ok=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan: startup and shutdown events."""
    logger.info("🎵 Harmony AI Backend starting up...")
    create_tables()
    os.makedirs("static/audio", exist_ok=True)
    logger.info("✅ Database tables created")
    logger.info("✅ Static audio directory ready")
    yield
    logger.info("👋 Harmony AI Backend shutting down...")


app = FastAPI(
    title="Harmony AI API",
    description="AI-powered music generation API using MusicGen",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update to specific origins in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for serving generated audio
app.mount("/static", StaticFiles(directory="static"), name="static")

# Include routers
app.include_router(music.router, prefix="/api", tags=["music"])


@app.get("/")
async def root():
    return {
        "message": "🎵 Welcome to Harmony AI API",
        "version": "1.0.0",
        "docs": "/docs",
        "status": "operational",
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "harmony-ai-backend"}
