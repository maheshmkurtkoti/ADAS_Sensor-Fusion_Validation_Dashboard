# ADAS Sensor Fusion Validation Dashboard

## Overview
This project is a visualization dashboard for validating ADAS sensor fusion outputs (Radar + Camera) against Lidar ground truth data.

It is part of a decoupled system where:
- Backend generates simulated sensor logs and validation metrics
- Frontend visualizes fusion performance and error scenarios

---

## System Architecture

### 1. Backend (Python - Validation Engine)
Repo: ADAS_Sensor-Fusion_Validation_Agent

Responsibilities:
- Generate synthetic sensor data (Radar, Camera, Lidar)
- Simulate fusion outputs
- Compute:
  - True Positives (TP)
  - False Positives (FP)
  - False Negatives (FN)
  - Mean Position Error
- Export results as JSON and images for visualization

---

### 2. Frontend (Next.js + Vercel Dashboard)
Repo: ADAS-Fusion-Validation-Dashboard

Responsibilities:
- Load scenario-based JSON outputs
- Visualize:
  - Lidar vs Fusion detection overlay
  - Frame-level analysis
  - KPI metrics (TP, FP, FN, Error rates)
- Display scenario-based insights:
  - Normal operation
  - False Positive case
  - False Negative case
  - Time synchronization issues

---

## Scenarios Supported
- Normal
- False Positive
- False Negative
- Time Sync Issue

Each scenario simulates real-world sensor fusion edge cases in ADAS systems.

---

## Tech Stack
- Python (Simulation + Validation Engine)
- NumPy (Signal processing)
- Matplotlib (Visualization generation)
- Next.js (Frontend UI)
- Tailwind CSS (Styling)
- Vercel (Deployment)

---

## Key Features
- Frame-level sensor fusion comparison
- Ground truth (Lidar) vs Fusion overlay visualization
- KPI-based evaluation (TP / FP / FN)
- Time-sync anomaly detection
- Scenario-driven simulation engine
- Clean dashboard for interpretability

---

## Use Case
This system demonstrates how ADAS systems validate sensor fusion pipelines before deployment in real vehicles.

It can be extended for:
- Autonomous driving perception stacks
- Radar-LiDAR fusion benchmarking
- Sensor calibration validation tools

---

## Author
Built as part of ADAS engineering exploration and validation system design.
