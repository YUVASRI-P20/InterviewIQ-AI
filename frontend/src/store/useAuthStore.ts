'use client';

import { create } from 'zustand';
import { UserProfile } from '@/types/user';

export const SEEDED_ACCOUNTS: (UserProfile & { password?: string })[] = [
  {
    id: 'user_alex',
    name: 'Alex Chen',
    email: 'alex.chen@interviewiq.ai',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    role: 'Fullstack',
    targetCompany: 'Vercel',
    experienceLevel: 'Senior',
    readinessScore: 88,
    completedInterviewsCount: 6,
    studyStreakDays: 14,
    joinedDate: 'August 2026',
    isRecruiter: false,
    githubUrl: 'https://github.com/alexchen-dev',
    linkedinUrl: 'https://linkedin.com/in/alexchen-fullstack',
    portfolioUrl: 'https://alexchen.dev',
    phone: '+1-555-019-4821',
    location: 'San Francisco, CA',
    bio: 'Senior Fullstack Engineer specializing in React 19 Concurrent Mode, Next.js, and TypeScript architectures.',
    isOnboarded: true,
  },
  {
    id: 'user_sarah',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@techdev.io',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    role: 'System Architect',
    targetCompany: 'CloudScale / AWS',
    experienceLevel: 'Lead',
    readinessScore: 94,
    completedInterviewsCount: 11,
    studyStreakDays: 28,
    joinedDate: 'July 2026',
    isRecruiter: false,
    githubUrl: 'https://github.com/sarahjenkins-dev',
    linkedinUrl: 'https://linkedin.com/in/sarahjenkins-cloud',
    portfolioUrl: 'https://sarahjenkins.io',
    phone: '+1-555-019-2834',
    location: 'Seattle, WA',
    bio: 'Staff Distributed Systems Architect with expertise in event-driven systems, Raft consensus, and high-throughput Python/FastAPI microservices.',
    isOnboarded: true,
  },
  {
    id: 'user_marcus',
    name: 'Marcus Vance',
    email: 'marcus.vance@systemscale.com',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    role: 'Backend',
    targetCompany: 'Stripe',
    experienceLevel: 'Principal',
    readinessScore: 91,
    completedInterviewsCount: 9,
    studyStreakDays: 19,
    joinedDate: 'June 2026',
    isRecruiter: false,
    githubUrl: 'https://github.com/marcusvance-systems',
    linkedinUrl: 'https://linkedin.com/in/marcusvance-backend',
    portfolioUrl: 'https://marcusvance.tech',
    phone: '+1-555-019-7712',
    location: 'Austin, TX',
    bio: 'Principal Backend Engineer focused on PostgreSQL MVCC internals, Redis distributed locking, and financial ledger idempotency.',
    isOnboarded: true,
  },
  {
    id: 'user_david',
    name: 'David Kim',
    email: 'david.ai@openai.com',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    role: 'AI/ML',
    targetCompany: 'OpenAI',
    experienceLevel: 'Senior',
    readinessScore: 89,
    completedInterviewsCount: 8,
    studyStreakDays: 12,
    joinedDate: 'August 2026',
    isRecruiter: false,
    githubUrl: 'https://github.com/davidkim-ai',
    linkedinUrl: 'https://linkedin.com/in/davidkim-ml',
    portfolioUrl: 'https://davidkim.ai',
    phone: '+1-555-019-9043',
    location: 'San Jose, CA',
    bio: 'Senior AI/ML Systems Engineer specializing in PyTorch distributed training and LLM latency optimization.',
    isOnboarded: true,
  },
  {
    id: 'user_elena',
    name: 'Elena Rostova',
    email: 'elena.recruiter@vercel.com',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    role: 'Fullstack',
    targetCompany: 'Vercel Hiring Team',
    experienceLevel: 'Lead',
    readinessScore: 96,
    completedInterviewsCount: 24,
    studyStreakDays: 35,
    joinedDate: 'May 2026',
    isRecruiter: true,
    githubUrl: 'https://github.com/elena-rostova',
    linkedinUrl: 'https://linkedin.com/in/elena-rostova-recruiting',
    portfolioUrl: 'https://vercel.com/careers',
    phone: '+1-555-019-3321',
    location: 'New York, NY',
    bio: 'Technical Talent Acquisition Lead hiring Staff & Principal Software Engineers.',
    isOnboarded: true,
  },
  {
    id: 'user_admin',
    name: 'InterviewIQ Administrator',
    email: 'admin@interviewiq.ai',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
    role: 'System Architect',
    targetCompany: 'InterviewIQ Core',
    experienceLevel: 'Principal',
    readinessScore: 99,
    completedInterviewsCount: 42,
    studyStreakDays: 60,
    joinedDate: 'January 2026',
    isRecruiter: true,
    githubUrl: 'https://github.com/interviewiq-ai',
    linkedinUrl: 'https://linkedin.com/company/interviewiq-ai',
    portfolioUrl: 'https://interviewiq.ai',
    location: 'San Francisco, CA',
    isOnboarded: true,
  },
];

export interface RegisterPayload {
  name: string;
  email: string;
  password?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  phone?: string;
  location?: string;
  bio?: string;
  role?: UserProfile['role'];
  targetCompany?: string;
  experienceLevel?: UserProfile['experienceLevel'];
  isRecruiter?: boolean;
  isOnboarded?: boolean;
}

interface AuthStore {
  user: UserProfile | null;
  isAuthenticated: boolean;
  registeredUsers: UserProfile[];
  login: (email: string, pass?: string) => Promise<boolean>;
  register: (payload: RegisterPayload) => Promise<UserProfile>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  switchAccount: (email: string) => void;
}

const getStoredUsers = (): UserProfile[] => {
  if (typeof window === 'undefined') return SEEDED_ACCOUNTS;
  try {
    const raw = localStorage.getItem('interviewiq_users');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (_) {}
  return SEEDED_ACCOUNTS;
};

const getStoredCurrentUser = (): UserProfile => {
  if (typeof window === 'undefined') return SEEDED_ACCOUNTS[0];
  try {
    const raw = localStorage.getItem('interviewiq_current_user');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.email) return parsed;
    }
  } catch (_) {}
  return SEEDED_ACCOUNTS[0];
};

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: getStoredCurrentUser(),
  isAuthenticated: true,
  registeredUsers: getStoredUsers(),

  login: async (email: string, _pass?: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = get().registeredUsers;

    let matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!matched) {
      const defaultName = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const isRecruiter = normalizedEmail.includes('recruiter') || normalizedEmail.includes('hr');
      
      matched = {
        id: `user_${Date.now()}`,
        name: defaultName || 'Candidate Engineer',
        email: email.trim(),
        avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(normalizedEmail)}`,
        role: isRecruiter ? 'Fullstack' : 'Fullstack',
        targetCompany: isRecruiter ? 'Tech Recruiting Team' : 'Vercel / Tech Industry',
        experienceLevel: 'Senior',
        readinessScore: 85,
        completedInterviewsCount: 0,
        studyStreakDays: 1,
        joinedDate: 'August 2026',
        isRecruiter,
        githubUrl: `https://github.com/${email.split('@')[0]}`,
        linkedinUrl: `https://linkedin.com/in/${email.split('@')[0]}`,
        portfolioUrl: `https://${email.split('@')[0]}.dev`,
        location: 'San Francisco, CA',
        isOnboarded: true,
      };

      const updatedUsers = [...users, matched];
      if (typeof window !== 'undefined') {
        localStorage.setItem('interviewiq_users', JSON.stringify(updatedUsers));
      }
      set({ registeredUsers: updatedUsers });
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('interviewiq_current_user', JSON.stringify(matched));
    }

    set({ user: matched, isAuthenticated: true });
    return true;
  },

  register: async (payload: RegisterPayload) => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const users = get().registeredUsers;

    const newUser: UserProfile = {
      id: `user_${Date.now()}`,
      name: payload.name.trim() || 'New Engineer',
      email: payload.email.trim(),
      avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(normalizedEmail)}`,
      role: payload.role || 'Fullstack',
      targetCompany: payload.targetCompany || 'Tech Industry',
      experienceLevel: payload.experienceLevel || 'Senior',
      readinessScore: 84,
      completedInterviewsCount: 0,
      studyStreakDays: 1,
      joinedDate: 'August 2026',
      isRecruiter: Boolean(payload.isRecruiter),
      githubUrl: payload.githubUrl || `https://github.com/${payload.email.split('@')[0]}`,
      linkedinUrl: payload.linkedinUrl || `https://linkedin.com/in/${payload.email.split('@')[0]}`,
      portfolioUrl: payload.portfolioUrl || `https://${payload.email.split('@')[0]}.dev`,
      phone: payload.phone || '+1-555-019-5500',
      location: payload.location || 'Remote / Hybrid',
      bio: payload.bio || `Software engineer targeting ${payload.targetCompany || 'top tech companies'}.`,
      isOnboarded: payload.isOnboarded !== undefined ? payload.isOnboarded : true,
    };

    const updatedUsers = [...users.filter((u) => u.email.toLowerCase() !== normalizedEmail), newUser];

    if (typeof window !== 'undefined') {
      localStorage.setItem('interviewiq_users', JSON.stringify(updatedUsers));
      localStorage.setItem('interviewiq_current_user', JSON.stringify(newUser));
    }

    set({
      user: newUser,
      registeredUsers: updatedUsers,
      isAuthenticated: true,
    });

    return newUser;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('interviewiq_current_user');
    }
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (data) => {
    set((state) => {
      if (!state.user) return state;
      const updated = { ...state.user, ...data };
      if (typeof window !== 'undefined') {
        localStorage.setItem('interviewiq_current_user', JSON.stringify(updated));
      }
      return { user: updated };
    });
  },

  switchAccount: (email: string) => {
    const users = get().registeredUsers;
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || SEEDED_ACCOUNTS[0];
    if (typeof window !== 'undefined') {
      localStorage.setItem('interviewiq_current_user', JSON.stringify(found));
    }
    set({ user: found, isAuthenticated: true });
  },
}));
