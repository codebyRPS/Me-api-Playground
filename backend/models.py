from sqlalchemy import Column, Integer, String
from sqlalchemy.types import JSON
from database import Base

class Profile(Base):
    __tablename__ = "profile"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    education = Column(String)
    skills = Column(JSON)
    projects = Column(JSON)
    works = Column(JSON)
    links = Column(JSON)
