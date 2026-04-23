# Deepfake Detection using AI-Based Methods for Cybersecurity Applications

A professional, enterprise-grade deepfake detection platform utilizing advanced Deep Learning techniques (CNN + Vision Transformer) for cybersecurity applications. 

## Features
- **Advanced AI Architecture**: Combines ResNet18 (CNN) for spatial feature extraction with Vision Transformers (ViT) for temporal artifact detection.
- **FastAPI Backend**: High-performance, asynchronous REST APIs.
- **React Frontend**: Beautiful, responsive, dark-mode cybersecurity-themed UI built with Vite, Tailwind CSS, and Recharts.
- **Reporting**: Automated PDF report generation with confidence scores and tampering metrics.

## Setup Instructions

### 1. Start the Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. ML Model Training
The `ml/` directory contains the PyTorch architecture and training scripts if you wish to train the model on datasets like FaceForensics++ or Celeb-DF.

## Tech Stack
- Frontend: React.js, Tailwind CSS, Framer Motion, Recharts
- Backend: FastAPI, SQLAlchemy, SQLite (Development) / MongoDB (Production)
- ML/AI: PyTorch, torchvision, OpenCV
