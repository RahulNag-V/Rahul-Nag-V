from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from backend.database.database import get_db
from backend.database.repositories.session_repository import SessionRepository
from backend.schemas.analysis import AnalysisSessionResponse
from backend.api.auth import get_current_user

router = APIRouter(prefix="/api/analysis", tags=["Analysis"])

@router.get("", response_model=List[AnalysisSessionResponse])
def get_analysis_sessions(
    skip: int = 0, 
    limit: int = 50,
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    repo = SessionRepository(db, clerk_user_id)
    items, total = repo.list_paginated(skip=skip, limit=limit)
    return items

@router.get("/{analysis_id}", response_model=AnalysisSessionResponse)
def get_analysis_session(
    analysis_id: int, 
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    repo = SessionRepository(db, clerk_user_id)
    session = repo.get_by_id(analysis_id)
    if not session:
        raise HTTPException(status_code=404, detail="Analysis session not found")
    return session
