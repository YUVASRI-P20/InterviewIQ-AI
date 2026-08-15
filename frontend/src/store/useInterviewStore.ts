import { create } from 'zustand';
import { InterviewSession, InterviewAnswer } from '@/types/interview';
import { MOCK_RECENT_INTERVIEWS } from '@/constants/mockData';

interface InterviewStore {
  activeSession: InterviewSession | null;
  currentQuestionIndex: number;
  answers: Record<string, InterviewAnswer>;
  timerSeconds: number;
  isMicActive: boolean;
  
  setActiveSession: (session: InterviewSession) => void;
  setQuestionIndex: (index: number) => void;
  saveAnswer: (questionId: string, answer: Partial<InterviewAnswer>) => void;
  setMicActive: (active: boolean) => void;
  resetTimer: () => void;
  tickTimer: () => void;
}

export const useInterviewStore = create<InterviewStore>((set) => ({
  activeSession: MOCK_RECENT_INTERVIEWS[0],
  currentQuestionIndex: 0,
  answers: MOCK_RECENT_INTERVIEWS[0].answers,
  timerSeconds: 300,
  isMicActive: false,

  setActiveSession: (session) =>
    set({
      activeSession: session,
      currentQuestionIndex: 0,
      answers: session.answers || {},
      timerSeconds: 300,
    }),

  setQuestionIndex: (index) => set({ currentQuestionIndex: index, timerSeconds: 300 }),

  saveAnswer: (questionId, partialAnswer) =>
    set((state) => {
      const existing = state.answers[questionId] || {
        questionId,
        answerText: '',
        timeSpentSeconds: 0,
      };
      const updated = { ...existing, ...partialAnswer };
      return {
        answers: { ...state.answers, [questionId]: updated },
      };
    }),

  setMicActive: (active) => set({ isMicActive: active }),

  resetTimer: () => set({ timerSeconds: 300 }),

  tickTimer: () =>
    set((state) => ({
      timerSeconds: state.timerSeconds > 0 ? state.timerSeconds - 1 : 0,
    })),
}));
