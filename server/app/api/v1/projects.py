from fastapi import APIRouter

router = APIRouter(
    prefix="/projects",
    tags=["projects"]
)

@router.get("/get_projects")
async def read_projects():
    return {"msg": "list of projects"}
