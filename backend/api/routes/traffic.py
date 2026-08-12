from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from backend.database.database import get_db
from backend.services.traffic_service import TrafficService
from backend.schemas.traffic import PaginatedTrafficResponse, TrafficRecordResponse
from backend.api.auth import get_current_user

router = APIRouter(prefix="/api/traffic", tags=["Traffic"])

@router.get("", response_model=PaginatedTrafficResponse)
def get_traffic(
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=1000),
    source_ip: Optional[str] = None,
    destination_ip: Optional[str] = None,
    protocol: Optional[str] = None,
    prediction: Optional[str] = None,
    analysis_session_id: Optional[int] = None,
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    service = TrafficService(db, clerk_user_id)
    return service.list_traffic(
        page=page,
        page_size=page_size,
        source_ip=source_ip,
        destination_ip=destination_ip,
        protocol=protocol,
        prediction=prediction,
        analysis_session_id=analysis_session_id
    )

@router.get("/{traffic_id}", response_model=TrafficRecordResponse)
def get_traffic_by_id(
    traffic_id: int, 
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    service = TrafficService(db, clerk_user_id)
    record = service.get_traffic(traffic_id)
    if not record:
        raise HTTPException(status_code=404, detail="Traffic record not found")
    return record
