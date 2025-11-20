from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, JSON, func
from sqlalchemy.orm import relationship
from server.app.core.db import Base


class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)

    name = Column(String)
    phone = Column(String)
    email = Column(String)
    
    dynamic_fields = Column(JSON)

    status = Column(String, default="new")
    comment = Column(String)

    created_at = Column(DateTime, server_default=func.now())

    project = relationship("Project", back_populates="leads")
    def __repr__(self):
        return f"<Lead id={self.id} name={self.name} email={self.email} status={self.status}>"