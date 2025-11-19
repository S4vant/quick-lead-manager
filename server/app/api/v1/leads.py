from fastapi import APIRouter

router = APIRouter(
    prefix="/leads",
    tags=["Leads"]
)

@router.get("/get_leads")
async def read_leads():
    return {"msg": "list of leads"}