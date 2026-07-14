from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.hcp import HCP
from app.schemas.hcp import HCPCreate

router = APIRouter(prefix="/hcps", tags=["HCP"])

@router.post("/")
def create_hcp(hcp: HCPCreate, db: Session = Depends(get_db)):
    new_hcp = HCP(**hcp.model_dump())
    db.add(new_hcp)
    db.commit()
    db.refresh(new_hcp)
    return new_hcp

@router.get("/")
def get_hcps(db: Session = Depends(get_db)):
    return db.query(HCP).all()