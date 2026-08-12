# NetSentinel Setup Guide

This document provides exact local setup instructions for running the NetSentinel application.

## Prerequisites
- Python 3.10+
- Node.js 18+
- npm 9+

## 1. Backend Setup

The backend handles the API, ML processing, and network analysis.

1. **Create and activate a virtual environment**:
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Linux/Mac:
   # source venv/bin/activate
   ```

2. **Install requirements**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment**:
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   *(Ensure `.env` contains the default values like `CORS_ORIGINS=["http://localhost:5173"]`)*

4. **Initialize Database and Start FastAPI**:
   The database (`netsentinel.db`) will auto-initialize on the first run.
   ```bash
   python -m backend.main
   ```
   *The API will be available at `http://localhost:8000`*

## 2. Frontend Setup

The frontend is a React application powered by Vite.

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   *The UI will be available at `http://localhost:5173`*

## 3. ML Model (Optional)

The system ships with a pre-trained model. If you wish to retrain the model locally:

1. **Dataset Preparation**: Place your CSV dataset containing network flows in the `ml_engine/datasets/` folder.
2. **Model Training**:
   ```bash
   python -m ml_engine.training.train_anomaly_model ml_engine/datasets/your_dataset.csv
   ```
3. **Model Location**: The newly trained `model.joblib`, `preprocessor.joblib`, and `metadata.json` will be saved to `ml_engine/models/saved_models/` automatically.
