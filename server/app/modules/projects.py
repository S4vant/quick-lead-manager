from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ProjectBase(BaseModel):
    name: str

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    name: Optional[str] = None

class ProjectResponse(BaseModel):
    id: int
    name: str
    x_api_key: str
    leeds_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
        json_schema_extra  = {
            "example": {
                "id": 1,
                "name": "First Project Example",
                "x_api_key": "sk_generated_api_key_1234",
                "leeds_id": "LEADS-XYZ789",
                "created_at": "2023-10-01T12:00:00",
                "updated_at": "2023-10-05T15:30:00"
            }
        }