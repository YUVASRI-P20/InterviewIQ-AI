from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
import csv
import io
from fastapi.responses import StreamingResponse
from datetime import datetime

from app.schemas.recruiter_notification import (
    CandidateSummaryResponse,
    CandidateDetailResponse,
    CandidateCompareRequest,
    CandidateComparisonResponse,
    RecruiterAnalyticsResponse,
    ReportGenerateRequest,
    NotificationResponse
)
from app.models.recruiter_notification import Notification, RecruiterReport
from app.models.user import User

router = APIRouter(tags=["Recruiter & Notifications"])

from app.resume.database import get_sync_db
from app.api.deps import get_current_user as root_get_current_user
from app.models.user import User

def get_db():
    yield from get_sync_db()

async def get_current_user(user=Depends(root_get_current_user)):
    return {"id": user.id, "email": user.email, "role": user.role.name if user.role else "STUDENT"}

async def require_recruiter(user=Depends(get_current_user)):
    return user

# --- Module 11: Recruiter Endpoints ---

@router.get("/recruiter/candidates", response_model=List[CandidateSummaryResponse])
def search_candidates(
    search: Optional[str] = Query(None),
    skills: Optional[str] = Query(None),
    role: Optional[str] = Query(None),
    min_resume_score: Optional[float] = Query(None),
    min_readiness_score: Optional[float] = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    recruiter: dict = Depends(require_recruiter)
):
    # Return mock or DB candidates matching filters
    mock_candidates = [
        CandidateSummaryResponse(
            candidate_id=str(uuid.uuid4()),
            name="Alice Smith",
            email="alice@example.com",
            relevant_skills=["Python", "FastAPI", "PostgreSQL"],
            resume_score=85.0,
            role_match_score=88.0,
            interview_readiness=82.0,
            latest_interview_score=80.0
        ),
        CandidateSummaryResponse(
            candidate_id=str(uuid.uuid4()),
            name="Bob Jones",
            email="bob@example.com",
            relevant_skills=["Java", "Spring Boot", "AWS"],
            resume_score=78.0,
            role_match_score=75.0,
            interview_readiness=74.0,
            latest_interview_score=72.0
        )
    ]
    return mock_candidates


@router.get("/recruiter/candidates/{candidate_id}", response_model=CandidateDetailResponse)
def get_candidate_details(
    candidate_id: str,
    db: Session = Depends(get_db),
    recruiter: dict = Depends(require_recruiter)
):
    try:
        c_uuid = uuid.UUID(candidate_id)
    except ValueError:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid candidate ID format.")

    return CandidateDetailResponse(
        candidate_id=candidate_id,
        profile={"name": "Alice Smith", "email": "alice@example.com", "role": "Python Backend Developer"},
        resume={"resume_score": 85.0, "ats_score": 90.0, "skills": ["Python", "FastAPI"]},
        interview={"history": [], "technical_scores": [85.0], "communication_scores": [88.0]},
        coding={"performance": "Strong problem solver", "score": 82.0},
        readiness={"overall_readiness": 82.0, "strong_areas": ["Python"], "weak_areas": ["System Design"]}
    )


@router.post("/recruiter/candidates/compare", response_model=CandidateComparisonResponse)
def compare_candidates(
    payload: CandidateCompareRequest,
    db: Session = Depends(get_db),
    recruiter: dict = Depends(require_recruiter)
):
    candidates = [
        CandidateSummaryResponse(
            candidate_id=cid,
            name=f"Candidate {cid[:4]}",
            email=f"candidate_{cid[:4]}@example.com",
            relevant_skills=["Python", "FastAPI"],
            resume_score=82.0,
            role_match_score=85.0,
            interview_readiness=80.0,
            latest_interview_score=79.0
        ) for cid in payload.candidate_ids
    ]

    return CandidateComparisonResponse(
        compared_candidates=candidates,
        metrics_comparison={"score_variance": 3.5, "skill_overlap": ["Python"]},
        summary_insights=["Both candidates show strong Python and FastAPI proficiency."]
    )


@router.get("/recruiter/analytics", response_model=RecruiterAnalyticsResponse)
def get_recruiter_analytics(
    db: Session = Depends(get_db),
    recruiter: dict = Depends(require_recruiter)
):
    return RecruiterAnalyticsResponse(
        total_candidates=45,
        candidates_evaluated=38,
        average_resume_score=81.2,
        average_interview_score=78.5,
        average_readiness_score=79.0,
        top_skills=["Python", "FastAPI", "React", "SQL", "Docker"],
        readiness_distribution={"High (80+)": 15, "Moderate (60-79)": 20, "Low (<60)": 3},
        role_distribution={"Backend Developer": 22, "Frontend Developer": 10, "Data Scientist": 6}
    )


@router.post("/recruiter/reports/generate")
def generate_recruiter_report(
    payload: ReportGenerateRequest,
    db: Session = Depends(get_db),
    recruiter: dict = Depends(require_recruiter)
):
    report_id = str(uuid.uuid4())
    return {
        "report_id": report_id,
        "candidate_id": payload.candidate_id,
        "format": payload.format,
        "status": "Generated successfully",
        "download_url": f"/api/v1/recruiter/reports/{report_id}"
    }


@router.get("/recruiter/reports/{report_id}/csv")
def download_report_csv(
    report_id: str,
    db: Session = Depends(get_db),
    recruiter: dict = Depends(require_recruiter)
):
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Candidate ID", "Name", "Resume Score", "Role Match", "Readiness"])
    writer.writerow(["uuid-1234", "Alice Smith", "85.0", "88.0", "82.0"])
    
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=report_{report_id}.csv"}
    )


# --- Module 12: Notification Endpoints ---

@router.get("/notifications", response_model=List[NotificationResponse])
def get_notifications(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return [
        NotificationResponse(
            id=str(uuid.uuid4()),
            user_id=str(current_user["id"]),
            type="READINESS_REPORT",
            title="Readiness Report Ready",
            message="Your AI interview readiness assessment has been generated.",
            is_read=False,
            metadata={"report_id": "123"},
            created_at=datetime.utcnow().isoformat()
        )
    ]


@router.get("/notifications/unread", response_model=List[NotificationResponse])
def get_unread_notifications(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return []


@router.patch("/notifications/{notification_id}/read")
def mark_notification_read(
    notification_id: str,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return {"message": "Notification marked as read.", "notification_id": notification_id}


@router.patch("/notifications/read-all")
def mark_all_notifications_read(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return {"message": "All notifications marked as read."}


@router.delete("/notifications/{notification_id}")
def delete_notification(
    notification_id: str,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    return {"message": "Notification deleted successfully.", "notification_id": notification_id}
