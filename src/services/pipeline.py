"""
HistoricVision Pipeline
"""

from src.services.ai_service import AIService
from src.database.crud import MonumentCRUD


class HistoricVisionPipeline:

    def __init__(self, vision_model):

        self.ai = AIService()

        self.db = MonumentCRUD()

        self.vision = vision_model

    def process(self, image_path):

        monument = self.vision.predict(image_path)

        metadata = self.db.get_monument(monument)

        question = f"""
Tell me about {monument}.
"""

        ai = self.ai.ask(question)

        return {

            "prediction": monument,

            "metadata": metadata,

            "ai": ai

        }