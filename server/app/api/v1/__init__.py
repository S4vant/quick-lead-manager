from fastapi import APIRouter
from .leads import router as leads_router
from .auth import router as auth_router
from .users import router as users_router
from .projects import router as projects_router
from .session import router as session_router
from .roles import router as roles_router
from app.modules.metrics.views import router as metrics_router

api_router = APIRouter()

# Подключаем все модули тут
api_router.include_router(leads_router)
api_router.include_router(auth_router)
api_router.include_router(users_router)
api_router.include_router(projects_router)
api_router.include_router(session_router)
api_router.include_router(roles_router)
api_router.include_router(metrics_router)