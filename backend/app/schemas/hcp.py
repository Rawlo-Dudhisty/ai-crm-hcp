from pydantic import BaseModel

class HCPBase(BaseModel):
    name: str
    specialization: str
    hospital: str
    city: str

class HCPCreate(HCPBase):
    pass

class HCPResponse(HCPBase):
    id: int

    class Config:
        from_attributes = True