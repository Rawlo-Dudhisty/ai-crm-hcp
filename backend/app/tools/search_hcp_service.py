from langchain_core.tools import tool
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.hcp import HCP


@tool
def search_hcp(name: str):
    """
    Search an HCP by name and return the matching record.
    """

    db: Session = SessionLocal()

    try:
        hcp = (
            db.query(HCP)
            .filter(HCP.name.ilike(f"%{name}%"))
            .first()
        )

        if not hcp:
            return {
                "success": False,
                "message": "HCP not found",
            }

        return {
            "success": True,
            "hcp_id": hcp.id,
            "hcp_name": hcp.name,
            "specialization": hcp.specialization,
            "hospital": hcp.hospital,
            "city": hcp.city,
        }

    finally:
        db.close()