from pydantic import BaseModel
from datetime import date
from typing import List

class DailyMetric(BaseModel):
    date: date
    users_count: int = 0
    projects_count: int = 0
    leads_count: int = 0

class MetricTimeSeries(BaseModel):
    data: List[DailyMetric]

class MonthlyMetric(BaseModel):
    month: str
    mean_users: int

class MonthlyTimeSeries(BaseModel):
    data: List[MonthlyMetric]

class RolesMonthlyMetric(BaseModel):
    date: str
    managers_count: int = 0
    operators_count: int = 0
    clients_count: int = 0

class RolesTimeSeries(BaseModel):
    data: List[RolesMonthlyMetric]