from langchain_core.tools import tool
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.hcp import HCP
from app.models.interaction import Interaction


@tool
def log_interaction(
    doctor_name: str,
    interaction_type: str,
    discussion: str,
    summary: str = "",
    sentiment: str = "",
    outcome: str = "",
    follow_up: str = "",
):
    """
    Save an interaction into the CRM database.
    """

    db: Session = SessionLocal()

    try:

        hcp = (
            db.query(HCP)
            .filter(HCP.name.ilike(f"%{doctor_name}%"))
            .first()
        )

        if not hcp:
            return {
                "status": "error",
                "message": f"HCP '{doctor_name}' not found."
            }

        interaction = Interaction(
            hcp_id=hcp.id,
            interaction_type=interaction_type,
            discussion=discussion,
            summary=summary,
            sentiment=sentiment,
            outcome=outcome,
            follow_up=follow_up,
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)

        return {
            "status": "success",
            "interaction_id": interaction.id,
            "doctor": hcp.name,
        }

    except Exception as e:

        db.rollback()

        return {
            "status": "error",
            "message": str(e),
        }

    finally:
        db.close()