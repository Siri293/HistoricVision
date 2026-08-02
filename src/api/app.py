from pathlib import Path
import shutil

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from src.inference.predictor import predict_image
from src.llm.historicvision_agent import HistoricVisionAgent

# NEW IMPORT
from src.gps.gps_routes import router as gps_router 
from src.api.nearby import router as nearby_router
from src.api.chat import router as chat_router
from src.api.planner import router as planner_router
from src.api.monument import router as monument_router
app = FastAPI(
    title="HistoricVision API",
    version="1.0"
)

# ======================================================
# CORS
# ======================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ======================================================
# Upload Folder
# ======================================================

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

# ======================================================
# AI Agent
# ======================================================

agent = HistoricVisionAgent()

# ======================================================
# Register GPS Routes
# ======================================================

app.include_router(gps_router)

app.include_router(nearby_router)

app.include_router(chat_router)

app.include_router(planner_router)

app.include_router(monument_router)
# ======================================================
# Request Models
# ======================================================

class ChatRequest(BaseModel):
    monument: str
    question: str


# ======================================================
# Home
# ======================================================
@app.get("/")
def home():
    return {
        "Project": "HistoricVision",
        "Status": "Running",
        "TEST": "SIRI GPS"
    }

# ======================================================
# Image Prediction
# ======================================================

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    save_path = UPLOAD_DIR / file.filename

    with open(save_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return predict_image(str(save_path))


# ======================================================
# AI Chat
# ======================================================

@app.post("/chat")
def chat(request: ChatRequest):

    question = f"{request.question} about {request.monument}"

    response = agent.chat(question)

    return response