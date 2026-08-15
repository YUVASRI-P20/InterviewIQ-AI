'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Video,
  Building2,
  Sliders,
  Cpu,
  Mic,
  Volume2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Code2,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useInterviewStore } from '@/store/useInterviewStore';
import { useResumeStore } from '@/store/useResumeStore';
import { interviewService } from '@/services/interviewService';

export default function InterviewSetupPage() {
  const router = useRouter();
  const { setActiveSession } = useInterviewStore();
  const { resumes, activeResumeId, setActiveResume, currentAnalysis } = useResumeStore();

  const [company, setCompany] = useState('Vercel');
  const [difficulty, setDifficulty] = useState<'Junior' | 'Mid' | 'Senior' | 'Staff'>('Senior');
  const [domain, setDomain] = useState('Frontend Engineering');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [customPrompt, setCustomPrompt] = useState(
    `Focus heavily on ${currentAnalysis?.extractedSkills?.slice(0, 3).map((s) => s.name).join(', ') || 'React Fiber & System Design'} and verified claims from ${currentAnalysis?.fileName || 'resume'}.`
  );
  const [isInitializing, setIsInitializing] = useState(false);

  const companies = [
    { name: 'Vercel', logo: '⚡', stack: 'Next.js, React, Edge' },
    { name: 'OpenAI', logo: '🤖', stack: 'Python, Rust, AI/ML' },
    { name: 'Stripe', logo: '💳', stack: 'System Design, APIs' },
    { name: 'Linear', logo: '📐', stack: 'UI/UX, Performance' },
    { name: 'Apple', logo: '🍎', stack: 'Web Platform, Swift' },
    { name: 'Google', logo: '🔍', stack: 'Algorithms, Scale' },
  ];

  const domains = [
    'Frontend Engineering',
    'Backend & Infrastructure',
    'System Design & Architecture',
    'AI & ML Systems',
    'Resume Claim Deep-Dive',
  ];

  const handleStartSession = async () => {
    setIsInitializing(true);
    const session = await interviewService.createSession({
      company,
      difficulty,
      domain,
      instructions: customPrompt,
    });
    setActiveSession(session);
    setTimeout(() => {
      setIsInitializing(false);
      router.push('/dashboard/live-interview');
    }, 800);
  };

  return (
    <div className="flex-1 space-y-6 pb-12">
      <DashboardHeader
        title="AI Interview Setup Wizard"
        subtitle="Configure company culture, difficulty level, and domain focus for your live session."
      />

      <main className="p-6 max-w-5xl mx-auto space-y-8">
        {/* Active Target Resume Card */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-mono text-xs">
              📄
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">Target Candidate Resume:</span>
                <span className="text-xs text-blue-400 font-mono font-bold">{currentAnalysis.fileName}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {currentAnalysis.extractedSkills.length} Verified Skills • {currentAnalysis.matchPercentage}% Role Match
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={activeResumeId}
              onChange={(e) => {
                setActiveResume(e.target.value);
                const selected = resumes.find((r) => r.id === e.target.value);
                if (selected) {
                  setCustomPrompt(
                    `Focus heavily on ${selected.extractedSkills.slice(0, 3).map((s) => s.name).join(', ')} and claims from ${selected.fileName}.`
                  );
                }
              }}
              className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-blue-500"
            >
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.fileName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Card className="glass-panel p-8 space-y-8 bg-slate-900/90 border-slate-800 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="space-y-1">
              <Badge variant="primary" className="mb-1">ADAPTIVE AI INTERVIEWER</Badge>
              <h2 className="text-xl font-bold text-white">Configure Your Mock Session</h2>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Video className="w-6 h-6" />
            </div>
          </div>

          {/* 1. Target Company Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              1. Select Target Company Persona
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {companies.map((c) => (
                <div
                  key={c.name}
                  onClick={() => setCompany(c.name)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center space-x-3 ${
                    company === c.name
                      ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <span className="text-2xl">{c.logo}</span>
                  <div>
                    <h4 className="text-sm font-bold text-white">{c.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">{c.stack}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Difficulty Selection */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              2. Technical Difficulty Level
            </label>
            <div className="grid grid-cols-4 gap-3">
              {(['Junior', 'Mid', 'Senior', 'Staff'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`py-3 px-4 rounded-xl font-semibold text-xs border transition-all ${
                    difficulty === lvl
                      ? 'bg-purple-600/20 border-purple-500 text-white shadow-md shadow-purple-500/10'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Domain Focus */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              3. Focus Technical Domain
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {domains.map((dom) => (
                <div
                  key={dom}
                  onClick={() => setDomain(dom)}
                  className={`p-3.5 rounded-xl border cursor-pointer text-xs font-semibold transition-all flex items-center justify-between ${
                    domain === dom
                      ? 'bg-emerald-600/20 border-emerald-500 text-white'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span>{dom}</span>
                  {domain === dom && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* 4. Voice & Audio AI Toggle */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Real-Time AI Voice Interview</h4>
                <p className="text-xs text-slate-400">Use browser microphone for spoken adaptive answers.</p>
              </div>
            </div>
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                voiceEnabled ? 'bg-blue-600' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  voiceEnabled ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Custom Focus Prompt */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
              Special AI Focus Instructions (Optional)
            </label>
            <textarea
              rows={2}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. Focus on micro-frontend security & CORS protocols."
              className="w-full rounded-xl bg-slate-900/80 border border-slate-700/80 p-3 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono">
              Selected: <strong className="text-white">{company}</strong> • <strong className="text-purple-400">{difficulty}</strong> • <strong className="text-emerald-400">{domain}</strong>
            </span>
            <Button
              variant="glow"
              size="lg"
              className="gap-2 px-8"
              onClick={handleStartSession}
              isLoading={isInitializing}
            >
              <span>Initialize Live AI Session</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </main>
    </div>
  );
}
