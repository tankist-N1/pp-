from pydantic import BaseModel
from datetime import datetime

class PeopleCountBase(BaseModel):
    count: int

class PeopleCountCreate(PeopleCountBase):
    pass

class PeopleCountResponse(PeopleCountBase):
    id: int
    timestamp: datetime

    class Config:
        orm_mode = True
