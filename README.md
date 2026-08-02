# 🏛️ HistoricVision – AI-Powered Historical Tourism System

HistoricVision is an AI-powered web application that recognizes historical monuments from images and provides intelligent tourism assistance through AI, Wikipedia integration, nearby attractions, travel planning, and conversational guidance.

---

# Features

## 🤖 AI Monument Recognition

- Upload an image of a monument
- AI predicts the monument
- Displays prediction confidence
- Shows top predictions

---

## 📖 Wikipedia Integration

- Retrieves monument summary
- Displays article sections
- Provides official Wikipedia link

---

## 💬 AI Historical Chatbot

Users can ask:

- Who built this monument?
- When was it constructed?
- Why is it famous?
- Architectural style
- Historical importance

Powered by Ollama LLM.

---

## 📍 Nearby Attractions

Search nearby historical places around any monument using OpenStreetMap.

Example:

- Taj Mahal
- Charminar
- Ajanta Caves

---

## 🗺️ GPS Module

Supports location-based monument discovery using geographic coordinates.

---

## 🗓️ AI Travel Planner

Generate customized travel itineraries for historical tourism.

---

## 🎨 Modern Frontend

Built using:

- React
- TypeScript
- Tailwind CSS

---

# Tech Stack

## Frontend

- React
- TypeScript
- Tailwind CSS
- Axios

## Backend

- FastAPI
- Python

## AI & Machine Learning

- PyTorch
- Ollama
- CNN Monument Classifier

## APIs

- Wikipedia API
- OpenStreetMap Nominatim
- Overpass API

---

# Project Structure

```
HistoricVision
│
├── frontend/
│
├── src/
│   ├── api/
│   ├── inference/
│   ├── llm/
│   ├── gps/
│   ├── services/
│   ├── planner/
│   ├── models/
│   └── datasets/
│
├── uploads/
│
└── README.md
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/HistoricVision.git
```

Backend

```bash
cd HistoricVision

pip install -r requirements.txt

uvicorn src.api.app:app --reload
```

Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Future Enhancements

- Google Maps Integration
- Voice-based AI Guide
- Multilingual Support
- AR Historical Tours
- Recommendation Engine
- Personalized Travel Routes

---

# Author

**Sirichandana Mandapati**

B.Tech Data Science

AI & Full Stack Developer
