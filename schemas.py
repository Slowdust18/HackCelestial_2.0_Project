from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ComplaintResponse(BaseModel):
    id: int
    title: str
    description: str
    department: str
    status: str
    image_url: Optional[str]
    location: dict   # GeoJSON output from PostGIS
    created_at: datetime

    class Config:
        orm_mode = True