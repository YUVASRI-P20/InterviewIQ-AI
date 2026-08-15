import { apiClient } from './apiClient';
import { InterviewSession, InterviewAnswer } from '@/types/interview';
import { AIFeedbackReport } from '@/types/feedback';
import { MOCK_RECENT_INTERVIEWS, MOCK_AI_FEEDBACK } from '@/constants/mockData';

export const interviewService = {
  async getInterviews(): Promise<InterviewSession[]> {
    try {
      const response = await apiClient.get('/interviews');
      return response.data;
    } catch {
      return MOCK_RECENT_INTERVIEWS;
    }
  },

  async getInterviewById(id: string): Promise<InterviewSession | null> {
    try {
      const response = await apiClient.get(`/interviews/${id}`);
      return response.data;
    } catch {
      return MOCK_RECENT_INTERVIEWS.find((i) => i.id === id) || MOCK_RECENT_INTERVIEWS[0];
    }
  },

  async createSession(config: {
    company: string;
    difficulty: string;
    domain: string;
    instructions?: string;
  }): Promise<InterviewSession> {
    try {
      const response = await apiClient.post('/interviews/start', config);
      return response.data;
    } catch {
      const newSession: InterviewSession = {
        id: `int_${Date.now().toString().slice(-4)}`,
        title: `${config.domain} AI Mock Interview`,
        companyName: config.company || 'OpenAI',
        companyLogo: '🤖',
        domain: config.domain || 'Fullstack',
        difficulty: (config.difficulty as any) || 'Senior',
        createdAt: new Date().toISOString(),
        durationMinutes: 45,
        status: 'In Progress',
        questions: MOCK_RECENT_INTERVIEWS[0].questions,
        answers: {},
      };
      return newSession;
    }
  },

  async submitAnswer(interviewId: string, answer: InterviewAnswer): Promise<InterviewAnswer> {
    try {
      const response = await apiClient.post(`/interviews/${interviewId}/answers`, answer);
      return response.data;
    } catch {
      return {
        ...answer,
        score: 90,
        aiCritique: 'Excellent answer addressing edge cases and thread execution safety.',
      };
    }
  },

  async getFeedback(interviewId: string): Promise<AIFeedbackReport> {
    try {
      const response = await apiClient.get(`/interviews/${interviewId}/feedback`);
      return response.data;
    } catch {
      return MOCK_AI_FEEDBACK;
    }
  },
};
