'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Cpu, ArrowRight, Lock, Mail, User, Building2, CheckCircle2, UserCheck, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthStore } from '@/store/useAuthStore';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'Frontend' | 'Backend' | 'Fullstack' | 'AI/ML' | 'DevOps' | 'System Architect'>('Fullstack');
  const [accountType, setAccountType] = useState<'candidate' | 'recruiter'>('candidate');
  const [company, setCompany] = useState('Vercel');
  const [experienceLevel, setExperienceLevel] = useState<'Entry' | 'Mid-Level' | 'Senior' | 'Lead' | 'Principal'>('Senior');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await register({
      name: name || 'Candidate Engineer',
      email: email || 'candidate@company.com',
      password: password || 'StrongPass123',
      role,
      targetCompany: company,
      experienceLevel,
      isRecruiter: accountType === 'recruiter',
    });

    setTimeout(() => {
      setIsLoading(false);
      router.push(accountType === 'recruiter' ? '/dashboard/recruiter' : '/onboarding');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 bg-grid-pattern relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-lg relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-lg">
              <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Cpu className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Create Your Account</h1>
          <p className="text-xs text-slate-400">Register as a Candidate or Tech Recruiter</p>
        </div>

        <Card className="glass-panel p-6 sm:p-8 space-y-5 bg-slate-900/90 border-slate-800 shadow-2xl">
          {/* Account Type Selector */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAccountType('candidate')}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                accountType === 'candidate'
                  ? 'bg-blue-950/80 border-blue-500 ring-2 ring-blue-500/30 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <UserCheck className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <span className="text-xs font-bold block">Candidate</span>
                <span className="text-[10px] text-slate-400">Practice Mock AI</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setAccountType('recruiter')}
              className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                accountType === 'recruiter'
                  ? 'bg-purple-950/80 border-purple-500 ring-2 ring-purple-500/30 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <Briefcase className="w-4 h-4 text-purple-400 shrink-0" />
              <div>
                <span className="text-xs font-bold block">Tech Recruiter</span>
                <span className="text-[10px] text-slate-400">Screen Talent Pool</span>
              </div>
            </button>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="e.g. Sarah Jenkins"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User className="w-4 h-4" />}
              required
            />

            <Input
              label="Work Email"
              type="email"
              placeholder="sarah.jenkins@techdev.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4" />}
              required
            />

            {/* Target Role & Seniority */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
                  Target Domain
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full h-11 rounded-xl bg-slate-950 border border-slate-700/80 px-3 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="Fullstack">Senior Fullstack</option>
                  <option value="Backend">Backend & Systems</option>
                  <option value="Frontend">Frontend Architecture</option>
                  <option value="System Architect">System Architect</option>
                  <option value="AI/ML">AI / ML Engineer</option>
                  <option value="DevOps">DevOps & Cloud</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
                  Seniority Level
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value as any)}
                  className="w-full h-11 rounded-xl bg-slate-950 border border-slate-700/80 px-3 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  <option value="Senior">Senior (5+ Years)</option>
                  <option value="Lead">Staff / Tech Lead</option>
                  <option value="Principal">Principal Architect</option>
                  <option value="Mid-Level">Mid-Level (2-5 Years)</option>
                  <option value="Entry">Entry / Junior</option>
                </select>
              </div>
            </div>

            <Input
              label="Target Company / Organization"
              placeholder="e.g. Vercel, Stripe, OpenAI, Google"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              icon={<Building2 className="w-4 h-4" />}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
            />

            <Button type="submit" variant="glow" size="lg" className="w-full gap-2 mt-3 font-mono" isLoading={isLoading}>
              <span>Register & Launch Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </Card>

        <p className="text-center text-xs text-slate-400">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-blue-400 hover:text-blue-300">
            Sign In &rarr;
          </Link>
        </p>
      </div>
    </div>
  );
}
