from sqlalchemy import Column, Integer, String, DateTime, JSON, func
from sqlalchemy.orm import relationship
from sqlalchemy.orm import declarative_base

Base = declarative_base()
class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True)
    project_id = Column(Integer)
    name = Column(String)
    phone = Column(String)
    email = Column(String)
    dynamic_fields = Column(JSON)
    status = Column(String, default="new")
    comment = Column(String)
    created_at = Column(DateTime, server_default=func.now())

    def __repr__(self):
        return f"<Lead id={self.id} name={self.name} email={self.email} status={self.status}>"