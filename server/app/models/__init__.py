from .role import Role
from .user import User
from .project import Project
from .lead import Lead
from .session import Session
from .permission import Permission
from app.core.db import Base
from sqlalchemy import Table, Column, Integer, ForeignKey

user_projects = Table(
    "user_projects",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id"), primary_key=True),
    Column("project_id", Integer, ForeignKey("projects.id"), primary_key=True),
)
