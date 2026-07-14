from sqlalchemy import Column, Integer, String, Date, Time, Text, ForeignKey
from app.database.database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_id = Column(Integer, ForeignKey("hcps.id"))

    interaction_type = Column(String(50))

    interaction_date = Column(Date)

    interaction_time = Column(Time)

    discussion = Column(Text)

    summary = Column(Text)

    sentiment = Column(String(50))

    outcome = Column(Text)

    follow_up = Column(Text)