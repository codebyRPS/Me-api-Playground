from models import Profile
from sqlalchemy.orm import Session

def get_profile(db: Session):
    return db.query(Profile).first()

def create_profile(db: Session, profile_data):
    db_profile = Profile(**profile_data)
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile

def update_profile(db: Session, profile_id: int, profile_data):
    db_profile = db.query(Profile).filter(Profile.id == profile_id).first()
    if db_profile:
        for key, value in profile_data.items():
            setattr(db_profile, key, value)
        db.commit()
        db.refresh(db_profile)
    return db_profile

def get_projects(db: Session, skill: str = None):
    # Assume you have a Project model for projects table
    project_query = db.query(Project)
    if skill:
        project_query = project_query.filter(Project.skills.contains(skill))
    return project_query.all()
