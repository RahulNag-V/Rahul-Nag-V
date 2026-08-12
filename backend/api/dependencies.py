from sqlalchemy.orm import Session
from fastapi import Depends
from backend.database.database import get_db

# Example dependency if we needed more complex injections
def get_database_session(db: Session = Depends(get_db)):
    return db
