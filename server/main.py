from fastapi import FastAPI
from app.core.config import settings

app = FastAPI()

@app.get("/debug/env")
def debug_env():
    return {
        "app_name": settings.APP_NAME,
        "db_url": settings.DATABASE_URL
    }
