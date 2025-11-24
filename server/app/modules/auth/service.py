from datetime import datetime, timedelta
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from sqlalchemy.orm import selectinload
from app.models.session import Session as SessionModel
from app.models.user import User
from app.models.session import Session
from app.modules.auth.utils import verify_password, generate_session_token


SESSION_LIFETIME = timedelta(days=7)


async def authenticate_user(db: AsyncSession, email: str, password: str):
    q = select(User).where(User.email == email)
    result = await db.execute(q)
    user = result.scalar_one_or_none()

    if user is None:
        return None

    ok = await verify_password(password, user.password_hash)
    if not ok:
        return None

    return user


async def create_session(db: AsyncSession, user_id: int) -> str:
    token = generate_session_token()
    session = SessionModel(user_id=user_id, token=token, expires_at=datetime.utcnow() + SESSION_LIFETIME)
    db.add(session)
    await db.commit()

    await db.refresh(session)

    return session.token


async def get_session(db: AsyncSession, token: str):
    result = await db.execute(
        select(Session)
        .options(selectinload(Session.user))
        .where(Session.token == token)
    )
    return result.scalars().first()

async def delete_session(db: AsyncSession, token: str):
    query = delete(Session).where(Session.token == token)
    await db.execute(query)
    await db.commit()
