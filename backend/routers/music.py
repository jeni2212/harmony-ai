"""
Music Router - All music generation and management endpoints
"""

import logging
import os
from typing import Optional

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from database import MusicGeneration, get_db
from schemas import (
    DeleteResponse,
    GenerateMusicRequest,
    GenerateResponse,
    MetaResponse,
    MusicGenerationResponse,
    MusicListResponse,
    GENRES,
    MOODS,
    STYLES,
)
from services.music_service import generate_music

logger = logging.getLogger(__name__)
router = APIRouter()

BASE_URL = os.getenv("BASE_URL", "http://localhost:8000")


# ─────────────────────────────────────────────
# Background task: actual music generation
# ─────────────────────────────────────────────

async def _run_generation(generation_id: int, request: GenerateMusicRequest, db_url: str):
    """Background task to run music generation and update DB."""
    from sqlalchemy import create_engine
    from sqlalchemy.orm import sessionmaker

    engine = create_engine(db_url, connect_args={"check_same_thread": False})
    SessionLocal = sessionmaker(bind=engine)
    db = SessionLocal()

    try:
        record = db.query(MusicGeneration).filter(MusicGeneration.id == generation_id).first()
        if not record:
            return

        record.status = "processing"
        db.commit()

        filename = await generate_music(
            prompt=request.prompt,
            genre=request.genre,
            mood=request.mood,
            style=request.style,
            duration=request.duration,
        )

        audio_url = f"{BASE_URL}/static/audio/{filename}"

        record.status = "completed"
        record.audio_path = f"static/audio/{filename}"
        record.audio_url = audio_url
        db.commit()

        logger.info(f"✅ Generation {generation_id} completed: {audio_url}")

    except Exception as e:
        logger.error(f"❌ Generation {generation_id} failed: {e}")
        record = db.query(MusicGeneration).filter(MusicGeneration.id == generation_id).first()
        if record:
            record.status = "failed"
            record.error_message = str(e)
            db.commit()
    finally:
        db.close()


# ─────────────────────────────────────────────
# Endpoints
# ─────────────────────────────────────────────

@router.get("/meta", response_model=MetaResponse)
async def get_metadata():
    """Get available genres, moods, and styles."""
    return MetaResponse(genres=GENRES, moods=MOODS, styles=STYLES)


@router.post("/generate", response_model=GenerateResponse)
async def generate_music_endpoint(
    request: GenerateMusicRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """
    Generate music from a text prompt.
    The generation runs as a background task.
    Poll GET /music/{id} to check status.
    """
    # Validate genre and mood
    if request.genre not in GENRES:
        raise HTTPException(status_code=400, detail=f"Invalid genre. Choose from: {GENRES}")
    if request.mood not in MOODS:
        raise HTTPException(status_code=400, detail=f"Invalid mood. Choose from: {MOODS}")

    # Create DB record
    title = request.title or f"{request.genre} - {request.mood}"
    record = MusicGeneration(
        title=title,
        prompt=request.prompt,
        genre=request.genre,
        mood=request.mood,
        style=request.style,
        duration=request.duration,
        status="pending",
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    # Queue background generation
    db_url = os.getenv("DATABASE_URL", "sqlite:///./harmony_ai.db")
    background_tasks.add_task(_run_generation, record.id, request, db_url)

    logger.info(f"🎵 Generation queued: id={record.id}, genre={request.genre}, mood={request.mood}")

    return GenerateResponse(
        success=True,
        message="Music generation started. Poll the status endpoint.",
        data=MusicGenerationResponse.model_validate(record),
    )


@router.get("/history", response_model=MusicListResponse)
async def get_history(
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=12, ge=1, le=50),
    genre: Optional[str] = Query(default=None),
    mood: Optional[str] = Query(default=None),
    search: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
):
    """Get paginated music generation history with optional filters."""
    query = db.query(MusicGeneration)

    if genre:
        query = query.filter(MusicGeneration.genre == genre)
    if mood:
        query = query.filter(MusicGeneration.mood == mood)
    if search:
        query = query.filter(
            MusicGeneration.prompt.contains(search) |
            MusicGeneration.title.contains(search)
        )

    total = query.count()
    items = (
        query.order_by(MusicGeneration.created_at.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    return MusicListResponse(
        items=[MusicGenerationResponse.model_validate(item) for item in items],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/music/{music_id}", response_model=MusicGenerationResponse)
async def get_music(music_id: int, db: Session = Depends(get_db)):
    """Get a specific music generation by ID."""
    record = db.query(MusicGeneration).filter(MusicGeneration.id == music_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Music generation not found")
    return MusicGenerationResponse.model_validate(record)


@router.delete("/music/{music_id}", response_model=DeleteResponse)
async def delete_music(music_id: int, db: Session = Depends(get_db)):
    """Delete a music generation and its audio file."""
    record = db.query(MusicGeneration).filter(MusicGeneration.id == music_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Music generation not found")

    # Delete audio file if it exists
    if record.audio_path and os.path.exists(record.audio_path):
        try:
            os.remove(record.audio_path)
            logger.info(f"🗑️  Deleted audio file: {record.audio_path}")
        except OSError as e:
            logger.warning(f"Could not delete audio file: {e}")

    db.delete(record)
    db.commit()

    return DeleteResponse(success=True, message=f"Music generation {music_id} deleted successfully")
