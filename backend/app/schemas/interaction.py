from pydantic import BaseModel
from datetime import date, time
from typing import Optional

class InteractionCreate(BaseModel):
    hcp_id: int
    interaction_type: str
    interaction_date: date
    interaction_time: time
    discussion: str
    summary: Optional[str] = None
    sentiment: Optional[str] = None
    outcome: Optional[str] = None
    follow_up: Optional[str] = None


class InteractionResponse(InteractionCreate):
    id: int

    class Config:
        from_attributes = True