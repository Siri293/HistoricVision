from fastapi import APIRouter
from pydantic import BaseModel
from src.assistant.ollama_chat import ask_ollama

router = APIRouter()

class PlannerRequest(BaseModel):
    location: str
    days: int
    budget: str

@router.post("/planner")
async def planner(req: PlannerRequest):

    prompt = f"""
Generate a {req.days}-day historical tourism itinerary.

Location: {req.location}

Budget: {req.budget}

Include:
- Morning
- Afternoon
- Evening
- Transport
- Food
- Nearby historical places
- Travel tips
"""

    result = ask_ollama(prompt)

    return {"plan": result}