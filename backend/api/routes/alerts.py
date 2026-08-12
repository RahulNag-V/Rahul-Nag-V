from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from backend.database.database import get_db
from backend.services.alert_service import AlertService
from backend.schemas.alert import PaginatedAlertResponse, SecurityAlertResponse, AlertStatusUpdate
from backend.api.auth import get_current_user

router = APIRouter(prefix="/api/alerts", tags=["Alerts"])

@router.get("", response_model=PaginatedAlertResponse)
def get_alerts(
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=1000),
    severity: Optional[str] = None,
    status: Optional[str] = None,
    alert_type: Optional[str] = None,
    analysis_session_id: Optional[int] = None,
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    service = AlertService(db, clerk_user_id)
    return service.list_alerts(
        page=page,
        page_size=page_size,
        severity=severity,
        status=status,
        alert_type=alert_type,
        analysis_session_id=analysis_session_id
    )

@router.get("/{alert_id}", response_model=SecurityAlertResponse)
def get_alert_by_id(
    alert_id: int, 
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    service = AlertService(db, clerk_user_id)
    alert = service.get_alert(alert_id)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    return alert

@router.patch("/{alert_id}/status", response_model=SecurityAlertResponse)
def update_alert_status(
    alert_id: int, 
    update_data: AlertStatusUpdate, 
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    if update_data.status not in ["OPEN", "REVIEWED", "RESOLVED"]:
        raise HTTPException(status_code=422, detail="Invalid status value")
        
    service = AlertService(db, clerk_user_id)
    alert = service.update_status(alert_id, update_data.status)
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    return alert
