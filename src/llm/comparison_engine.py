"""
HistoricVision Comparison Engine
"""

from src.services.vector_search import search_monuments
from src.llm.ollama_client import OllamaClient


class ComparisonEngine:

    def __init__(self):

        self.llm = OllamaClient()

    def compare(self, monuments):

        contexts = []

        for monument in monuments:

            results = search_monuments(
                monument,
                limit=1,
                threshold=0.45
            )

            if results:

                contexts.append(
                    f"""
Monument:
{results[0]["title"]}

Information:
{results[0]["summary"]}

(Source: HistoricVision Database)
"""
                )

            else:

                contexts.append(
                    f"""
Monument:
{monument}

Information:
Use your own historical knowledge.

(Source: General Knowledge)
"""
                )

        prompt = f"""
You are HistoricVision AI.

Compare these monuments.

{''.join(contexts)}

Write the comparison in a nice table.

Compare:

• History

• Architecture

• Location

• UNESCO Status

• Cultural Importance

• Tourism

Then conclude with the major differences.
"""

        return self.llm.generate(prompt)