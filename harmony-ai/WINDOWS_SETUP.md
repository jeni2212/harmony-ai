# 🪟 Windows Setup Guide for Harmony AI

## Prerequisites

- **Python 3.11+** — Download from [python.org](https://www.python.org/downloads/)
  - ✅ Check "Add Python to PATH" during installation
- **Node.js 18+** — Download from [nodejs.org](https://nodejs.org/)
- **Git** (optional but recommended) — Download from [git-scm.com](https://git-scm.com/)

---

## Step 1: Backend Setup

Open **Command Prompt** or **PowerShell** and navigate to the project:

```bash
cd C:\projects\harmony-ai\backend
```

### 1.1 Create Virtual Environment

```bash
python -m venv venv
```

### 1.2 Activate Virtual Environment

```bash
venv\Scripts\activate
```

You should see `(venv)` at the start of your terminal prompt.

### 1.3 Upgrade pip

```bash
python -m pip install --upgrade pip
```

### 1.4 Install Dependencies

```bash
pip install -r requirements.txt
```

**Note:** This will download:
- FastAPI, SQLAlchemy, Uvicorn
- PyTorch (~500MB)
- Transformers (~500MB)
- Other AI libraries (~500MB)

**Total:** ~2-3GB of downloads. Be patient on first install.

### 1.5 Create Environment File

```bash
copy .env.example .env
```

Edit `.env` if needed (optional for local dev):
```
BASE_URL=http://localhost:8000
DATABASE_URL=sqlite:///./harmony_ai.db
CORS_ORIGINS=http://localhost:3000
```

### 1.6 Run Backend Server

```bash
uvicorn main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

✅ **Backend is live!** Open http://localhost:8000/docs in your browser to see the API.

---

## Step 2: Frontend Setup

Open a **NEW** Command Prompt/PowerShell window and navigate to the frontend:

```bash
cd C:\projects\harmony-ai\frontend
```

### 2.1 Install Dependencies

```bash
npm install
```

This downloads ~300MB of Node packages. Takes 1-2 minutes.

### 2.2 Create Environment File

```bash
copy .env.local.example .env.local
```

Default is fine for local dev:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 2.3 Run Frontend Server

```bash
npm run dev
```

You should see:
```
  ▲ Next.js 15
  - Local:        http://localhost:3000
```

✅ **Frontend is live!** Open http://localhost:3000 in your browser.

---

## Step 3: Test Everything

1. Open http://localhost:3000 in your browser
2. Click **"Generate Now"** or go to **/generate**
3. Enter a prompt: `"A peaceful lo-fi beat with piano and rain"`
4. Select genre: **Lo-fi**
5. Select mood: **Relaxing**
6. Click **"Generate Music"**

**On first generation:**
- MusicGen model (~1.5GB) downloads automatically
- Generation takes 15-30 seconds
- You'll see a loading animation with waveform
- Audio player appears when complete

---

## Common Windows Issues & Fixes

### Issue: `'python' is not recognized`

**Cause:** Python not added to PATH

**Fix:**
1. Uninstall Python
2. Reinstall Python from python.org
3. ✅ **Check "Add Python to PATH"** during installation
4. Restart terminal

Verify:
```bash
python --version
```

---

### Issue: `npm command not found`

**Cause:** Node.js not installed or not in PATH

**Fix:**
1. Download from [nodejs.org](https://nodejs.org/)
2. Run installer and complete
3. Restart terminal
4. Verify:
   ```bash
   npm --version
   node --version
   ```

---

### Issue: `venv not activating`

**Cause:** PowerShell execution policy

**Fix:**
If using PowerShell, run this first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then:
```powershell
venv\Scripts\Activate.ps1
```

Or use **Command Prompt (cmd.exe)** instead:
```cmd
venv\Scripts\activate
```

---

### Issue: `ModuleNotFoundError: No module named 'torch'`

**Cause:** PyTorch installation failed (common on Windows)

**Fix:**
```bash
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu
```

If still fails, try:
```bash
pip uninstall torch transformers scipy
pip install torch transformers scipy --no-cache-dir
```

---

### Issue: Port 8000 or 3000 already in use

**Cause:** Another process is using the port

**Fix:**

Find what's using port 8000:
```bash
netstat -ano | findstr :8000
```

Kill it:
```bash
taskkill /PID <PID> /F
```

Or use different ports:
```bash
# Backend on 8001
uvicorn main:app --reload --port 8001

# Frontend (.env.local):
NEXT_PUBLIC_API_URL=http://localhost:8001/api

# Frontend on 3001
npm run dev -- -p 3001
```

---

### Issue: Database locked error

**Cause:** Multiple instances accessing the database

**Fix:**
1. Stop all Node/Python processes
2. Delete `harmony_ai.db`
3. Restart servers

```bash
# In backend folder
del harmony_ai.db
uvicorn main:app --reload --port 8000
```

---

## Performance Tips

### Speed up generation on CPU:

1. **Reduce duration:** Try 5-10 seconds instead of 30
2. **Use smaller model:** (not recommended, quality drops)
3. **Get a GPU:** NVIDIA GPU with CUDA = 10x faster

### Speed up npm install:

```bash
npm install --prefer-offline --no-audit
```

---

## Production Checklist

Before deploying:

- [ ] Update CORS origins in `backend/.env`
- [ ] Set proper `DATABASE_URL` (PostgreSQL for prod)
- [ ] Use environment variables for secrets
- [ ] Test on actual deployed URLs
- [ ] Enable HTTPS on frontend
- [ ] Set up SSL certificate on backend

---

## File Structure

```
C:\projects\harmony-ai\
├── backend\
│   ├── venv\                    (created by: python -m venv venv)
│   ├── static\audio\            (created automatically)
│   ├── main.py
│   ├── database.py
│   ├── schemas.py
│   ├── routers\
│   ├── services\
│   ├── requirements.txt
│   ├── .env                     (copy from .env.example)
│   └── Dockerfile
│
├── frontend\
│   ├── node_modules\            (created by: npm install)
│   ├── .next\                   (created by: npm run dev)
│   ├── src\
│   ├── package.json
│   ├── .env.local               (copy from .env.local.example)
│   ├── tailwind.config.js
│   └── Dockerfile
│
├── README.md
├── TROUBLESHOOTING.md
└── docker-compose.yml
```

---

## Quick Reference Commands

```bash
# Backend
cd backend
venv\Scripts\activate
uvicorn main:app --reload --port 8000

# Frontend (new terminal)
cd frontend
npm run dev

# Browser
http://localhost:3000          # App
http://localhost:8000/docs    # API docs
```

---

## Next Steps

- ✅ Setup complete — Start generating music!
- 🚀 Ready to deploy? See README.md for Vercel + Railway instructions
- 🐳 Want Docker? Run: `docker-compose up --build`
- 📚 Need more? Read TROUBLESHOOTING.md for common issues
