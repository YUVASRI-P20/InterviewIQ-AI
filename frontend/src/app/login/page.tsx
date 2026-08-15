'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Cpu,
  ArrowRight,
  Lock,
  Mail,
  Code2,
  Sparkles,
  UserCheck,
  Building2,
  Shield,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuthStore, SEEDED_ACCOUNTS } from '@/store/useAuthStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, switchAccount } = useAuthStore();
  const [email, setEmail] = useState('alex.chen@interviewiq.ai');
  const [password, setPassword] = useState('StrongPass123');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDemoIndex, setSelectedDemoIndex] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await login(email, password);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 400);
  };

  const handleSelectDemoAccount = (acc: typeof SEEDED_ACCOUNTS[0], index: number) => {
    setSelectedDemoIndex(index);
    setEmail(acc.email);
    setPassword('StrongPass123');
    switchAccount(acc.email);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 bg-grid-pattern relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-lg relative z-10 space-y-6">
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-3 group">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-blue-500/20">
              <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Cpu className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Sign In to InterviewIQ
          </h1>
          <p className="text-xs text-slate-400">
            Log in to any candidate or recruiter account to access your tailored AI interview suite
          </p>
        </div>

        {/* 1-Click Demo Accounts Quick Selector */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-400 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-blue-400" /> Quick-Switch Demo Accounts
            </span>
            <span className="text-[10px] text-slate-500 font-mono">1-Click Auto-Fill</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SEEDED_ACCOUNTS.slice(0, 5).map((acc, idx) => {
              const isSelected = selectedDemoIndex === idx;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => handleSelectDemoAccount(acc, idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1 ${
                    isSelected
                      ? 'bg-blue-950/80 border-blue-500 ring-2 ring-blue-500/30'
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-xs font-bold text-white truncate">{acc.name}</span>
                    {isSelected && <Check className="w-3 h-3 text-blue-400 shrink-0" />}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 truncate">
                    {acc.isRecruiter ? 'Recruiter' : acc.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Login Card */}
        <Card className="glass-panel p-6 sm:p-8 space-y-6 bg-slate-900/90 border-slate-800 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Account Email"
              type="email"
              placeholder="candidate@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4" />}
              required
            />
            <div>
              <Input
                label="Password"
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock className="w-4 h-4" />}
                required
              />
              <div className="flex justify-between items-center mt-2 text-xs font-mono">
                <span className="text-slate-500 text-[11px]">Any password is accepted in demo mode</span>
                <Link href="/forgot-password" className="text-blue-400 hover:text-blue-300">
                  Forgot?
                </Link>
              </div>
            </div>

            <Button type="submit" variant="glow" size="lg" className="w-full gap-2 mt-2 font-mono" isLoading={isLoading}>
              <span>Sign In with Account</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-800 w-full" />
            <span className="bg-slate-900 px-3 text-[10px] uppercase font-mono text-slate-500 absolute">
              Or Fast SSO Access
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm" className="gap-2 text-xs font-mono" onClick={handleSubmit}>
              <Code2 className="w-4 h-4" /> GitHub SSO
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-xs font-mono" onClick={handleSubmit}>
              <Sparkles className="w-4 h-4 text-purple-400" /> Google SSO
            </Button>
          </div>
        </Card>

        <p className="text-center text-xs text-slate-400">
          Want to register a brand new candidate or recruiter account?{' '}
          <Link href="/register" className="font-semibold text-blue-400 hover:text-blue-300">
            Create Account &rarr;
          </Link>
        </p>
      </div>
    </div>
  );
}
