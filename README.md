# 🛡️ Cyber Threat Detection System

A real-time security system that automatically monitors your Downloads folder and scans files for malware, viruses, and hidden threats using multiple security engines.

## 🚀 What This Does

- **Automatic Monitoring**: Watches your Downloads folder and scans new files instantly
- **Multi-Scanner Protection**: Uses ClamAV, VirusTotal, and Google Safe Browsing
- **URL Safety Checker**: Verify if websites are safe before visiting
- **Image Steganography Detection**: Finds hidden data embedded in images
- **AI Security Assistant**: Chat with an AI to understand threats and get security advice
- **Real-Time Alerts**: Get instant notifications when threats are detected

## 📦 ClamAV Files (Required)

The ClamAV antivirus engine and virus definitions are **not included** in this repository due to their large size (~200MB).

**Download from Google Drive:**

- 📥 [Download ClamAV Files](https://drive.google.com/drive/folders/1k8jwK-GEMrbPsiJqMWQQqTx-mi0bMNwD?usp=sharing)

**After downloading:**

1. Extract the `clamav.zip` file
2. Place the `clamav/` folder in the project root directory
3. Place the `clamav-db/` folder in the project root directory

Your project structure should look like:

```
cyber-detection-system/
├── clamav/          ← Extract here
├── clamav-db/       ← Extract here
├── client/
├── server/
└── README.md
```

## ⚙️ Installation

### Prerequisites

- Python 3.11+
- Node.js 18+
- MongoDB (local or cloud)

### 1. Clone & Setup ClamAV

```bash
git clone <your-repo-url>
cd cyber-detection-system

# Download and extract ClamAV files from Google Drive link above
# Place clamav/ and clamav-db/ folders in project root
```

### 2. Backend Setup

```bash
cd server

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Setup environment variables
copy .env.example .env
# Edit .env and add your API keys:
# - DATABASE_URL (MongoDB connection string)
# - JWT_SECRET (random secret key)
# - GOOGLE_SAFE_BROWSING_API_KEY
# - VIRUSTOTAL_API_KEY
# - GROQ_API_KEY

# Generate Prisma client
prisma generate
prisma db push

# Run server
uvicorn main:app --reload
```

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Setup environment variables
copy .env.example .env
# Edit .env if needed (default: http://localhost:8000)

# Run development server
npm run dev
```

### 4. Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000

---
