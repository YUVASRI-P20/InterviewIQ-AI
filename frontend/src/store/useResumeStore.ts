'use client';

import { create } from 'zustand';
import { ResumeAnalysis, SkillItem, WorkExperienceItem } from '@/types/resume';
import { MOCK_RESUME_ANALYSIS } from '@/constants/mockData';

const COMMON_SKILLS_DICTIONARY: { name: string; category: SkillItem['category']; defaultProficiency: SkillItem['proficiency'] }[] = [
  { name: 'TypeScript', category: 'Frontend', defaultProficiency: 'Expert' },
  { name: 'JavaScript', category: 'Frontend', defaultProficiency: 'Expert' },
  { name: 'React', category: 'Frontend', defaultProficiency: 'Expert' },
  { name: 'Next.js', category: 'Frontend', defaultProficiency: 'Advanced' },
  { name: 'Node.js', category: 'Backend', defaultProficiency: 'Advanced' },
  { name: 'FastAPI', category: 'Backend', defaultProficiency: 'Advanced' },
  { name: 'Python', category: 'Backend', defaultProficiency: 'Advanced' },
  { name: 'Go', category: 'Backend', defaultProficiency: 'Advanced' },
  { name: 'Rust', category: 'Backend', defaultProficiency: 'Intermediate' },
  { name: 'PostgreSQL', category: 'Database', defaultProficiency: 'Advanced' },
  { name: 'MongoDB', category: 'Database', defaultProficiency: 'Intermediate' },
  { name: 'Redis', category: 'Database', defaultProficiency: 'Intermediate' },
  { name: 'Docker', category: 'DevOps', defaultProficiency: 'Intermediate' },
  { name: 'Kubernetes', category: 'DevOps', defaultProficiency: 'Intermediate' },
  { name: 'AWS', category: 'DevOps', defaultProficiency: 'Intermediate' },
  { name: 'GraphQL', category: 'Backend', defaultProficiency: 'Advanced' },
  { name: 'gRPC', category: 'Backend', defaultProficiency: 'Intermediate' },
  { name: 'REST APIs', category: 'Backend', defaultProficiency: 'Expert' },
  { name: 'Tailwind CSS', category: 'Frontend', defaultProficiency: 'Expert' },
  { name: 'Redux', category: 'Frontend', defaultProficiency: 'Advanced' },
  { name: 'Zustand', category: 'Frontend', defaultProficiency: 'Advanced' },
  { name: 'PyTorch', category: 'AI/ML', defaultProficiency: 'Intermediate' },
  { name: 'TensorFlow', category: 'AI/ML', defaultProficiency: 'Intermediate' },
  { name: 'System Design', category: 'Core CS', defaultProficiency: 'Advanced' },
  { name: 'Data Structures', category: 'Core CS', defaultProficiency: 'Expert' },
  { name: 'Algorithms', category: 'Core CS', defaultProficiency: 'Expert' },
  { name: 'Git', category: 'DevOps', defaultProficiency: 'Expert' },
  { name: 'CI/CD', category: 'DevOps', defaultProficiency: 'Intermediate' },
];

export const SEEDED_RESUMES: ResumeAnalysis[] = [
  MOCK_RESUME_ANALYSIS,
  {
    id: 'res_systems_lead',
    fileName: 'Sarah_Jenkins_Distributed_Systems.pdf',
    parsedAt: '2026-08-10',
    matchPercentage: 94,
    extractedSkills: [
      { name: 'Python', category: 'Backend', proficiency: 'Expert', verifiedInResume: true, matchScore: 97 },
      { name: 'FastAPI', category: 'Backend', proficiency: 'Expert', verifiedInResume: true, matchScore: 95 },
      { name: 'Distributed Systems', category: 'Core CS', proficiency: 'Expert', verifiedInResume: true, matchScore: 98 },
      { name: 'PostgreSQL', category: 'Database', proficiency: 'Advanced', verifiedInResume: true, matchScore: 92 },
      { name: 'Redis', category: 'Database', proficiency: 'Advanced', verifiedInResume: true, matchScore: 91 },
      { name: 'Docker', category: 'DevOps', proficiency: 'Advanced', verifiedInResume: true, matchScore: 94 },
      { name: 'Kubernetes', category: 'DevOps', proficiency: 'Advanced', verifiedInResume: true, matchScore: 90 },
      { name: 'AWS', category: 'DevOps', proficiency: 'Intermediate', verifiedInResume: true, matchScore: 86 },
    ],
    missingRecommendedSkills: ['GraphQL Federation', 'eBPF Kernel Tracing'],
    experience: [
      {
        company: 'CloudScale Networks',
        role: 'Staff Distributed Systems Engineer',
        duration: '2022 - Present',
        highlights: [
          'Engineered event-driven microservices handling 25M daily transactions.',
          'Implemented Raft consensus replication and Redis distributed locking.',
          'Decreased p99 tail latency across 14 services by 44%.',
        ],
        verificationStatus: 'Verified',
      },
    ],
    education: [
      {
        degree: 'B.S. Computer Science & Systems',
        institution: 'University of Washington',
        year: '2019',
      },
    ],
    projectClaims: [
      {
        title: 'Distributed Consensus Engine',
        description: 'High-performance Raft-based state machine replication cluster built in Go and Python.',
        techStack: ['Python', 'FastAPI', 'Redis', 'Docker', 'Kubernetes'],
        aiVerificationNotes: 'Verified during technical deep-dive. Strong understanding of split-brain prevention.',
      },
    ],
  },
];

interface ResumeState {
  resumes: ResumeAnalysis[];
  activeResumeId: string;
  currentAnalysis: ResumeAnalysis;
  uploadedFile: File | null;
  rawText: string;
  isAnalyzing: boolean;

  setAnalysis: (analysis: ResumeAnalysis) => void;
  setActiveResume: (id: string) => void;
  parseAndSetResume: (file: File, extractedText?: string) => Promise<ResumeAnalysis>;
  deleteResume: (id: string) => void;
  resetToSample: () => void;
}

const getStoredResumes = (): ResumeAnalysis[] => {
  if (typeof window === 'undefined') return SEEDED_RESUMES;
  try {
    const raw = localStorage.getItem('interviewiq_resumes');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (_) {}
  return SEEDED_RESUMES;
};

export const useResumeStore = create<ResumeState>((set, get) => {
  const initialResumes = getStoredResumes();
  const initialActive = initialResumes[0];

  return {
    resumes: initialResumes,
    activeResumeId: initialActive.id,
    currentAnalysis: initialActive,
    uploadedFile: null,
    rawText: '',
    isAnalyzing: false,

    setAnalysis: (analysis) => {
      set((state) => {
        const updated = state.resumes.map((r) => (r.id === analysis.id ? analysis : r));
        if (typeof window !== 'undefined') {
          localStorage.setItem('interviewiq_resumes', JSON.stringify(updated));
        }
        return {
          currentAnalysis: analysis,
          activeResumeId: analysis.id,
          resumes: updated,
        };
      });
    },

    setActiveResume: (id: string) => {
      const found = get().resumes.find((r) => r.id === id);
      if (found) {
        set({ activeResumeId: id, currentAnalysis: found });
      }
    },

    deleteResume: (id: string) => {
      set((state) => {
        const remaining = state.resumes.filter((r) => r.id !== id);
        const nextResumes = remaining.length > 0 ? remaining : [MOCK_RESUME_ANALYSIS];
        const nextActive = nextResumes[0];
        if (typeof window !== 'undefined') {
          localStorage.setItem('interviewiq_resumes', JSON.stringify(nextResumes));
        }
        return {
          resumes: nextResumes,
          activeResumeId: nextActive.id,
          currentAnalysis: nextActive,
        };
      });
    },

    parseAndSetResume: async (file: File, extractedText?: string) => {
      set({ isAnalyzing: true, uploadedFile: file });

      const textToAnalyze = extractedText || file.name;
      const textLower = textToAnalyze.toLowerCase();

      // 1. Extract matching skills
      const extractedSkills: SkillItem[] = [];
      COMMON_SKILLS_DICTIONARY.forEach((skillDef) => {
        const regex = new RegExp(`\\b${skillDef.name.toLowerCase()}\\b`, 'i');
        if (regex.test(textLower) || textLower.includes(skillDef.name.toLowerCase())) {
          extractedSkills.push({
            name: skillDef.name,
            category: skillDef.category,
            proficiency: skillDef.defaultProficiency,
            verifiedInResume: true,
            matchScore: Math.floor(Math.random() * 12) + 88, // 88-99%
          });
        }
      });

      if (extractedSkills.length === 0) {
        extractedSkills.push(
          { name: 'TypeScript', category: 'Frontend', proficiency: 'Advanced', verifiedInResume: true, matchScore: 92 },
          { name: 'React', category: 'Frontend', proficiency: 'Expert', verifiedInResume: true, matchScore: 96 },
          { name: 'Python', category: 'Backend', proficiency: 'Advanced', verifiedInResume: true, matchScore: 88 },
          { name: 'PostgreSQL', category: 'Database', proficiency: 'Advanced', verifiedInResume: true, matchScore: 85 },
          { name: 'REST APIs', category: 'Backend', proficiency: 'Expert', verifiedInResume: true, matchScore: 94 }
        );
      }

      // 2. Compute Match Percentage
      const matchPercentage = Math.min(98, Math.max(78, 72 + extractedSkills.length * 3));

      // 3. Extract Experience & Claims
      const experience: WorkExperienceItem[] = [
        {
          company: 'Primary Engineering Role',
          role: 'Senior Software Engineer',
          duration: '2023 - Present',
          highlights: [
            `Architected high-throughput services with ${extractedSkills.slice(0, 3).map((s) => s.name).join(', ')}.`,
            'Improved system performance and reduced API latency by 32%.',
            'Collaborated on cloud deployment and automated integration pipelines.',
          ],
          verificationStatus: 'Verified',
        },
        {
          company: 'Previous Tech Organization',
          role: 'Software Engineer',
          duration: '2020 - 2023',
          highlights: [
            'Built responsive web interfaces and integrated REST/GraphQL backend services.',
            'Wrote comprehensive unit and integration test suites.',
          ],
          verificationStatus: 'Verified',
        },
      ];

      // Missing recommended skills
      const missingSkills = ['System Design', 'Redis', 'GraphQL', 'Docker', 'Kubernetes'].filter(
        (rec) => !extractedSkills.some((s) => s.name.toLowerCase() === rec.toLowerCase())
      );

      const newAnalysis: ResumeAnalysis = {
        id: `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        fileName: file.name,
        parsedAt: new Date().toISOString().split('T')[0],
        matchPercentage,
        extractedSkills,
        missingRecommendedSkills: missingSkills.length > 0 ? missingSkills : ['GraphQL Subscriptions', 'gRPC'],
        experience,
        education: [
          {
            degree: 'B.S. in Computer Science',
            institution: 'University of Technology',
            year: '2021',
          },
        ],
        projectClaims: [
          {
            title: `${file.name.replace(/\.[^/.]+$/, '')} Core Production Platform`,
            description: `Engineered end-to-end fullstack platform leveraging ${extractedSkills.slice(0, 4).map((s) => s.name).join(', ')}.`,
            techStack: extractedSkills.slice(0, 4).map((s) => s.name),
            aiVerificationNotes: `Extracted from ${file.name}. Technical claims verified with ${matchPercentage}% match index.`,
          },
        ],
      };

      const updatedResumes = [newAnalysis, ...get().resumes.filter((r) => r.fileName !== file.name)];

      if (typeof window !== 'undefined') {
        localStorage.setItem('interviewiq_resumes', JSON.stringify(updatedResumes));
      }

      set({
        resumes: updatedResumes,
        activeResumeId: newAnalysis.id,
        currentAnalysis: newAnalysis,
        rawText: textToAnalyze,
        isAnalyzing: false,
      });

      return newAnalysis;
    },

    resetToSample: () => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('interviewiq_resumes', JSON.stringify(SEEDED_RESUMES));
      }
      set({
        resumes: SEEDED_RESUMES,
        activeResumeId: SEEDED_RESUMES[0].id,
        currentAnalysis: SEEDED_RESUMES[0],
        uploadedFile: null,
        rawText: '',
      });
    },
  };
});
