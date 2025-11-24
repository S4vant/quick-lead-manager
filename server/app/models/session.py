from datetime import datetime
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import DateTime, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.core.db import Base

class Session(Base):
    __tablename__ = "sessions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    token: Mapped[str] = mapped_column(String, unique=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    expires_at: Mapped[datetime] = mapped_column(DateTime)

    
    user = relationship("User", back_populates="sessions")

    def __repr__(self) -> str:
        return (
            f"Session(id={self.id!r}, token={self.token!r}, "
            f"user_id={self.user_id!r}, expires_at={self.expires_at!r})"
        )