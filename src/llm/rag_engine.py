"""
HistoricVision RAG Engine

Hybrid Retrieval-Augmented Generation

Flow:

User Question
      │
      ▼
Query Optimizer
      │
      ▼
Qdrant Search
      │
 ┌────┴────┐
 │         │
 ▼         ▼
Found    Not Found
 │         │
 ▼         ▼
Context   Ollama Knowledge
 │         │
 └────┬────┘
      ▼
Generate Response
"""

from src.services.vector_search import search_monuments
from src.llm.prompt_builder import PromptBuilder
from src.llm.ollama_client import OllamaClient
from src.llm.query_optimizer import QueryOptimizer


class RAGEngine:

    def __init__(self):

        self.llm = OllamaClient()

    def ask(self, question: str):

        # -----------------------------------------
        # Optimize the search query
        # Example:
        # "Why was Taj Mahal built?"
        #      ↓
        # "Taj Mahal"
        # -----------------------------------------

        search_query = QueryOptimizer.optimize(question)

        # -----------------------------------------
        # Search Vector Database
        # -----------------------------------------

        monuments = search_monuments(
            search_query,
            limit=3,
            threshold=0.45
        )

        # ============================================================
        # CASE 1 : Monument Found
        # ============================================================

        if monuments:

            context = ""

            for monument in monuments:

                context += f"""

Title:
{monument["title"]}

Summary:
{monument["summary"]}

Similarity Score:
{round(monument["score"],3)}

"""

            prompt = f"""
You are HistoricVision AI.

You are an intelligent historical tourism assistant.

Use the retrieved information below as the PRIMARY source.

You MAY enrich the answer using your own historical knowledge,
provided you DO NOT contradict the retrieved information.

==========================
Retrieved Information
==========================

{context}

==========================
User Question
==========================

{question}

==========================
Instructions
==========================

1. Answer naturally.

2. Give complete information.

3. If possible add interesting historical facts.

4. Keep the answer accurate.

5. Do NOT mention similarity scores.

6. Do NOT mention the database.

Answer:
"""

            answer = self.llm.generate(prompt)

            return {

                "answer": answer,

                "retrieved": monuments

            }

        # ============================================================
        # CASE 2 : Not Found in Database
        # ============================================================

        prompt = f"""
You are HistoricVision AI.

The user's question is NOT covered by the local HistoricVision database.

Answer using your own historical knowledge.

If the question is historical,
answer accurately.

Question:

{question}

Answer:
"""

        answer = self.llm.generate(prompt)

        return {

            "answer": answer,

            "retrieved": []

        }