from pydantic import BaseModel
from datetime import date

class ProjectsTimeSeriesPoint(BaseModel):
    date: date
    projects_count: int

class LeadsTimeSeriesPoint(BaseModel):
    date: date
    leads_count: int

class UsersTimeSeriesPoint(BaseModel):
    date: date
    users_count: int