from sqlalchemy import Column, Integer, String, Date, Time, Text, ForeignKey
from app.database.database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_id = Column(Integer, ForeignKey("hcps.id"), nullable=False)

    interaction_type = Column(String(50), nullable=True)

    interaction_date = Column(Date, nullable=True)

    interaction_time = Column(Time, nullable=True)

    discussion = Column(Text, nullable=True)

    summary = Column(Text, nullable=True)

    sentiment = Column(String(50), nullable=True)

    outcome = Column(Text, nullable=True)

    follow_up = Column(Text, nullable=True)