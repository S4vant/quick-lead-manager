from fastapi import FastAPI
from app.core.config import settings
from app.api.v1 import api_router
from fastapi.middleware.cors import CORSMiddleware  

app = FastAPI(title="Quick Lead Manager API")

# Вся API версии v1
app.include_router(api_router, prefix="/api/v1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "OK"}

@app.get("/debug/env")
def debug_env():
    return {
        "app_name": settings.APP_NAME,
        "db_url": settings.DATABASE_URL
    }
