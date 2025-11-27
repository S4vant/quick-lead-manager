from pydantic import BaseModel
from datetime import date
from typing import Optional

class PeriodStats(BaseModel):
    period_count: int
    period_name: str

class MetricsResponse(BaseModel):
    last_24_hours: int
    last_week: int
    last_month: int
    last_90_days: int
    last_year: int
    custom_period: Optional[PeriodStats] = None