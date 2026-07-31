from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

router = APIRouter()


@router.post("/predict")
async def predict_image(

        image: UploadFile = File(...)
):

    return {

        "status": "Coming Soon"

    }