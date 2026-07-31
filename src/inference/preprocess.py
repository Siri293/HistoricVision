"""
HistoricVision Image Preprocessing

Author  : Siri
Project : HistoricVision
Version : 1.0
"""

from pathlib import Path

from PIL import Image
from torchvision import transforms

from src.utils.config import (
    IMAGE_SIZE,
    MEAN,
    STD,
)


class ImagePreprocessor:
    """
    Handles image preprocessing for inference.
    """

    def __init__(self):

        self.transform = transforms.Compose([
            transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=MEAN,
                std=STD
            )
        ])

    def preprocess(self, image_path):

        image_path = Path(image_path)

        if not image_path.exists():
            raise FileNotFoundError(
                f"Image not found:\n{image_path}"
            )

        image = Image.open(image_path).convert("RGB")

        tensor = self.transform(image)

        tensor = tensor.unsqueeze(0)

        return image, tensor