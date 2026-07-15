from fastapi import APIRouter
from pydantic import BaseModel

from app.agents.graph import graph

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"],
)


class ChatRequest(BaseModel):
    message: str


@router.post("/")
async def chat(request: ChatRequest):

    state = {
        "user_input": request.message,
        "tool": "",
        "fields": {},
        "response": {},
    }

    result = graph.invoke(state)

    return result["response"]