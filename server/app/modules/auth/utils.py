
from passlib.context import CryptContext
from ..users.utils import pwd_context 
import secrets
from starlette.concurrency import run_in_threadpool



pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

async def hash_password(password: str) -> str:
    # возвращаем полный хеш argon2
    return await run_in_threadpool(pwd_context.hash, password)

async def verify_password(plain_password: str, hashed_password: str) -> bool:
    # обязательно await
    return await run_in_threadpool(pwd_context.verify, plain_password, hashed_password)

def generate_session_token() -> str:
    return secrets.token_urlsafe(32)

