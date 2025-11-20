from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session

from server.app.core.db import get_db
from server.app.models import Lead
from server.app.modules.leads.schemas import LeadsResponse, LeadsCreate

router = APIRouter(
    prefix="/leads",
    tags=["Leads"]
)

@router.get("", response_model=list[LeadsResponse])
async def get_all_leads(db: Session = Depends(get_db)):
    leads = db.query(Lead).all()
    return leads

@router.get("/{lead_id}", response_model=LeadsResponse)
async def get_lead(lead_id: int, db: Session = Depends(get_db)):
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    return lead

@router.post("", response_model=LeadsResponse, status_code=status.HTTP_201_CREATED)
async def create_lead(lead_create: LeadsCreate, db: Session = Depends(get_db)):
    db_lead = Lead(
        name=lead_create.name,
        phone=lead_create.phone,
        email=lead_create.email,
        project_id=lead_create.project_id,
        dynamic_fields=lead_create.dynamic_fields,
        status=lead_create.status,
        comment=lead_create.comment
    )
    db.add(db_lead)
    db.commit()
    db.refresh(db_lead)
    return db_lead

