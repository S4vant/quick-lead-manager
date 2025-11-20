from pydantic import BaseModel
from typing import Any, Dict, Optional
from datetime import datetime

class LeadsBase(BaseModel):
    name: str
    phone: str
    email: str
    dynamic_fields: Optional[Dict[str, Any]] = None
    status: str
    comments: Optional[str] = None

class LeadsCreate(LeadsBase):
    project_id: int

class LeadsUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    dynamic_fields: Optional[Dict[str, Any]] = None
    status: Optional[str] = None
    comment: Optional[str] = None

class LeadsResponse(LeadsBase):
    id: int
    project_id: int
    created_at: datetime

    class Config:
        orm_mode = True
