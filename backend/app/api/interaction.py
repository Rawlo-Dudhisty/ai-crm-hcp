from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.interaction import Interaction
from app.schemas.interaction import InteractionCreate

router = APIRouter(prefix="/interactions", tags=["Interactions"])

@router.post("/")
def create_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    interaction = Interaction(**data.model_dump())
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction

@router.get("/")
def get_interactions(db: Session = Depends(get_db)):
    return db.query(Interaction).all()