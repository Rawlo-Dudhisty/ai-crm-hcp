from langchain_core.tools import tool
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.interaction import Interaction


@tool
def edit_interaction(
    interaction_id: int,
    discussion: str = None,
    summary: str = None,
    sentiment: str = None,
    outcome: str = None,
    follow_up: str = None,
):
    """
    Edit an existing interaction.
    """

    db: Session = SessionLocal()

    try:

        interaction = (
            db.query(Interaction)
            .filter(Interaction.id == interaction_id)
            .first()
        )

        if not interaction:
            return {
                "status": "error",
                "message": "Interaction not found"
            }

        if discussion is not None:
            interaction.discussion = discussion

        if summary is not None:
            interaction.summary = summary

        if sentiment is not None:
            interaction.sentiment = sentiment

        if outcome is not None:
            interaction.outcome = outcome

        if follow_up is not None:
            interaction.follow_up = follow_up

        db.commit()
        db.refresh(interaction)

        return {
            "status": "success",
            "message": "Interaction updated successfully",
            "interaction_id": interaction.id
        }

    except Exception as e:

        db.rollback()

        return {
            "status": "error",
            "message": str(e)
        }

    finally:
        db.close()