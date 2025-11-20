from fastapi import FastAPI
from server.app.core.config import settings
from server.app.api.v1 import api_router

app = FastAPI(title="Quick Lead Manager API")

# Вся API версии v1
app.include_router(api_router, prefix="/api/v1")

@app.get("/")
def root():
    return {"status": "OK"}

@app.get("/debug/env")
def debug_env():
    return {
        "app_name": settings.APP_NAME,
        "db_url": settings.DATABASE_URL
    }
