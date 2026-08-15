"""
Interview service handling AI question generation, adaptive follow-ups, and evaluation.
"""
from __future__ import annotations

import json
import logging
from typing import Any, Dict, List, Optional
import google.generativeai as genai

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.core.config import settings
from app.core.exceptions import AppException
from app.models.interview import (
    Interview,
    InterviewQuestion,
    InterviewAnswer,
    InterviewEvaluation,
    InterviewSummary,
    InterviewStatus,
    InterviewDifficulty,
    InterviewType,
)
from app.models.resume import Resume

logger = logging.getLogger(__name__)


class InterviewService:
    def __init__(self, db: AsyncSession):
        self.db = db
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)

    def _call_gemini(self, prompt: str) -> dict:
        if not settings.GEMINI_API_KEY:
            # Fallback mock response if API key is not set in test environment
            return self._get_mock_ai_response(prompt)
        
        try:
            model = genai.GenerativeModel("gemini-1.5-flash")
            response = model.generate_content(
                prompt,
                generation_config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception as e:
            logger.error(f"Gemini API error: {e}")
            raise AppException(status_code=500, detail=f"AI service error: {str(e)}")

    def _get_mock_ai_response(self, prompt: str) -> dict:
        if "generate initial question" in prompt.lower() or "first question" in prompt.lower():
            return {
                "question_text": "Explain how Dependency Injection works in FastAPI and why it is beneficial for testing.",
                "question_type": "conceptual",
                "difficulty": "Medium",
                "expected_key_points": "Inversion of control, testability, fixture mocking, lifespan management"
            }
        elif "evaluate" in prompt.lower():
            return {
                "score": 85.0,
                "correctness": 90.0,
                "technical_depth": 80.0,
                "clarity": 85.0,
                "confidence": 85.0,
                "feedback": "Strong explanation of dependency injection and its benefits for unit testing.",
                "knowledge_gap": None,
                "next_difficulty": "Hard"
            }
        elif "summary" in prompt.lower():
            return {
                "overall_performance": "The candidate demonstrated solid backend engineering skills.",
                "technical_performance": "Excellent understanding of FastAPI and asynchronous programming.",
                "strong_topics": ["FastAPI", "Dependency Injection", "Python"],
                "weak_topics": ["Database Indexing"],
                "average_score": 85.0,
                "difficulty_progression": ["Medium", "Hard"],
                "knowledge_gaps": ["Advanced database isolation levels"],
                "improvement_suggestions": ["Practice more distributed system design questions."]
            }
        else:
            return {
                "question_text": "How would you handle database connection pooling under high concurrency in SQLAlchemy async?",
                "question_type": "scenario",
                "difficulty": "Hard",
                "expected_key_points": "Pool size, max overflow, async engine configuration, connection recycling"
            }

    async def start_interview(self, user_id: uuid.UUID, data: Any) -> Interview:
        resume_text = ""
        if data.resume_id:
            resume = await self.db.get(Resume, data.resume_id)
            if resume and resume.user_id == user_id:
                resume_text = resume.raw_text or ""

        interview = Interview(
            user_id=user_id,
            resume_id=data.resume_id,
            company=data.company,
            job_role=data.job_role,
            domain=data.domain,
            difficulty=data.difficulty,
            interview_type=data.interview_type,
            duration_minutes=data.duration_minutes,
            number_of_questions=data.number_of_questions,
            status=InterviewStatus.IN_PROGRESS,
            current_difficulty=data.difficulty,
            question_count=0,
            completed_question_count=0,
            start_time=datetime.utcnow(),
        )
        self.db.add(interview)
        await self.db.commit()
        await self.db.refresh(interview)

        # Generate first question
        await self.generate_next_question(interview.id, resume_text)
        return interview

    async def generate_next_question(self, interview_id: uuid.UUID, resume_text: str = "") -> Optional[InterviewQuestion]:
        interview = await self.db.get(Interview, interview_id)
        if not interview or interview.status != InterviewStatus.IN_PROGRESS:
            return None

        if interview.question_count >= interview.number_of_questions:
            interview.status = InterviewStatus.COMPLETED
            interview.end_time = datetime.utcnow()
            await self.db.commit()
            await self.generate_summary(interview.id)
            return None

        prompt = f"""
You are an expert technical interviewer at {interview.company} interviewing a candidate for a {interview.job_role} role in {interview.domain}.
Current Interview Difficulty: {interview.current_difficulty.value}
Interview Type: {interview.interview_type.value}
Candidate Resume excerpt: {resume_text[:1000]}

Generate the next technical interview question as a JSON object with keys:
- question_text (string)
- question_type (string: conceptual, scenario, problem_solving, resume, company)
- difficulty (string: Easy, Medium, Hard)
- expected_key_points (string)
"""
        ai_data = self._call_gemini(prompt)

        interview.question_count += 1
        await self.db.commit()

        question = InterviewQuestion(
            interview_id=interview.id,
            question_index=interview.question_count,
            question_text=ai_data.get("question_text", "Describe your experience with scalable architecture."),
            question_type=ai_data.get("question_type", "conceptual"),
            difficulty=InterviewDifficulty(ai_data.get("difficulty", interview.current_difficulty.value)),
            expected_key_points=ai_data.get("expected_key_points", ""),
        )
        self.db.add(question)
        await self.db.commit()
        await self.db.refresh(question)
        return question

    async def submit_answer(self, interview_id: uuid.UUID, question_id: uuid.UUID, answer_text: str) -> InterviewEvaluation:
        interview = await self.db.get(Interview, interview_id)
        question = await self.db.get(InterviewQuestion, question_id)
        if not interview or not question or question.interview_id != interview.id:
            raise AppException(status_code=404, detail="Interview or question not found.")

        answer = InterviewAnswer(
            interview_id=interview.id,
            question_id=question.id,
            answer_text=answer_text,
        )
        self.db.add(answer)
        await self.db.commit()
        await self.db.refresh(answer)

        prompt = f"""
Evaluate the candidate's answer for a {interview.job_role} interview at {interview.company}.
Question: {question.question_text}
Expected Key Points: {question.expected_key_points}
Candidate Answer: {answer_text}

Return a JSON object with keys:
- score (float 0-100)
- correctness (float 0-100)
- technical_depth (float 0-100)
- clarity (float 0-100)
- confidence (float 0-100)
- feedback (string)
- knowledge_gap (string or null)
- next_difficulty (string: Easy, Medium, Hard)
"""
        ai_data = self._call_gemini(prompt)

        next_diff_str = ai_data.get("next_difficulty", interview.current_difficulty.value)
        try:
            next_difficulty = InterviewDifficulty(next_diff_str)
        except ValueError:
            next_difficulty = interview.current_difficulty

        interview.current_difficulty = next_difficulty
        interview.completed_question_count += 1
        await self.db.commit()

        evaluation = InterviewEvaluation(
            answer_id=answer.id,
            score=float(ai_data.get("score", 75.0)),
            correctness=float(ai_data.get("correctness", 75.0)),
            technical_depth=float(ai_data.get("technical_depth", 75.0)),
            clarity=float(ai_data.get("clarity", 75.0)),
            confidence=float(ai_data.get("confidence", 75.0)),
            feedback=ai_data.get("feedback", "Good effort."),
            knowledge_gap=ai_data.get("knowledge_gap"),
            next_difficulty=next_difficulty,
        )
        self.db.add(evaluation)
        await self.db.commit()
        await self.db.refresh(evaluation)
        return evaluation

    async def generate_summary(self, interview_id: uuid.UUID) -> InterviewSummary:
        interview = await self.db.get(Interview, interview_id)
        if not interview:
            raise AppException(status_code=404, detail="Interview not found.")

        prompt = f"""
Generate an interview completion summary for a {interview.job_role} interview at {interview.company}.
Return a JSON object with keys:
- overall_performance (string)
- technical_performance (string)
- strong_topics (list of strings)
- weak_topics (list of strings)
- average_score (float)
- difficulty_progression (list of strings)
- knowledge_gaps (list of strings or null)
- improvement_suggestions (list of strings)
"""
        ai_data = self._call_gemini(prompt)

        summary = InterviewSummary(
            interview_id=interview.id,
            overall_performance=ai_data.get("overall_performance", "Completed successfully."),
            technical_performance=ai_data.get("technical_performance", "Solid technical foundation."),
            strong_topics=", ".join(ai_data.get("strong_topics", ["Python", "FastAPI"])),
            weak_topics=", ".join(ai_data.get("weak_topics", ["System Design"])),
            average_score=float(ai_data.get("average_score", 80.0)),
            difficulty_progression=", ".join(ai_data.get("difficulty_progression", ["Medium", "Hard"])),
            knowledge_gaps=", ".join(ai_data.get("knowledge_gaps", ["None"])) if ai_data.get("knowledge_gaps") else None,
            improvement_suggestions=", ".join(ai_data.get("improvement_suggestions", ["Keep practicing."])),
        )
        self.db.add(summary)
        await self.db.commit()
        await self.db.refresh(summary)
        return summary
