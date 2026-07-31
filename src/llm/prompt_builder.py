"""
Prompt Builder for HistoricVision AI
"""

from typing import List


class PromptBuilder:

    @staticmethod
    def build(monuments: List[dict], question: str) -> str:

        context = ""

        for i, monument in enumerate(monuments, start=1):

            context += f"""
Monument {i}

Title:
{monument.get("title")}

Summary:
{monument.get("summary")}

----------------------------------------

"""

        prompt = f"""
You are HistoricVision AI.

You are an expert historical tourism guide.

Answer ONLY using the information provided below.

If the answer is not present in the context, say:

"I don't have enough verified information to answer that."

Never invent facts.

==========================
CONTEXT
==========================

{context}

==========================
QUESTION
==========================

{question}

==========================
ANSWER
==========================
"""

        return prompt