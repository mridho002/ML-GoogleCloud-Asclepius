# 🩺 ML Google Cloud Asclepius - Cancer Detection System

[![Google Cloud Run](https://img.shields.io/badge/Google%20Cloud-Run-4285F4?logo=googlecloud)](https://cloud.google.com/run)
[![Google Cloud Storage](https://img.shields.io/badge/Google%20Cloud-Storage-4285F4?logo=googlecloud)](https://cloud.google.com/storage)
[![Cloud Firestore](https://img.shields.io/badge/Google%20Cloud-Firestore-FFCA28?logo=firebase)](https://firebase.google.com/docs/firestore)
[![Node.js](https://img.shields.io/badge/Node.js-Hapi.js-339933?logo=nodedotjs)](https://hapi.dev)
[![TensorFlow.js Node](https://img.shields.io/badge/TensorFlow.js-Node-FF6F00?logo=tensorflow)](https://www.tensorflow.org/js)

A cloud-native machine learning prediction service for skin cancer classification, built with **Hapi.js (Node.js)**, **TensorFlow.js Node**, **Google Cloud Run**, **Google Cloud Storage (GCS)**, and **Cloud Firestore**.

Developed for the **Belajar Penerapan Machine Learning dengan Google Cloud (MLGC / Asclepius)** Final Submission at **Dicoding Indonesia**.

---

## 🌟 Key Architectural Components

### 1. 🚀 Hapi.js REST API Backend (`/predict`)
- **HTTP Multipart Handling**: Receives image file uploads (`multipart/form-data`) up to 1 MB limit (`413 Payload Too Large` error handling).
- **Automated Validation**: Returns structured JSON responses formatted for Dicoding submission specifications:
  - `201 Created`: Successful classification (`id`, `result: "Cancer" | "Non-cancer"`, `suggestion`, `createdAt`).
  - `400 Bad Request`: Prediction error or invalid image file.

### 2. 🧠 Public GCS Model Loading
- Loads pre-trained TensorFlow.js model dynamically from Google Cloud Storage public bucket (`allUsers` access):
  `https://storage.googleapis.com/<bucket-name>/model.json`

### 3. 💾 Firestore History Persistence (`/predict/histories`)
- Automatically stores all historical prediction records under `/predict/histories` collection in Cloud Firestore.
- Exposes historical prediction queries for client consumption.

### 4. ☁️ Google Cloud Run Serverless Deployment
- Deployed on Google Cloud Run with continuous autoscaling and public HTTP access (`--allow-unauthenticated`).

---

## 🏗️ Project Structure

```text
Backend_GC_NodeJS/
├── src/
├── package.json
└── README.md

ML_GoogleCloud_Asclepius/
├── src/
│   ├── server/
│   │   ├── handler.js      # Endpoint handlers (/predict, /predict/histories)
│   │   ├── routes.js       # Hapi.js API route definitions
│   │   └── server.js       # Hapi server configuration & startup
│   ├── services/
│   │   ├── inferenceService.js # TensorFlow.js image preprocessing & prediction
│   │   ├── loadModel.js        # GCS TensorFlow.js model loader
│   │   └── storeData.js        # Firestore prediction history persistence
│   └── exceptions/
│       └── ClientError.js  # Custom HTTP error class
├── Dockerfile
├── package.json
└── README.md
```

---

## 🚀 Deployment & Local Testing

### Prerequisites
- Node.js (version >= 18.x)
- Google Cloud SDK CLI (`gcloud`)

### Run Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set Environment Variables**:
   ```bash
   export PORT=8080
   export MODEL_URL="https://storage.googleapis.com/<your-bucket>/model.json"
   ```

3. **Start Server**:
   ```bash
   npm run start
   ```

### Deploy to Google Cloud Run

```bash
gcloud run deploy asclepius-backend \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --set-env-vars MODEL_URL="https://storage.googleapis.com/<your-bucket>/model.json"
```

---

## 📄 License & Attribution

Developed by **Izzati Rozana** for Dicoding Academy MLGC Asclepius Submission.
