"""
HistoricVision AI Agent
"""

from src.llm.rag_engine import RAGEngine
from src.llm.response_generator import ResponseGenerator
from src.llm.conversation_memory import ConversationMemory
from src.llm.planner import Planner
from src.llm.comparison_engine import ComparisonEngine


class HistoricVisionAgent:

    def __init__(self):

        self.rag = RAGEngine()

        self.memory = ConversationMemory()

        self.compare_engine = ComparisonEngine()

    def chat(self, question):

        self.memory.add(
            "user",
            question
        )

        intent = Planner.detect(question)

        if intent == "compare":

            monuments = Planner.extract_entities(question)

            answer = self.compare_engine.compare(monuments)

            self.memory.add(
                "assistant",
                answer
            )

            return {

                "answer": answer,

                "sources": []

            }

        result = self.rag.ask(question)

        self.memory.add(
            "assistant",
            result["answer"]
        )

        return ResponseGenerator.format(

            result["answer"],

            result["retrieved"]

        )