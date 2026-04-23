# Project Report: Deepfake Detection using AI-Based Methods

## 1. Introduction
With the rapid advancement of Generative AI, malicious actors have gained the ability to create highly realistic fake audio and video, commonly known as deepfakes. This poses a significant threat to cybersecurity, personal identity, and democratic processes. This project aims to combat this by developing a state-of-the-art Deepfake Detection System.

## 2. Objectives
- To design a highly accurate deep learning model for detecting manipulated media.
- To build a scalable, real-time web application capable of analyzing user-uploaded media.
- To generate actionable forensic reports for cybersecurity analysts.

## 3. System Architecture
The system employs a client-server architecture:
- **Frontend (Client)**: A modern React.js web application for media upload and result visualization.
- **Backend (Server)**: A FastAPI Python server handling HTTP requests, database operations, and model inference.
- **AI Engine**: A hybrid Deep Learning model consisting of a Convolutional Neural Network (CNN) for frame-level feature extraction and a Vision Transformer (ViT) for detecting temporal inconsistencies across frames.

## 4. Methodology
### 4.1 Data Preprocessing
Faces are extracted from video frames using MTCNN/OpenCV. The faces are aligned, resized to 224x224, and normalized.

### 4.2 Model Design
- **Spatial Features**: ResNet18 extracts rich spatial features from individual frames.
- **Temporal Features**: A Vision Transformer (ViT) processes the sequence of spatial feature vectors to identify unnatural movements, inconsistent lighting, or synchronization issues indicative of deepfakes.

### 4.3 Evaluation Metrics
The model is evaluated using Accuracy, Precision, Recall, F1-Score, and AUC-ROC curve to ensure low false-positive rates.

## 5. Conclusion
This system provides a robust defense mechanism against AI-generated media manipulation, offering a scalable and user-friendly solution for cybersecurity applications.
