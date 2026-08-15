"""
API endpoints for Module 8: Coding Interview Engine.
"""
from typing import List
import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.api.deps import get_current_active_user, get_db
from app.models.user import User
from app.models.coding import CodingQuestion, CodingSubmission, CodeExecution, CodeReview
from app.schemas.modules import (
    CodingQuestionOut,
    CodingSubmissionCreate,
    CodingSubmissionOut,
    CodeReviewOut,
)
from app.services.coding_service import CodingService

router = APIRouter(prefix="/coding", tags=["coding"])


@router.get("/questions", response_model=List[CodingQuestionOut])
async def get_coding_questions(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    result = await db.execute(select(CodingQuestion))
    questions = result.scalars().all()
    if not questions:
        # Seed a default sample coding question if table is empty
        sample = CodingQuestion(
            title="Two Sum",
            description="Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
            domain="Algorithms",
            difficulty="Easy",
            constraints="2 <= nums.length <= 104",
            examples=[{"input": "nums = [2,7,11,15], target = 9", "output": "[0,1]"}],
            expected_time_complexity="O(n)",
            expected_space_complexity="O(n)",
            supported_languages=["Python", "Java", "JavaScript", "C++"],
        )
        db.add(sample)
        await db.commit()
        await db.refresh(sample)
        questions = [sample]
    return questions


@router.get("/questions/{question_id}", response_model=CodingQuestionOut)
async def get_coding_question(
    question_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    question = await db.get(CodingQuestion, question_id)
    if not question:
        raise HTTPException(status_code=404, detail="Coding question not found.")
    return question


@router.post("/submissions", response_model=CodingSubmissionOut, status_code=status.HTTP_201_CREATED)
async def submit_code(
    payload: CodingSubmissionCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    service = CodingService(db)
    submission = await service.submit_and_execute(current_user.id, payload)
    return submission


@router.get("/submissions", response_model=List[CodingSubmissionOut])
async def get_submissions(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    result = await db.execute(
        select(CodingSubmission).filter(CodingSubmission.user_id == current_user.id).order_by(CodingSubmission.submission_time.desc())
    )
    return result.scalars().all()


@router.get("/submissions/{submission_id}", response_model=CodingSubmissionOut)
async def get_submission(
    submission_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    submission = await db.get(CodingSubmission, submission_id)
    if not submission or submission.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Submission not found.")
    return submission


@router.get("/submissions/{submission_id}/result", response_model=CodingSubmissionOut)
async def get_submission_result(
    submission_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    submission = await db.get(CodingSubmission, submission_id)
    if not submission or submission.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Submission not found.")
    return submission


@router.post("/submissions/{submission_id}/review", response_model=CodeReviewOut)
async def request_code_review(
    submission_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    submission = await db.get(CodingSubmission, submission_id)
    if not submission or submission.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Submission not found.")
    
    service = CodingService(db)
    review = await service.generate_ai_review(submission_id)
    return review
