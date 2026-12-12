# StressGuard — Workplace Stress Prevention & Multi-Modal Job Role Optimization

**Live Application:** [https://stressguard-bony8.vercel.app](https://stressguard-bony8.vercel.app)

---

## Project Overview

**StressGuard** is a full-stack AI-powered web application designed for **workplace stress prevention**, **root-cause analysis**, and **multi-modal job role optimization**. Initiated as an **Industrial and Production Engineering (IPE)** project at **American International University-Bangladesh (AIUB)** and engineered into a complete full-stack web platform with **CSE** development support, StressGuard bridges industrial engineering principles (such as Ishikawa root-cause analysis and human-factors job fitting) with deep learning and computer vision.

---

## Why Use StressGuard? (Purpose & Use Cases)

Modern industrial and corporate environments often suffer from hidden burnout, mismatched job assignments, and reactive HR policies. StressGuard addresses these challenges by giving teams and individuals a practical tool to:

- **Detect Early Emotional Stress Signals:** Identify negative emotional states (`angry`, `annoyed`, `sad`) in real time before stress turns into chronic burnout or productivity loss.
- **Prevent Role-Induced Burnout:** Match people to roles that fit their behavioral strengths rather than placing them in high-friction positions.
- **Visualize Organizational Root Causes:** Map workplace stressors using a structured IPE **Ishikawa (Fishbone) Diagram** so managers can pinpoint whether stress comes from workload, environment, role clarity, relationships, rewards, or individual factors.
- **Make Data-Backed Role Adjustments:** Combine behavioral trait scores with live facial emotion analysis to alert users when high stress is detected and suggest a lower-friction alternative role.

---

## Key Features

### 1. Real-Time Facial Emotion Scan
- **Live Webcam & Image Upload:** Users can scan emotions live through a webcam (single capture, continuous 1-second auto-scan, and a recent scan timeline) or upload images (`.jpg`, `.png`, `.webp`, `.heic`).
- **Strict Face-Only Guard:** Uses **OpenCV YuNet (`yunet.onnx`)** face detection and eye-alignment preprocessing (`1.35x` face crop with eye-angle rotation) to automatically reject non-face objects, landscapes, or covered frames before running inference.
- **5 Emotion Classes:** Predicts `angry`, `annoyed`, `happy`, `sad`, and `surprised`, flagging stress-related negative emotions (`angry`, `annoyed`, `sad`).

### 2. Multi-Modal Job Role Optimization
- **Two Assessment Modes:**
  - **Traits Only (1–5 Scale):** Evaluates 5 behavioral traits (`AcademicStanding`, `TravelInterest`, `Leadership`, `SocialSkills`, `Teamwork`) using a standardized PyTorch Artificial Neural Network (**RoleANN: 5 → 64 → 32 → 5**).
  - **Multi-Modal (Traits + Face):** Combines behavioral trait scoring with real-time facial emotion detection.
- **5 Target Roles:** Recommends optimal fits across `Manager`, `Technical Lead`, `Field Researcher`, `Analyst`, and `Customer Support`.
- **Adaptive Stress Alert:** When negative emotion (`angry`, `annoyed`, `sad`) exceeds the stress threshold (`0.50`) in multi-modal mode, StressGuard triggers a **Stress Alert** and recommends a secondary `alternative_role`.

### 3. Interactive Root Cause Analysis (Ishikawa / Fishbone Diagram)
- **6-Branch Fishbone SVG:** Interactive diagram covering **Environment**, **Workload**, **Role Clarity**, **Interpersonal Relationships**, **Rewards / Recognition**, and **Individual Factors**.
- **Filterable Cause Explorer:** Inspect individual workplace triggers across all branches and see which root causes are directly mitigated by StressGuard.

### 4. Modern Interface & Usability
- Responsive navigation with **Dark / Light Mode** toggle.
- Built-in scan & photo guidelines so users know how to frame lighting and camera angles properly.
- Dedicated **Future Improvements & Roadmap** section.

---

## Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React, TypeScript, Tailwind CSS |
| **Backend API** | Python 3.11, FastAPI, Uvicorn, Pydantic |
| **Computer Vision** | OpenCV (`FaceDetectorYN` / `yunet.onnx`), Pillow, `pillow-heif`, NumPy |
| **Deep Learning & ML** | PyTorch, `timm` (ConvNeXt-Small / EfficientNetV2-S), RoleANN, Scikit-learn |
| **Deployment** | Vercel (Frontend) & Railway Docker Container (Backend) |

---

## System Architecture

```text
[ Next.js Frontend (Vercel) ]
        │
        │  HTTPS REST API (NEXT_PUBLIC_API_URL)
        ▼
[ FastAPI Backend (Python / Docker) ]
        ├── GET  /health             → Server & model readiness check
        ├── POST /predict/emotion    → YuNet Face Guard + Facial Emotion Inference
        └── POST /predict/job-role   → RoleANN Scoring + Multi-Modal Stress Alert
```

---

## How to Run Locally or on Your Own Server (Frontend & Backend)

Anyone can clone and run both the **Backend** and **Frontend** locally or on any cloud/VPS server.

### Prerequisites
- **Python** 3.11+
- **Node.js** 18+ and **npm**
- Required model files inside `stressguard-backend/models/`:
  - `emotion_convnext.pt`
  - `role_ann.pt`
  - `role_model_config.json`
  - `yunet.onnx`

---

### Part 1: Run the Backend (`stressguard-backend`)

#### Option A: Standard Python Setup (Local / VPS)
```bash
cd stressguard-backend

# Create and activate virtual environment
python -m venv venv

# Windows:
venv\Scripts\activate
# macOS / Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

#### Option B: Docker Setup (For Production / Cloud Servers)
```bash
cd stressguard-backend
docker build -t stressguard-backend .
docker run -p 8000:8000 -e PORT=8000 stressguard-backend
```

Verify the backend is running by opening:
`http://localhost:8000/health` (or `http://<your-server-ip>:8000/health`)

---

### Part 2: Run the Frontend (`stressguard-frontend`)

```bash
cd stressguard-frontend

# Install packages
npm install
```

Create a `.env.local` file in the root of `stressguard-frontend/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```
*(If deploying on your own server or Vercel, set `NEXT_PUBLIC_API_URL` to your live backend URL without a trailing `/`.)*

Run in development mode:
```bash
npm run dev
```

Or build and run for production on your own server:
```bash
npm run build
npm start
```

Open `http://localhost:3000` in your browser.

---

## Future Roadmap

- **Longitudinal Stress Analytics:** Track personal stress trends and role-fit shifts over time.
- **Team-Level Burnout Heatmaps:** Anonymized organizational dashboards for IPE/HR managers.
- **Calendar & Workload Integration:** Connect work schedules and shift loads for proactive break and task-balancing recommendations.

---

## Developer & Contact

**Developed by Md Bony Amin**  
AIUB CSE Department • Full Stack Developer  
Email: [mdbonyamin2002@gmail.com](mailto:mdbonyamin2002@gmail.com)
