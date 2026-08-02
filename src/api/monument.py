from fastapi import APIRouter, HTTPException
from src.services.wikipedia_service import get_monument_info

router = APIRouter()

@router.get("/monument/{name}")
async def get_monument(name: str):

    info = get_monument_info(name)

    if not info:
        raise HTTPException(
            status_code=404,
            detail="Monument not found on Wikipedia."
        )

    return info