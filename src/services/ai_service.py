"""
HistoricVision AI Service
"""

from src.llm.historicvision_agent import HistoricVisionAgent


class AIService:

    def __init__(self):

        self.agent = HistoricVisionAgent()

    def ask(self, question):

        return self.agent.chat(question)