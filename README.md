# 🥔 Potato Disease Classification

An AI-powered web application that classifies potato leaf diseases using a Convolutional Neural Network (CNN) built with TensorFlow/Keras. Upload a potato leaf image to detect **Early Blight**, **Late Blight**, or confirm a **Healthy** plant.

![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.21-orange?logo=tensorflow)
![FastAPI](https://img.shields.io/badge/FastAPI-0.135-009688?logo=fastapi)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)

---

## 📁 Project Structure

```
Potato_disease_classification/
├── api/                        # Backend API
│   ├── main.py                 # FastAPI server (direct model inference)
│   └── main_tf_serving.py      # FastAPI server (TF Serving inference)
├── frontend/                   # Frontend (Vite + React + Tailwind CSS v4)
│   └── src/
│       ├── api/
│       │   └── api.js          # API client functions
│       ├── Components/
│       │   └── UploadFile.jsx  # Drag & drop upload page
│       ├── App.jsx             # Root component
│       ├── main.jsx            # Entry point
│       └── index.css           # Tailwind CSS imports
├── saved_models/               # Trained CNN models
│   ├── 1.keras                 # Model v1 (Keras format)
│   ├── 2.keras                 # Model v2 (Keras format)
│   ├── 1/                      # Model v1 (SavedModel format for TF Serving)
│   └── 2/                      # Model v2 (SavedModel format for TF Serving)
├── saving_model.py             # Script to convert .keras → SavedModel format
├── models.config               # TF Serving model configuration
└── requirements.txt            # Python dependencies
```

## ⚙️ Setup

### Prerequisites

- **Python** 3.10+
- **Node.js** 18+
- **Docker** (optional, for TF Serving)

### Backend

```bash
# Create virtual environment
python -m venv .venv
.venv\Scripts\activate   # Windows
# source .venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Start the API server
uvicorn api.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### TF Serving (Optional)

For production-grade model serving via Docker:

```bash
docker run -t --rm -p 8501:8501 \
  -v /path/to/Potato_disease_classification:/potato_disease_classification \
  tensorflow/serving --rest_api_port=8501 \
  --model_config_file=/potato_disease_classification/models.config
```

Then use `api/main_tf_serving.py` instead of `main.py`:

```bash
uvicorn api.main_tf_serving:app --reload --host 0.0.0.0 --port 8000
```

## 🔌 API Endpoints

| Method | Endpoint   | Description                              |
| ------ | ---------- | ---------------------------------------- |
| `GET`  | `/health`  | Health check — returns `{"status": "ok"}`|
| `POST` | `/predict` | Upload an image and get disease prediction |

### `POST /predict`

**Request:** Multipart form data with a `file` field containing the image.

**Response:**
```json
{
  "predicted_class": "Early Blight",
  "confidence": 0.9876
}
```

Possible classes: `Early Blight`, `Late Blight`, `Healthy`

## 🧠 Model

- **Architecture:** CNN (Convolutional Neural Network)
- **Framework:** TensorFlow / Keras
- **Input:** Potato leaf images
- **Output:** Classification into 3 categories with confidence score
- **Formats:** `.keras` (direct loading) and `SavedModel` (TF Serving)

## 🛠️ Tech Stack

| Layer    | Technology                     |
| -------- | ------------------------------ |
| Model    | TensorFlow, Keras              |
| Backend  | FastAPI, Uvicorn, Pillow       |
| Frontend | React 19, Vite 7, Tailwind v4 |
| Serving  | TensorFlow Serving (Docker)    |

## 📜 License

This project is for educational purposes.
