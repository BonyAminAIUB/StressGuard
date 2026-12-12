# StressGuard — Workplace Stress Prevention & Multi-Modal Job Role Optimization

[[https://img.shields.io/badge/Live_Demo-Vercel-0ea5e9?style=for-the-badge&logo=vercel]](https://stressguard-bony8.vercel.app)
[[https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=nextdotjs]](https://nextjs.org/)
[[https://img.shields.io/badge/FastAPI-Python-009688?style=for-the-badge&logo=fastapi]](https://fastapi.tiangolo.com/)
[[https://img.shields.io/badge/PyTorch-Deep_Learning-EE4C2C?style=for-the-badge&logo=pytorch]](https://pytorch.org/)

**StressGuard** is a full-stack AI-powered web application designed for **proactive workplace stress prevention** and **multi-modal job role optimization**. Built as a Computer Science & Engineering (CSE) capstone project at **American International University-Bangladesh (AIUB)**, it combines real-time facial emotion recognition, behavioral trait modeling, and interactive root-cause analysis into a clean, responsive web platform.

**Live Application:** [https://stressguard-bony8.vercel.app](https://stressguard-bony8.vercel.app)

---

## Core Capabilities

### 1. Real-Time Facial Emotion Scan
- **Dual Input Modes:** Supports both **Live Webcam** (single-frame capture, 1-second auto-scan interval, and recent scan timeline) and **Image Upload** (`.jpg`, `.png`, `.webp`, `.heic`).
- **Strict Face-Only Validation:** Powered by **OpenCV YuNet** face detection and eye-alignment preprocessing (`1.35x` bounding crop with eye-angle rotation) to automatically reject non-face objects, landscapes, or covered frames before running inference.
- **Emotion Classification:** Detects 5 core emotional states (`angry`, `annoyed`, `happy`, `sad`, `surprised`) and highlights stress-associated negative affect (`angry`, `annoyed`, `sad`).

### 2. Multi-Modal Job Role Optimization
- **Behavioral Trait Modeling:** Evaluates 5 key workplace traits on a **1–5 scale** (`AcademicStanding`, `TravelInterest`, `Leadership`, `SocialSkills`, `Teamwork`) using a standardized PyTorch Artificial Neural Network (**RoleANN: 5 → 64 → 32 → 5**).
- **Role Matching:** Recommends optimal fits across 5 organizational roles: **Manager**, **Technical Lead**, **Field Researcher**, **Analyst**, and **Customer Support**.
- **Stress-Aware Re-Routing:** In **Multi-Modal (Traits + Face)** mode, if detected negative emotional stress exceeds the threshold, StressGuard triggers a **Stress Alert** and surfaces an adaptive `alternative_role` to reduce role-induced burnout.

### 3. Interactive Root Cause Analysis (Ishikawa Diagram)
- **Interactive Fishbone SVG:** Visualizes workplace stress drivers across 6 structured branches:
  `Environment` • `Workload` • `Role Clarity` • `Interpersonal Relationships` • `Rewards / Recognition` • `Individual Factors`
- **Filterable Cause Cards:** Allows users to inspect specific organizational triggers and see which root causes are directly mitigated by StressGuard.

### 4. Modern User Experience
- Responsive layout with **Dark / Light Mode** toggle.
- Built-in scan & photo guidelines for reliable real-world capture.
- Product roadmap outlining upcoming enterprise enhancements.

---

## Tech Stack & Architecture

| Layer | Technology | Deployment |
| :--- | :--- | :--- |
| **Frontend** | Next.js 14, React, TypeScript, Tailwind CSS | Vercel (`stressguard-bony8.vercel.app`) |
| **Backend API** | Python 3.11, FastAPI, Uvicorn | Railway (Dockerized Container) |
| **Computer Vision** | OpenCV (`FaceDetectorYN` / `yunet.onnx`), Pillow, `pillow-heif` | Backend Inference Pipeline |
| **Deep Learning** | PyTorch, `timm` (ConvNeXt-Small / EfficientNetV2-S), RoleANN | Backend Inference Pipeline |

```text
[ Next.js Frontend (Vercel) ]
        │
        │  HTTPS / REST (NEXT_PUBLIC_API_URL)
        ▼
[ FastAPI Backend (Railway Docker) ]
        ├── /health             → Service & model readiness check
        ├── /predict/emotion    → YuNet Face Guard + Emotion Inference
        └── /predict/job-role   → RoleANN (Traits Only / Multi-Modal + Stress Alert)
