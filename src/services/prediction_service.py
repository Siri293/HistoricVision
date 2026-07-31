"""
Prediction Service
"""

class PredictionService:

    def __init__(self, vision_model):

        self.model = vision_model

    def predict(self, image_path):

        prediction = self.model.predict(image_path)

        return prediction