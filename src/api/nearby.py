from fastapi import APIRouter
from src.services.nearby_service import get_nearby_monuments

router = APIRouter()


@router.get("/nearby/{monument_name}")
async def nearby(monument_name: str):

    places = get_nearby_monuments(monument_name)

    return {
        "monument": monument_name,
        "nearby_places": places
    }