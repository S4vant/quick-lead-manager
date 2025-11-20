from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from server.app.core.db import Base



class Role(Base):
    __tablename__ = "roles"

    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(String)

    users = relationship("User", back_populates="role")
