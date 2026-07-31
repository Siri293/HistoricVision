"""
HistoricVision Planner

Determines how a user's question should be handled.
"""

import re


class Planner:

    COMPARE_KEYWORDS = [
        "compare",
        "difference",
        "versus",
        "vs"
    ]

    TRAVEL_KEYWORDS = [
        "trip",
        "tour",
        "visit",
        "itinerary",
        "travel"
    ]

    @staticmethod
    def detect(question: str):

        q = question.lower()

        if any(word in q for word in Planner.COMPARE_KEYWORDS):
            return "compare"

        if any(word in q for word in Planner.TRAVEL_KEYWORDS):
            return "travel"

        return "general"

    @staticmethod
    def extract_entities(question: str):
        """
        Very simple entity extractor.

        Later we'll replace this with an LLM-based extractor.
        """

        entities = re.split(
            r"\b(compare|vs|versus|and)\b",
            question,
            flags=re.IGNORECASE
        )

        cleaned = []

        for item in entities:

            item = item.strip()

            if item.lower() in [
                "",
                "compare",
                "vs",
                "versus",
                "and"
            ]:
                continue

            cleaned.append(item)

        return cleaned