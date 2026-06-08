# 🎵 Harmony AI — AI Music Generator

A full-stack, production-ready AI music generation platform built with **Next.js 15**, **FastAPI**, and **Meta's MusicGen** model.

![Harmony AI](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.11+-blue?style=flat-square&logo=python)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

- 🎼 **AI Music Generation** — Powered by `facebook/musicgen-small` (HuggingFace Transformers)
- 🎨 **10 Genres** — Lo-fi, EDM, Pop, Rock, Classical, Jazz, Hip-Hop, Tamil Folk, Cinematic, Ambient
- 🎭 **7 Moods** — Happy, Sad, Energetic, Relaxing, Epic, Romantic, Motivational
- 📚 **Music Library** — Full history with search, filter, playback, delete
- 🎵 **Built-in Audio Player** — Waveform visualizer, seek, volume control
- 💾 **WAV Downloads** — Lossless audio output
- 🌙 **Dark Glassmorphism UI** — Stunning modern interface
- 📱 **Fully Responsive** — Mobile-first design
- 🔒 **Fully Self-Hosted** — Your data stays yours

---

## 📁 Project Structure

```
harmony-ai/
├── frontend/                    # Next.js 15 TypeScript frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx         # Home page
│   │   │   ├── generate/        # Generate music page
│   │   │   ├── library/         # Music library page
│   │   │   ├── about/           # About page
│   │   │   ├── layout.tsx       # Root layout
│   │   │   └── globals.css      # Global styles
│   │   ├── components/
│   │   │   ├── layout/          # Navbar, Footer
│   │   │   ├── music/           # AudioPlayer, MusicCard
│   │   │   └── ui/              # Skeleton loaders
│   │   ├── hooks/               # useMusicGeneration, useAudioPlayer
│   │   ├── lib/                 # API client, utils
│   │   └── types/               # TypeScript types
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
│
└── backend/                     # FastAPI Python backend
    ├── main.py                  # App entry point
    ├── database.py              # SQLite + SQLAlchemy models
    ├── schemas.py               # Pydantic schemas
    ├── routers/
    │   └── music.py             # All API endpoints
    ├── services/
    │   └── music_service.py     # MusicGen + demo audio generation
    ├── static/audio/            # Generated audio files
    ├── requirements.txt
    └── Dockerfile
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **Python** 3.10+
- ~4GB RAM (for MusicGen model) or runs in demo mode with pure-Python audio

---

### 1. Clone & Setup

```bash
git clone https://github.com/your-username/harmony-ai.git
cd harmony-ai
```

---

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate    # Linux/macOS
# venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Copy env file
cp .env.example .env
# Edit .env if needed (BASE_URL, DATABASE_URL, etc.)

# Run the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be live at: **http://localhost:8000**
Interactive docs at: **http://localhost:8000/docs**

> **Note:** On first generation, MusicGen (~1.5GB) is downloaded from HuggingFace automatically.
> If `transformers`/`torch` are not available, the backend gracefully falls back to demo audio.

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy env file
cp .env.local.example .env.local

# Run development server
npm run dev
```

The frontend will be live at: **http://localhost:3000**

---

## 🔌 API Reference

### Base URL: `http://localhost:8000/api`

| Method | Endpoint        | Description                        |
|--------|----------------|------------------------------------|
| GET    | `/meta`        | Get genres, moods, styles          |
| POST   | `/generate`    | Start music generation             |
| GET    | `/history`     | Get paginated generation history   |
| GET    | `/music/{id}`  | Get specific generation (for poll) |
| DELETE | `/music/{id}`  | Delete a generation                |

### POST `/generate` — Request Body

```json
{
  "prompt": "A peaceful lo-fi beat with soft piano and rain sounds",
  "genre": "Lo-fi",
  "mood": "Relaxing",
  "style": "Acoustic",
  "duration": 10,
  "title": "Rainy Day Chill"
}
```

### GET `/history` — Query Parameters

| Param      | Type   | Default | Description              |
|------------|--------|---------|--------------------------|
| `page`     | int    | 1       | Page number              |
| `page_size`| int    | 12      | Items per page (max: 50) |
| `genre`    | string | —       | Filter by genre          |
| `mood`     | string | —       | Filter by mood           |
| `search`   | string | —       | Search in prompt/title   |

---

## 🐳 Docker

### Backend

```bash
cd backend
docker build -t harmony-ai-backend .
docker run -p 8000:8000 -v $(pwd)/static:/app/static harmony-ai-backend
```

### docker-compose (full stack)

```yaml
# docker-compose.yml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      - ./backend/static:/app/static
      - ./backend/harmony_ai.db:/app/harmony_ai.db
    environment:
      - BASE_URL=http://localhost:8000

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8000/api
    depends_on:
      - backend
```

```bash
docker-compose up --build
```

---

## ☁️ Deployment

### Frontend → Vercel

```bash
cd frontend
npx vercel --prod
```

Set environment variable in Vercel dashboard:
```
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api
```

### Backend → Railway

1. Push your code to GitHub
2. Create new project on [Railway](https://railway.app)
3. Connect your GitHub repo → select `backend/` as root
4. Add environment variables:
   ```
   BASE_URL=https://your-app.railway.app
   DATABASE_URL=sqlite:///./harmony_ai.db
   ```
5. Deploy!

> **Tip:** For Railway, consider using a Postgres database for production:
> ```
> DATABASE_URL=postgresql://user:pass@host:5432/harmony_ai
> ```

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

| Variable          | Default                         | Description                      |
|-------------------|---------------------------------|----------------------------------|
| `BASE_URL`        | `http://localhost:8000`         | Public URL of the backend        |
| `DATABASE_URL`    | `sqlite:///./harmony_ai.db`     | Database connection string       |
| `CORS_ORIGINS`    | `*`                             | Allowed CORS origins             |
| `MUSICGEN_MODEL`  | `facebook/musicgen-small`       | HuggingFace model to use         |

### Frontend (`frontend/.env.local`)

| Variable              | Default                         | Description             |
|-----------------------|---------------------------------|-------------------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api`     | Backend API URL         |

---

## 🤖 AI Model Details

Harmony AI uses **[facebook/musicgen-small](https://huggingface.co/facebook/musicgen-small)**:

- **Size:** ~300M parameters (~1.5GB download)
- **Input:** Text prompt (up to 512 tokens)
- **Output:** 32kHz mono WAV audio
- **GPU:** Runs on CPU (slower) or CUDA GPU (faster)
- **Duration:** Configurable 5–30 seconds per generation

### Model variants (update `MUSICGEN_MODEL`):

| Model                          | Quality     | Size  | Speed  |
|-------------------------------|-------------|-------|--------|
| `facebook/musicgen-small`     | Good        | 300M  | Fast   |
| `facebook/musicgen-medium`    | Better      | 1.5B  | Medium |
| `facebook/musicgen-large`     | Best        | 3.3B  | Slow   |
| `facebook/musicgen-stereo-small` | Good (stereo) | 300M | Fast |

---

## 🎨 Tech Stack

| Layer      | Technology                                          |
|-----------|-----------------------------------------------------|
| Frontend  | Next.js 15, TypeScript, Tailwind CSS, Framer Motion |
| Backend   | FastAPI, Python 3.11, SQLAlchemy, Uvicorn           |
| Database  | SQLite (dev) / PostgreSQL (prod)                    |
| AI        | MusicGen, HuggingFace Transformers, PyTorch         |
| Fonts     | Syne (display), DM Sans (body)                      |
| Deployment| Vercel + Railway                                    |

---

## 📜 License

MIT — Free to use, modify, and distribute.

---

## 🙏 Credits

- [Meta AI — MusicGen](https://audiocraft.metademolab.com/)
- [HuggingFace Transformers](https://huggingface.co/docs/transformers)
- [Next.js](https://nextjs.org/) by Vercel
- [FastAPI](https://fastapi.tiangolo.com/) by Sebastián Ramírez
