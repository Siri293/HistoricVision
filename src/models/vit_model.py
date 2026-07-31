"""
HistoricVision Vision Transformer Model

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

from pathlib import Path

import timm
import torch
import torch.nn as nn

from src.utils.config import (
    DEVICE,
    MODEL_NAME,
    MODEL_PATH,
    NUM_CLASSES
)


class HistoricVisionModel:
    """
    Vision Transformer Model Loader
    """

    def __init__(self):

        self.device = DEVICE

        self.model = self._create_model()

    def _create_model(self):

        model = timm.create_model(
            MODEL_NAME,
            pretrained=False,
            num_classes=NUM_CLASSES
        )

        return model

    def load_weights(self):

        if not Path(MODEL_PATH).exists():

            raise FileNotFoundError(
                f"Model file not found:\n{MODEL_PATH}"
            )

        checkpoint = torch.load(
            MODEL_PATH,
            map_location=self.device
        )

        model_state = checkpoint

        if isinstance(checkpoint, dict):

            if "state_dict" in checkpoint:
                model_state = checkpoint["state_dict"]

            elif "model_state_dict" in checkpoint:
                model_state = checkpoint["model_state_dict"]

        self.model.load_state_dict(model_state)

        self.model.to(self.device)

        self.model.eval()

        return self.model

    def get_model(self):

        return self.model