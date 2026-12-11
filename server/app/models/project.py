from sqlalchemy import Column, Integer, String, DateTime, func
from sqlalchemy.orm import relationship
from app.core.db import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    api_key = Column(String, unique=True, nullable=False, index=True)
    description = Column(String)
    status = Column(String, nullable=False, default="active")
    created_at = Column(DateTime, server_default=func.now())

    users = relationship(
        "User",
        secondary="user_projects",
        back_populates="projects",
        lazy="selectin"
    )

    leads = relationship("Lead", back_populates="project")
