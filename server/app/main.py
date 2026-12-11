from fastapi import FastAPI
from app.core.config import settings
from app.api.v1 import api_router
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.middleware.cors import CORSMiddleware  
from app.core.rabbit import get_connection
from migrations.seed import seed_base_roles

app = FastAPI(title="Quick Lead Manager API")

# Вся API версии v1
app.include_router(api_router, prefix="/api/v1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://s4vant.ddns.net",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.on_event("startup")
async def startup_event():
    app.state.rabbit_connection = await get_connection()

@app.on_event("shutdown")
async def shutdown_event():
    await app.state.rabbit_connection.close()
@app.get("/")
def root():
    return {"status": "OK"}

@app.get("/debug/env")
def debug_env():
    return {
        "app_name": settings.APP_NAME,
        "db_url": settings.DATABASE_URL
    }
