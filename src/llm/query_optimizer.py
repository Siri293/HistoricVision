"""
Query Optimizer

Converts natural language into better vector search queries.
"""

from src.llm.planner import Planner


class QueryOptimizer:

    @staticmethod
    def optimize(question: str):

        entities = Planner.extract_entities(question)

        if entities:

            return entities[0]

        return question