from pydantic import BaseModel
from typing import Optional


class InteractionCreate(BaseModel):
    hcp_name: Optional[str] = None

    interaction_type: Optional[str] = None
    interaction_date: Optional[str] = None
    interaction_time: Optional[str] = None

    discussion: Optional[str] = None
    summary: Optional[str] = None

    sentiment: Optional[str] = None
    outcome: Optional[str] = None
    follow_up: Optional[str] = None


class InteractionResponse(InteractionCreate):
    id: int

    class Config:
        from_attributes = True