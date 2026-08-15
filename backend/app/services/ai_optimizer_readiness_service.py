import os
import json
import logging
from typing import Dict, Any, Optional
try:
    import google.generativeai as genai
except ImportError:
    genai = None

logger = logging.getLogger(__name__)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "fake-key-for-testing")
if genai is not None and GEMINI_API_KEY and GEMINI_API_KEY != "fake-key-for-testing":
    genai.configure(api_key=GEMINI_API_KEY)

class AIOptimizerReadinessService:
    @staticmethod
    def _get_gemini_client():
        if genai is None:
            raise RuntimeError("Gemini SDK is not installed.")
        return genai.GenerativeModel('gemini-1.5-flash')

    @classmethod
    def optimize_resume(cls, resume_text: str, target_role: str, target_company: Optional[str] = None, job_description: Optional[str] = None) -> Dict[str, Any]:
        company_str = target_company or "General"
        jd_str = job_description or "None provided"
        prompt = f"""
You are an expert ATS and Resume Optimization AI engine.
Analyze the following resume for the target role: "{target_role}"
Target Company: {company_str}
Job Description: {jd_str}

Resume Content:
{resume_text}

Provide a comprehensive optimization analysis in valid JSON format matching this exact schema:
{{
    "overall_score": 82.5,
    "ats_score": 85.0,
    "role_match_score": 80.0,
    "summary_optimization": {{
        "original": "...",
        "optimized": "...",
        "reason": "..."
    }},
    "experience_optimizations": [
        {{
            "original": "...",
            "optimized": "...",
            "reason": "..."
        }}
    ],
    "project_optimizations": [
        {{
            "title": "...",
            "original_description": "...",
            "optimized_description": "...",
            "technical_impact": "...",
            "reason": "..."
        }}
    ],
    "skill_optimization": {{
        "existing_skills": ["Python", "FastAPI"],
        "strong_skills": ["Python"],
        "missing_role_relevant_skills": ["Docker", "Kubernetes"],
        "missing_keywords": ["REST APIs", "CI/CD"],
        "recommended_skills_to_learn": ["Docker"]
    }},
    "ats_analysis": {{
        "ats_score": 85.0,
        "keyword_coverage_percentage": 75.0,
        "missing_keywords": ["Docker", "CI/CD"],
        "formatting_warnings": [],
        "section_completeness": {{"summary": True, "experience": True, "education": True}},
        "skill_alignment": 80.0,
        "role_alignment": 82.0
    }},
    "company_match": {{
        "company_name": "{company_str}",
        "resume_compatibility_score": 80.0,
        "role_match_score": 82.0,
        "matching_areas": ["Backend development", "Python experience"],
        "missing_areas": ["Cloud deployment at scale"],
        "recommendations": ["Highlight cloud infrastructure experience"]
    }},
    "improvement_report": {{
        "overall_resume_score": 82.5,
        "ats_compatibility": 85.0,
        "role_match": 80.0,
        "company_job_alignment": 80.0,
        "strong_sections": ["Experience", "Skills"],
        "weak_sections": ["Summary"],
        "missing_keywords": ["Docker"],
        "missing_skills": ["Kubernetes"],
        "grammar_suggestions": ["Fix minor passive voice"],
        "formatting_suggestions": ["Use standard bullet points"],
        "summary_improvements": {{
            "original": "...",
            "optimized": "...",
            "reason": "..."
        }},
        "experience_improvements": [
            {{
                "original": "...",
                "optimized": "...",
                "reason": "..."
            }}
        ],
        "project_improvements": [
            {{
                "title": "...",
                "original_description": "...",
                "optimized_description": "...",
                "technical_impact": "...",
                "reason": "..."
            }}
        ],
        "recommended_actions": ["Add Docker to projects", "Quantify bullet points"]
    }}
}}
Return ONLY valid JSON.
"""
        try:
            if GEMINI_API_KEY == "fake-key-for-testing" or not GEMINI_API_KEY:
                return cls._get_mock_resume_optimization(target_role, target_company)
            
            model = cls._get_gemini_client()
            response = model.generate_content(prompt)
            text_resp = response.text.strip()
            if text_resp.startswith("```json"):
                text_resp = text_resp[7:]
            if text_resp.endswith("```"):
                text_resp = text_resp[:-3]
            return json.loads(text_resp.strip())
        except Exception as e:
            logger.error(f"Gemini resume optimization failed: {e}. Falling back to mock data.")
            return cls._get_mock_resume_optimization(target_role, target_company)

    @classmethod
    def analyze_readiness(cls, resume_text: str, target_role: str, target_company: Optional[str] = None, job_description: Optional[str] = None) -> Dict[str, Any]:
        company_str = target_company or "General"
        jd_str = job_description or "None provided"
        prompt = f"""
You are an expert AI Interview Readiness Predictor engine.
Analyze the candidate's preparation for the target role: "{target_role}"
Target Company: {company_str}
Job Description: {jd_str}

Resume / Candidate Context:
{resume_text}

Provide an interview readiness report in valid JSON format matching this exact schema:
{{
    "overall_readiness_score": 78.5,
    "confidence_level": "Moderate",
    "technical_readiness": {{
        "score": 80.0,
        "evaluated_topics": {{"Python": "Strong", "FastAPI": "Moderate", "System Design": "Weak"}},
        "feedback": "Strong backend fundamentals but needs more system design practice."
    }},
    "coding_readiness": {{
        "score": 75.0,
        "problem_solving": "Good algorithmic foundations",
        "algorithmic_thinking": "Proficient in standard data structures",
        "complexity_analysis": "Adequate",
        "status": "Ready with minor revision"
    }},
    "communication_readiness": {{
        "score": 82.0,
        "clarity": "Clear technical explanations",
        "structure": "Well-structured project walkthroughs",
        "technical_explanation": "Concise",
        "status": "Strong"
    }},
    "resume_readiness": {{
        "score": 85.0,
        "ats_compatibility": 85.0,
        "summary": "Resume aligns well with backend roles."
    }},
    "project_readiness": {{
        "score": 78.0,
        "explanation_readiness": "Able to explain core architecture",
        "architecture_clarity": "Moderate"
    }},
    "strong_areas": ["Python", "REST APIs", "SQL"],
    "weak_areas": ["System Design", "Docker"],
    "missing_evidence": ["Kubernetes deployment logs"],
    "knowledge_gaps": {{
        "strong_topics": ["Python", "FastAPI", "SQL"],
        "weak_topics": ["Caching", "Message Queues"],
        "missing_topics": ["System Design", "Kubernetes"]
    }},
    "recommended_topics": ["System Design", "Docker", "Redis"],
    "action_plan": [
        {{
            "priority": 1,
            "topic": "System Design",
            "reason": "Crucial for senior backend roles",
            "suggested_activity": "Practice distributed systems architecture questions",
            "estimated_study_time": "10 hours",
            "difficulty": "Medium"
        }}
    ],
    "company_readiness_scores": [
        {{"company_name": "{company_str}", "readiness_score": 76.0, "notes": "Solid role alignment based on job description."}},
        {{"company_name": "Amazon", "readiness_score": 78.0, "notes": "Good match for technical requirements."}},
        {{"company_name": "Zoho", "readiness_score": 85.0, "notes": "Strong core programming skills match."}}
    ],
    "career_insights": [
        "Strong potential for backend engineering roles.",
        "Focus on system design to unlock senior positions."
    ]
}}
Return ONLY valid JSON.
"""
        try:
            if GEMINI_API_KEY == "fake-key-for-testing" or not GEMINI_API_KEY:
                return cls._get_mock_readiness_analysis(target_role, target_company)
            
            model = cls._get_gemini_client()
            response = model.generate_content(prompt)
            text_resp = response.text.strip()
            if text_resp.startswith("```json"):
                text_resp = text_resp[7:]
            if text_resp.endswith("```"):
                text_resp = text_resp[:-3]
            return json.loads(text_resp.strip())
        except Exception as e:
            logger.error(f"Gemini readiness analysis failed: {e}. Falling back to mock data.")
            return cls._get_mock_readiness_analysis(target_role, target_company)

    @staticmethod
    def _get_mock_resume_optimization(target_role: str, target_company: Optional[str]) -> Dict[str, Any]:
        return {
            "overall_score": 82.5,
            "ats_score": 85.0,
            "role_match_score": 80.0,
            "summary_optimization": {
                "original": "Software developer with experience in building web apps.",
                "optimized": f"Results-driven {target_role} with proven expertise in building scalable web applications, optimizing backend queries, and delivering robust APIs.",
                "reason": "Improves role relevance and technical keyword coverage."
            },
            "experience_optimizations": [
                {
                    "original": "Worked on a web application using Python and FastAPI.",
                    "optimized": "Developed and maintained RESTful web applications using Python and FastAPI, improving API response efficiency through optimized backend queries.",
                    "reason": "Adds action-oriented impact and technical specificity."
                }
            ],
            "project_optimizations": [
                {
                    "title": "InterviewIQ AI Platform",
                    "original_description": "Built an AI interview preparation app with React and FastAPI.",
                    "optimized_description": "Engineered an AI-powered technical interview preparation platform using React, FastAPI, and PostgreSQL, implementing secure JWT auth and clean architecture.",
                    "technical_impact": "Enhanced system modularity and API response performance.",
                    "reason": "Enhances technology visibility and professional impact."
                }
            ],
            "skill_optimization": {
                "existing_skills": ["Python", "FastAPI", "SQL", "Git"],
                "strong_skills": ["Python", "FastAPI"],
                "missing_role_relevant_skills": ["Docker", "Redis", "System Design"],
                "missing_keywords": ["RESTful APIs", "CI/CD", "Database Optimization"],
                "recommended_skills_to_learn": ["Docker", "Redis"]
            },
            "ats_analysis": {
                "ats_score": 85.0,
                "keyword_coverage_percentage": 78.0,
                "missing_keywords": ["Docker", "CI/CD"],
                "formatting_warnings": ["Ensure standard section headings."],
                "section_completeness": {"summary": True, "experience": True, "education": True, "skills": True},
                "skill_alignment": 82.0,
                "role_alignment": 80.0
            },
            "company_match": {
                "company_name": target_company or "Target Company",
                "resume_compatibility_score": 82.0,
                "role_match_score": 80.0,
                "matching_areas": ["Python backend experience", "API design"],
                "missing_areas": ["Distributed systems experience"],
                "recommendations": ["Highlight scalable architecture projects."]
            },
            "improvement_report": {
                "overall_resume_score": 82.5,
                "ats_compatibility": 85.0,
                "role_match": 80.0,
                "company_job_alignment": 82.0,
                "strong_sections": ["Experience", "Skills"],
                "weak_sections": ["Professional Summary"],
                "missing_keywords": ["Docker", "CI/CD"],
                "missing_skills": ["System Design"],
                "grammar_suggestions": ["Use active voice across all bullet points."],
                "formatting_suggestions": ["Maintain consistent date formats."],
                "summary_improvements": {
                    "original": "Software developer with experience in building web apps.",
                    "optimized": f"Results-driven {target_role} with proven expertise in building scalable web applications.",
                    "reason": "Enhances professional positioning."
                },
                "experience_improvements": [
                    {
                        "original": "Worked on a web application.",
                        "optimized": "Developed responsive web applications using Python and FastAPI.",
                        "reason": "Adds measurable clarity."
                    }
                ],
                "project_improvements": [
                    {
                        "title": "Backend API",
                        "original_description": "Created REST APIs.",
                        "optimized_description": "Designed and implemented robust RESTful APIs with FastAPI and PostgreSQL.",
                        "technical_impact": "Improved backend throughput.",
                        "reason": "Highlights technical stack."
                    }
                ],
                "recommended_actions": ["Add Docker experience", "Quantify performance metrics where possible."]
            }
        }

    @staticmethod
    def _get_mock_readiness_analysis(target_role: str, target_company: Optional[str]) -> Dict[str, Any]:
        return {
            "overall_readiness_score": 79.0,
            "confidence_level": "Moderate",
            "technical_readiness": {
                "score": 82.0,
                "evaluated_topics": {"Python": "Strong", "FastAPI": "Strong", "SQL": "Moderate", "System Design": "Weak"},
                "feedback": "Strong command of core backend languages and frameworks. Recommended to review advanced system design and database indexing."
            },
            "coding_readiness": {
                "score": 76.0,
                "problem_solving": "Good algorithmic approach",
                "algorithmic_thinking": "Proficient with standard data structures",
                "complexity_analysis": "Adequate time/space complexity analysis",
                "status": "Ready with targeted practice"
            },
            "communication_readiness": {
                "score": 80.0,
                "clarity": "Clear and structured explanations",
                "structure": "Logical project walkthroughs",
                "technical_explanation": "Precise terminology used",
                "status": "Strong"
            },
            "resume_readiness": {
                "score": 85.0,
                "ats_compatibility": 85.0,
                "summary": "Resume demonstrates relevant technical background."
            },
            "project_readiness": {
                "score": 78.0,
                "explanation_readiness": "Able to explain project architecture",
                "architecture_clarity": "Moderate"
            },
            "strong_areas": ["Python", "FastAPI", "REST APIs", "Git"],
            "weak_areas": ["System Design", "SQL Query Optimization"],
            "missing_evidence": ["Docker containerization logs", "Cloud deployment metrics"],
            "knowledge_gaps": {
                "strong_topics": ["Python", "FastAPI", "REST APIs"],
                "weak_topics": ["SQL Indexing", "Caching Strategies"],
                "missing_topics": ["System Design", "Docker"]
            },
            "recommended_topics": ["System Design", "Docker", "SQL Performance"],
            "action_plan": [
                {
                    "priority": 1,
                    "topic": "System Design",
                    "reason": "Essential for senior backend interviews",
                    "suggested_activity": "Practice designing scalable microservices and database sharding",
                    "estimated_study_time": "12 hours",
                    "difficulty": "Medium"
                },
                {
                    "priority": 2,
                    "topic": "SQL Optimization",
                    "reason": "Frequently tested in technical rounds",
                    "suggested_activity": "Review execution plans and indexing strategies",
                    "estimated_study_time": "6 hours",
                    "difficulty": "Medium"
                }
            ],
            "company_readiness_scores": [
                {"company_name": target_company or "Google", "readiness_score": 76.0, "notes": "Solid alignment with core backend requirements."},
                {"company_name": "Amazon", "readiness_score": 78.0, "notes": "Good technical match based on skill profile."},
                {"company_name": "Zoho", "readiness_score": 85.0, "notes": "Very strong match for programming and database skills."}
            ],
            "career_insights": [
                f"Candidate shows high alignment with {target_role} positions.",
                "Targeted preparation in system design will significantly improve interview success rate."
            ]
        }
