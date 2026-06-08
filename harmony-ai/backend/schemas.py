"""
Pydantic schemas for request/response validation
"""

from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field


# ─────────────────────────────────────────────
# Enums / Constants
# ─────────────────────────────────────────────

GENRES = [
    "Lo-fi", "EDM", "Pop", "Rock", "Classical",
    "Jazz", "Hip-Hop", "Tamil Folk", "Cinematic", "Ambient",
]

MOODS = [
    "Happy", "Sad", "Energetic", "Relaxing",
    "Epic", "Romantic", "Motivational",
]

STYLES = [
    "Acoustic", "Electronic", "Orchestral", "Experimental",
    "Fusion", "Traditional", "Modern",
]


# ─────────────────────────────────────────────
# Request Schemas
# ─────────────────────────────────────────────

class GenerateMusicRequest(BaseModel):
    prompt: str = Field(..., min_length=3, max_length=500, description="Text description of the music to generate")
    genre: str = Field(..., description="Music genre")
    mood: str = Field(..., description="Music mood")
    style: Optional[str] = Field(None, description="Music style")
    duration: int = Field(default=10, ge=5, le=30, description="Duration in seconds (5-30)")
    title: Optional[str] = Field(None, max_length=255, description="Optional title for the track")

    class Config:
        json_schema_extra = {
            "example": {
                "prompt": "A peaceful lo-fi track with soft piano and rain sounds",
                "genre": "Lo-fi",
                "mood": "Relaxing",
                "style": "Acoustic",
                "duration": 10,
                "title": "Rainy Day Chill",
            }
        }


# ─────────────────────────────────────────────
# Response Schemas
# ─────────────────────────────────────────────

class MusicGenerationResponse(BaseModel):
    id: int
    title: Optional[str]
    prompt: str
    genre: str
    mood: str
    style: Optional[str]
    duration: int
    audio_url: Optional[str]
    status: str
    error_message: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class MusicListResponse(BaseModel):
    items: List[MusicGenerationResponse]
    total: int
    page: int
    page_size: int


class GenerateResponse(BaseModel):
    success: bool
    message: str
    data: Optional[MusicGenerationResponse] = None


class DeleteResponse(BaseModel):
    success: bool
    message: str


class MetaResponse(BaseModel):
    genres: List[str]
    moods: List[str]
    styles: List[str]
