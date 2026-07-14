from fastapi import APIRouter
from pydantic import BaseModel

from app.services.extractor import extract_interaction

router = APIRouter(prefix="/chat", tags=["AI Chat"])


class ChatRequest(BaseModel):
    message: str


@router.post("/")
async def chat(request: ChatRequest):

    response = extract_interaction(request.message)

    return response