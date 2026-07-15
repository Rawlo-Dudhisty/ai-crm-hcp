from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.interaction import Interaction
from app.models.hcp import HCP
from app.schemas.interaction import InteractionCreate

router = APIRouter(
    prefix="/interactions",
    tags=["Interactions"],
)


@router.post("/")
def create_interaction(
    data: InteractionCreate,
    db: Session = Depends(get_db),
):
    try:

        hcp = None

        # Search by HCP name if available
        if data.hcp_name:
            hcp = (
                db.query(HCP)
                .filter(HCP.name.ilike(f"%{data.hcp_name}%"))
                .first()
            )

        # Create HCP automatically if not found
        if not hcp:
            hcp = HCP(
                name=data.hcp_name or "Unknown Doctor",
                specialization="",
                hospital="",
                city=""
            )
            db.add(hcp)
            db.commit()
            db.refresh(hcp)

        interaction = Interaction(
            hcp_id=hcp.id,
            interaction_type=data.interaction_type,
            interaction_date=data.interaction_date or None,
            interaction_time=data.interaction_time or None,
            discussion=data.discussion,
            summary=data.summary,
            sentiment=data.sentiment,
            outcome=data.outcome,
            follow_up=data.follow_up,
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)

        return {
            "success": True,
            "message": "Interaction Saved Successfully",
            "data": interaction,
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


@router.get("/")
def get_interactions(db: Session = Depends(get_db)):
    interactions = db.query(Interaction).all()

    return {
        "count": len(interactions),
        "data": interactions,
    }