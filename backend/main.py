from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy.orm import Session
import crud, models, database

app = FastAPI()

@app.on_event("startup")
def startup():
    models.Base.metadata.create_all(bind=database.engine)

@app.get("/profile")
def read_profile(db: Session = Depends(database.get_db)):
    profile = crud.get_profile(db)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@app.post("/profile")
def create_profile(profile: models.Profile, db: Session = Depends(database.get_db)):
    return crud.create_profile(db, profile.dict())

@app.put("/profile/{profile_id}")
def update_profile(profile_id: int, profile_data: dict, db: Session = Depends(database.get_db)):
    updated_profile = crud.update_profile(db, profile_id, profile_data)
    if not updated_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return updated_profile
