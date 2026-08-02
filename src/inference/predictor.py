"""
HistoricVision Predictor

Author  : Siri
Project : HistoricVision
Version : 3.0
"""

import json
from pathlib import Path

import torch
from PIL import Image
import torchvision.transforms as transforms

from src.api import monument
from src.models.vit_model import HistoricVisionModel
from src.utils.config import DEVICE
from src.services.metadata_service import get_metadata
from src.llm.historicvision_agent import HistoricVisionAgent
from src.services.wikipedia_service import get_monument_info
from src.services.context_service import set_current_monument
# ==========================================================
# Project Paths
# ==========================================================

ROOT = Path(__file__).resolve().parents[2]

CLASS_MAPPING_PATH = ROOT / "checkpoints" / "class_mapping.json"


# ==========================================================
# Confidence Threshold
# ==========================================================

CONFIDENCE_THRESHOLD = 70.0


# ==========================================================
# Load Class Mapping
# ==========================================================

if not CLASS_MAPPING_PATH.exists():
    raise FileNotFoundError(
        f"class_mapping.json not found:\n{CLASS_MAPPING_PATH}"
    )

with open(CLASS_MAPPING_PATH, "r", encoding="utf-8") as f:
    CLASS_MAPPING = json.load(f)


# ==========================================================
# Image Transform
# ==========================================================

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


# ==========================================================
# Load Vision Model
# ==========================================================

model_loader = HistoricVisionModel()
model = model_loader.load_weights()

model.eval()


# ==========================================================
# Load HistoricVision AI Agent
# ==========================================================

agent = HistoricVisionAgent()


# ==========================================================
# Prediction Function
# ==========================================================

def predict_image(image_path: str):

    image = Image.open(image_path).convert("RGB")

    image = transform(image)

    image = image.unsqueeze(0).to(DEVICE)

    with torch.no_grad():

        outputs = model(image)

        probabilities = torch.softmax(outputs, dim=1)

        top_probs, top_indices = torch.topk(
            probabilities,
            k=5
        )

    top_probs = top_probs.squeeze().cpu().numpy()
    top_indices = top_indices.squeeze().cpu().numpy()

    predictions = []

    for idx, prob in zip(top_indices, top_probs):

        predictions.append(

            {

                "class_index": int(idx),

                "monument": CLASS_MAPPING[str(int(idx))],

                "confidence": round(
                    float(prob * 100),
                    2
                )

            }

        )

    best_prediction = predictions[0]

    monument = best_prediction["monument"]
    set_current_monument(monument)
    wikipedia = get_monument_info(monument)

    confidence = best_prediction["confidence"]

    # ======================================================
    # Unknown Monument
    # ======================================================

    if confidence < CONFIDENCE_THRESHOLD:

        return {

    "monument": "Unknown Monument",

    "confidence": confidence / 100,

    "message": "The uploaded image does not confidently match any monument known to HistoricVision.",

    "metadata": {},

    "ai_response": "Sorry, I couldn't identify this monument with sufficient confidence.",

    "sources": [],

    "top_predictions": predictions

}

    # ======================================================
    # Metadata
    # ======================================================

    metadata = get_metadata(monument)
    

    # ======================================================
    # AI Response
    # ======================================================

    question = f"Tell me about {monument}."

    ai_response = agent.chat(question)

    # ======================================================
    # Final Response
    # ======================================================

    return {
    "monument": monument,
    "confidence": confidence / 100,
    "metadata": metadata,
    "ai_response": ai_response["answer"],
    "sources": ai_response["sources"],
    "top_predictions": predictions,

    "wikipedia": wikipedia
}


# ==========================================================
# Local Testing
# ==========================================================

if __name__ == "__main__":

    image_path = "sample.jpg"

    result = predict_image(image_path)

    print(result)