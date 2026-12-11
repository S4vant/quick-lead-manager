from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from app.core.db import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, nullable=False, index = True)
    password_hash = Column(String, nullable=False)
    first_name = Column(String)
    last_name = Column(String)
    role_id = Column(Integer, ForeignKey("roles.id"), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())

    role = relationship("Role", back_populates="users", lazy="selectin")

    projects = relationship(
        "Project",
        secondary="user_projects",
        back_populates="users",
        lazy="selectin"
    )

    sessions = relationship("Session", back_populates="user", lazy="selectin")
