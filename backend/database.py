"""
Database configuration and models using SQLite + SQLAlchemy
"""

import os
from datetime import datetime

from sqlalchemy import Column, DateTime, Float, Integer, String, Text, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./harmony_ai.db")

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {},
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class MusicGeneration(Base):
    """Model for storing music generation history."""

    __tablename__ = "music_generations"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=True)
    prompt = Column(Text, nullable=False)
    genre = Column(String(100), nullable=False)
    mood = Column(String(100), nullable=False)
    style = Column(String(100), nullable=True)
    duration = Column(Integer, default=10)  # seconds
    audio_path = Column(String(500), nullable=True)
    audio_url = Column(String(500), nullable=True)
    status = Column(String(50), default="pending")  # pending, processing, completed, failed
    error_message = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


def create_tables():
    """Create all database tables."""
    Base.metadata.create_all(bind=engine)


def get_db():
    """Dependency to get database session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
