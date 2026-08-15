"""
Roadmap and knowledge graph service handling graph evolution and personalized learning plans.
"""
from __future__ import annotations

import json
import logging
import uuid
from typing import Any, Dict, List, Optional
import google.generativeai as genai

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.core.config import settings
from app.core.exceptions import AppException
from app.models.roadmap import (
    KnowledgeNode,
    KnowledgeEdge,
    LearningRoadmap,
    RoadmapWeek,
    RoadmapTask,
    LearningProgress,
    NodeStatus,
    TaskPriority,
)
from app.models.feedback import KnowledgeGap

logger = logging.getLogger(__name__)


class RoadmapService:
    def __init__(self, db: AsyncSession):
        self.db = db
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)

    async def get_knowledge_graph(self, user_id: uuid.UUID) -> Dict[str, Any]:
        nodes_res = await self.db.execute(select(KnowledgeNode).filter(KnowledgeNode.user_id == user_id))
        nodes = nodes_res.scalars().all()

        if not nodes:
            # Seed initial knowledge graph nodes
            default_nodes = [
                ("Java", "Programming", 60.0, NodeStatus.IN_PROGRESS, True, False),
                ("OOP", "Java", 70.0, NodeStatus.MASTERED, True, False),
                ("Collections", "Java", 50.0, NodeStatus.IN_PROGRESS, False, False),
                ("Multithreading", "Java", 40.0, NodeStatus.WEAK, False, True),
                ("Streams", "Java", 55.0, NodeStatus.IN_PROGRESS, False, False),
                ("Python", "Programming", 80.0, NodeStatus.MASTERED, True, False),
                ("FastAPI", "Python", 85.0, NodeStatus.MASTERED, True, False),
                ("SQLAlchemy", "Python", 75.0, NodeStatus.MASTERED, True, False),
                ("System Design", "Architecture", 45.0, NodeStatus.WEAK, False, True),
            ]
            created_nodes = []
            for topic, cat, mastery, status, strength, weakness in default_nodes:
                node = KnowledgeNode(
                    user_id=user_id,
                    topic_name=topic,
                    category=cat,
                    mastery_score=mastery,
                    status=status,
                    is_strength=strength,
                    is_weakness=weakness,
                )
                self.db.add(node)
                created_nodes.append(node)
            await self.db.commit()
            nodes = created_nodes

        edges_res = await self.db.execute(select(KnowledgeEdge).filter(KnowledgeEdge.user_id == user_id))
        edges = edges_res.scalars().all()

        return {
            "nodes": [
                {
                    "id": str(n.id),
                    "topic_name": n.topic_name,
                    "category": n.category,
                    "mastery_score": n.mastery_score,
                    "status": n.status.value,
                    "is_strength": n.is_strength,
                    "is_weakness": n.is_weakness,
                }
                for n in nodes
            ],
            "edges": [
                {
                    "id": str(e.id),
                    "parent_node_id": str(e.parent_node_id),
                    "child_node_id": str(e.child_node_id),
                }
                for e in edges
            ]
        }

    async def generate_roadmap(self, user_id: uuid.UUID) -> LearningRoadmap:
        # Check existing roadmap
        existing_res = await self.db.execute(select(LearningRoadmap).filter(LearningRoadmap.user_id == user_id))
        existing = existing_res.scalars().first()
        if existing:
            return existing

        gaps_res = await self.db.execute(select(KnowledgeGap).filter(KnowledgeGap.user_id == user_id))
        gaps = gaps_res.scalars().all()
        gaps_text = ", ".join([g.topic for g in gaps]) if gaps else "General Backend Engineering"

        prompt = f"""
Generate a 4-week personalized learning roadmap for a software engineer targeting senior technical interviews.
Identified Knowledge Gaps: {gaps_text}

Return a JSON object with keys:
- title (string)
- summary (string)
- weeks (list of objects with:
    - week_number (int)
    - theme (string)
    - objectives (string)
    - tasks (list of objects with:
        - day_number (int 1-7)
        - task_title (string)
        - description (string)
        - study_time_hours (float)
        - priority (string: Low, Medium, High, Critical)
        - difficulty (string: Easy, Medium, Hard)
        - resources (list of strings)
    )
)
"""
        ai_data = {}
        if settings.GEMINI_API_KEY:
            try:
                model = genai.GenerativeModel("gemini-1.5-flash")
                response = model.generate_content(
                    prompt,
                    generation_config={"response_mime_type": "application/json"}
                )
                ai_data = json.loads(response.text)
            except Exception as e:
                logger.error(f"Gemini roadmap error: {e}")

        if not ai_data:
            ai_data = {
                "title": "Personalized Technical Mastery Roadmap",
                "summary": "Targeted 4-week study plan focusing on identified knowledge gaps and system design.",
                "weeks": [
                    {
                        "week_number": 1,
                        "theme": "Advanced Concurrency & Multithreading",
                        "objectives": "Master thread synchronization, async pools, and race condition prevention.",
                        "tasks": [
                            {
                                "day_number": 1,
                                "task_title": "Deep Dive into Python Asyncio",
                                "description": "Study event loops, futures, and task cancellation.",
                                "study_time_hours": 2.5,
                                "priority": "High",
                                "difficulty": "Medium",
                                "resources": ["https://docs.python.org/3/library/asyncio.html"]
                            },
                            {
                                "day_number": 2,
                                "task_title": "Java Concurrency Framework",
                                "description": "Understand ExecutorService, CompletableFuture, and locks.",
                                "study_time_hours": 3.0,
                                "priority": "High",
                                "difficulty": "Hard",
                                "resources": ["Java Concurrency in Practice"]
                            }
                        ]
                    }
                ]
            }

        roadmap = LearningRoadmap(
            user_id=user_id,
            title=ai_data.get("title", "Personalized Roadmap"),
            summary=ai_data.get("summary", "Custom study plan."),
            total_weeks=len(ai_data.get("weeks", [])),
            completion_percentage=0.0,
        )
        self.db.add(roadmap)
        await self.db.commit()
        await self.db.refresh(roadmap)

        total_tasks_count = 0
        for w_data in ai_data.get("weeks", []):
            week = RoadmapWeek(
                roadmap_id=roadmap.id,
                week_number=int(w_data.get("week_number", 1)),
                theme=w_data.get("theme", "Theme"),
                objectives=w_data.get("objectives", ""),
            )
            self.db.add(week)
            await self.db.commit()
            await self.db.refresh(week)

            for t_data in w_data.get("tasks", []):
                total_tasks_count += 1
                task = RoadmapTask(
                    week_id=week.id,
                    day_number=int(t_data.get("day_number", 1)),
                    task_title=t_data.get("task_title", "Task"),
                    description=t_data.get("description", ""),
                    study_time_hours=float(t_data.get("study_time_hours", 2.0)),
                    priority=TaskPriority(t_data.get("priority", "Medium")),
                    difficulty=t_data.get("difficulty", "Medium"),
                    resources=t_data.get("resources", []),
                    is_completed=False,
                )
                self.db.add(task)

        await self.db.commit()

        # Init learning progress
        progress = LearningProgress(
            user_id=user_id,
            total_tasks=total_tasks_count,
            completed_tasks=0,
            streak_days=1,
        )
        self.db.add(progress)
        await self.db.commit()

        return roadmap

    async def update_task_completion(self, task_id: uuid.UUID, user_id: uuid.UUID, is_completed: bool) -> RoadmapTask:
        task = await self.db.get(RoadmapTask, task_id)
        if not task:
            raise AppException(status_code=404, detail="Task not found.")

        task.is_completed = is_completed
        await self.db.commit()
        await self.db.refresh(task)

        # Update progress summary
        progress_res = await self.db.execute(select(LearningProgress).filter(LearningProgress.user_id == user_id))
        progress = progress_res.scalars().first()
        if progress:
            # Recalculate completed tasks across roadmap
            roadmap_res = await self.db.execute(select(LearningRoadmap).filter(LearningRoadmap.user_id == user_id))
            roadmap = roadmap_res.scalars().first()
            if roadmap:
                all_tasks_res = await self.db.execute(
                    select(RoadmapTask).join(RoadmapWeek, RoadmapTask.week_id == RoadmapWeek.id).filter(RoadmapWeek.roadmap_id == roadmap.id)
                )
                all_tasks = all_tasks_res.scalars().all()
                completed = sum(1 for t in all_tasks if t.is_completed)
                progress.completed_tasks = completed
                progress.total_tasks = len(all_tasks)
                roadmap.completion_percentage = (completed / len(all_tasks) * 100.0) if all_tasks else 0.0
                await self.db.commit()

        return task

    async def regenerate_roadmap(self, user_id: uuid.UUID) -> LearningRoadmap:
        # Delete existing roadmap
        existing_res = await self.db.execute(select(LearningRoadmap).filter(LearningRoadmap.user_id == user_id))
        existing = existing_res.scalars().first()
        if existing:
            await self.db.delete(existing)
            await self.db.commit()

        return await self.generate_roadmap(user_id)
