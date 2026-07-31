"""
HistoricVision Configuration

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

import json
from pathlib import Path

import torch


# ==========================================================
# Project Root
# ==========================================================

ROOT = Path(__file__).resolve().parents[2]


# ==========================================================
# Directories
# ==========================================================

CHECKPOINT_DIR = ROOT / "checkpoints"

DATA_DIR = ROOT / "data"

RAW_DATA_DIR = DATA_DIR / "raw"

PROCESSED_DATA_DIR = DATA_DIR / "processed"


# ==========================================================
# Model
# ==========================================================

MODEL_NAME = "vit_base_patch16_224"

MODEL_PATH = CHECKPOINT_DIR / "HistoricVision_v1_best.pth"

CLASS_MAPPING_PATH = CHECKPOINT_DIR / "class_mapping.json"


# ==========================================================
# Device
# ==========================================================

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")


# ==========================================================
# Classes
# ==========================================================

if not CLASS_MAPPING_PATH.exists():
    raise FileNotFoundError(
        f"class_mapping.json not found:\n{CLASS_MAPPING_PATH}"
    )

with open(CLASS_MAPPING_PATH, "r") as f:
    CLASS_MAPPING = json.load(f)

NUM_CLASSES = len(CLASS_MAPPING)


# ==========================================================
# Image
# ==========================================================

IMAGE_SIZE = 224

BATCH_SIZE = 32


# ==========================================================
# Training
# ==========================================================

LEARNING_RATE = 1e-4

EPOCHS = 10


# ==========================================================
# API
# ==========================================================

CONFIDENCE_THRESHOLD = 60