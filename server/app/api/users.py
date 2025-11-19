from fastapi import APIRouter

router = APIRouter(
    prefix="/users",
    tags=["users"]
)

@router.get("/users")
async def users():
    return {"msg": "list of users"}