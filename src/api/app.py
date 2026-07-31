from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import shutil

from src.inference.predictor import predict_image
from src.llm.historicvision_agent import HistoricVisionAgent

app = FastAPI(
    title="HistoricVision API",
    version="1.0"
)

# ============================================
# CORS
# ============================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

agent = HistoricVisionAgent()


# ============================================
# Models
# ============================================

class ChatRequest(BaseModel):
    monument: str
    question: str


# ============================================
# Home
# ============================================

@app.get("/")
def home():
    return {
        "Project": "HistoricVision",
        "Status": "Running"
    }


# ============================================
# Image Prediction
# ============================================

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    save_path = UPLOAD_DIR / file.filename

    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return predict_image(str(save_path))


# ============================================
# AI Chat
# ============================================

@app.post("/chat")
def chat(request: ChatRequest):

    question = f"{request.question} about {request.monument}"

    response = agent.chat(question)

    return response