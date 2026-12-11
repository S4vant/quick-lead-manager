from pydantic import BaseModel, EmailStr
from typing import Optional, Dict, Any
from datetime import datetime

class Project(BaseModel):
    id: int
    name: str

class LeadBase(BaseModel):
    project_id: int
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    dynamic_fields: Optional[Dict[str, Any]] = None
    status: Optional[str] = "new"
    comment: Optional[str] = None

class LeadCreate(LeadBase):
    pass

class LeadUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    dynamic_fields: Optional[Dict[str, Any]] = None
    status: Optional[str] = None
    comment: Optional[str] = None

class LeadOut(BaseModel):
    id: int
    project: Project
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    dynamic_fields: Optional[Dict[str, Any]] = None
    status: Optional[str] = "new"
    comment: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True