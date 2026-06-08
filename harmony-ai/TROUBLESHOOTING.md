# 🔧 Troubleshooting Guide

## Backend Issues

### ❌ Error: `RuntimeError: Directory 'static' does not exist`

**Cause:** The static directory wasn't created before FastAPI tried to mount it.

**Solution:** 
This has been **fixed in the updated `main.py`**. The directory is now created automatically at startup.

If you're using an older version, create the directory manually:

```bash
cd backend
mkdir -p static/audio
```

Then run:
```bash
uvicorn main:app --reload --port 8000
```

---

### ❌ Error: `ModuleNotFoundError: No module named 'torch'` or `transformers`

**Cause:** Heavy AI dependencies not installed.

**Solution:**
The backend gracefully **falls back to demo audio generation** (pure Python sine waves). This is intentional for testing environments.

If you want the real MusicGen model, install the full stack:
```bash
pip install torch transformers scipy
```

On Windows, PyTorch installation can be tricky. Use:
```bash
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
```

---

### ❌ Error: `No module named 'database'`

**Cause:** Running uvicorn from the wrong directory.

**Solution:**
```bash
cd backend  # Make sure you're in the backend folder
uvicorn main:app --reload --port 8000
```

---

### ❌ Error: CORS issues (frontend can't reach backend)

**Solution:**
Edit `backend/.env`:
```
CORS_ORIGINS=http://localhost:3000,https://your-frontend.vercel.app
```

Or update `main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://your-frontend.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Frontend Issues

### ❌ Error: `Cannot find module @radix-ui/react-dialog`

**Solution:**
```bash
cd frontend
npm install
npm run dev
```

---

### ❌ Error: `API returns 404` or `Cannot reach backend`

**Solution:**
Check `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Make sure the backend is running:
```bash
# In another terminal
cd backend
uvicorn main:app --reload --port 8000
```

---

### ❌ Error: `styles.css: Cannot find module`

**Solution:**
```bash
cd frontend
npm install
npm run dev
```

---

## Generation Issues

### ❌ Generation times out (> 30 seconds)

**Cause:** 
- Running on CPU (slower than GPU)
- Model is still downloading from HuggingFace (~1.5GB first run)
- System is low on RAM

**Solution:**
- Wait for model download to complete (~5 mins on first run)
- Reduce duration in UI (try 5-10 seconds instead of 30)
- Increase polling timeout in `frontend/src/hooks/useMusicGeneration.ts`:
  ```typescript
  const MAX_POLLS = 180;  // 6 minutes instead of 3
  ```

---

### ❌ Demo audio sounds weird

**Cause:** Using fallback mode (no real MusicGen installed)

**Solution:**
Install torch + transformers:
```bash
pip install torch transformers scipy
```

---

## Full Reset

If everything is broken, do a clean restart:

```bash
# Backend
cd backend
rm -rf harmony_ai.db static/audio/*.wav
rm -rf venv
python -m venv venv
source venv/bin/activate  # Linux/macOS
# venv\Scripts\activate   # Windows
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend (new terminal)
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

---

## Getting Help

1. **Check the logs** — both frontend console and backend terminal
2. **Verify file structure** — compare with README
3. **Open API docs** — http://localhost:8000/docs (Swagger UI)
4. **Check network tab** — browser DevTools → Network tab
5. **Try demo mode** — if real MusicGen fails, the fallback should work
