try:
    from fastapi import APIRouter
except ModuleNotFoundError:  # pragma: no cover - fallback for missing dependency in editor env
    class APIRouter:
        def __init__(self, *args, **kwargs):
            pass

        def post(self, *args, **kwargs):
            def decorator(func):
                return func

            return decorator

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