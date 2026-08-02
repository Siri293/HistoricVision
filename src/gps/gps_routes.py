from fastapi import APIRouter
from .nearby_service import NearbyService

router = APIRouter(
    prefix="/gps",
    tags=["GPS"]
)

service = NearbyService()


@router.get("/nearby")
def nearby(latitude: float, longitude: float):

    places = service.get_nearby_monuments(
        latitude,
        longitude
    )

    return {
        "status": "success",
        "places": places
    }