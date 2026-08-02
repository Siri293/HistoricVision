import time
from src.services.wikipedia_service import get_monument_info
from fastapi import APIRouter
from pydantic import BaseModel
from src.services.context_service import get_current_monument
from src.assistant.ollama_chat import ask_ollama

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
async def chat(req: ChatRequest):

    start = time.time()

    current = get_current_monument()

    if current:
        wikipedia = get_monument_info(current)
    else:
        wikipedia = get_monument_info(req.message)

    print("Wikipedia Time:", time.time() - start)

    if wikipedia:

        prompt = f"""
You are HistoricVision AI.

Use the following Wikipedia information to answer the user's question.

Title:
{wikipedia["title"]}

Summary:
{wikipedia["summary"]}

User Question:
{req.message}

Answer naturally.
"""

    else:
        prompt = req.message

    llm_start = time.time()

    answer = ask_ollama(prompt)

    print("Ollama Time:", time.time() - llm_start)
    print("Total Time:", time.time() - start)

    return {
        "reply": answer
    }