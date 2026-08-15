'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Flame,
  Award,
  Video,
  FileUp,
  Code2,
  Map,
  ArrowRight,
  TrendingUp,
  Clock,
  Zap,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { InterviewCard } from '@/components/domain/InterviewCard';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_RECENT_INTERVIEWS, MOCK_UPCOMING_INTERVIEWS } from '@/constants/mockData';

export default function DashboardPage() {
  const { user } = useAuthStore();

  const activityData = [
    { day: 'Mon', score: 75, minutes: 40 },
    { day: 'Tue', score: 82, minutes: 55 },
    { day: 'Wed', score: 88, minutes: 60 },
    { day: 'Thu', score: 85, minutes: 30 },
    { day: 'Fri', score: 91, minutes: 75 },
    { day: 'Sat', score: 94, minutes: 90 },
    { day: 'Sun', score: 92, minutes: 45 },
  ];

  return (
    <div className="flex-1 space-y-6">
      <DashboardHeader
        title={`Welcome back, ${user?.name || 'Alex'}!`}
        subtitle="Your AI readiness is up +6% this week. Ready to practice React 19 Concurrent Mode?"
      />

      <main className="p-6 space-y-8 max-w-7xl mx-auto">
        {/* Top Hero Banner & Readiness Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 glass-panel bg-gradient-to-br from-blue-950/50 via-slate-800 to-slate-900 border border-blue-500/30 p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center space-x-2">
                <Badge variant="primary" className="gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> AI Coach Ready
                </Badge>
                <Badge variant="secondary" className="gap-1 font-mono">
                  Targeting: {user?.targetCompany || 'Vercel'}
                </Badge>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Master Technical Interviews with Adaptive AI
              </h2>
              <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                Take a 20-minute adaptive mock interview tailored to your resume stack. Get live hallucination detection and instant feedback.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-700/60 flex flex-wrap items-center gap-4 relative z-10">
              <Link href="/dashboard/interview-setup">
                <Button variant="glow" size="md" className="gap-2">
                  <Video className="w-4 h-4" /> Start AI Mock Session
                </Button>
              </Link>
              <Link href="/dashboard/resume-upload">
                <Button variant="outline" size="md" className="gap-2">
                  <FileUp className="w-4 h-4 text-blue-400" /> Upload New Resume
                </Button>
              </Link>
            </div>
          </Card>

          {/* Readiness Score Gauge */}
          <Card className="glass-panel flex flex-col items-center justify-center p-6 text-center space-y-4 relative">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Overall Technical Readiness
            </span>
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-500 transition-all duration-1000 ease-out"
                  strokeDasharray={`${user?.readinessScore || 88}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-white font-mono">{user?.readinessScore || 88}%</span>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +4.2%
                </span>
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-slate-700/60 text-xs">
              <div className="p-2 rounded-xl bg-slate-900/60">
                <span className="text-slate-400 text-[10px] block">Study Streak</span>
                <span className="font-bold text-amber-400 font-mono flex items-center justify-center gap-1">
                  <Flame className="w-3.5 h-3.5 fill-amber-400" /> {user?.studyStreakDays || 12} Days
                </span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60">
                <span className="text-slate-400 text-[10px] block">Completed Mocks</span>
                <span className="font-bold text-purple-400 font-mono flex items-center justify-center gap-1">
                  <Award className="w-3.5 h-3.5" /> {user?.completedInterviewsCount || 14} Tests
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/dashboard/resume-upload">
            <Card className="glass-panel-hover p-4 flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <FileUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Resume Parser</h4>
                <p className="text-[11px] text-slate-400">Scan skills & gaps</p>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/coding-interview">
            <Card className="glass-panel-hover p-4 flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-purple-600/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Coding Simulator</h4>
                <p className="text-[11px] text-slate-400">Monaco test cases</p>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/knowledge-graph">
            <Card className="glass-panel-hover p-4 flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Knowledge Graph</h4>
                <p className="text-[11px] text-slate-400">Interactive nodes</p>
              </div>
            </Card>
          </Link>

          <Link href="/dashboard/roadmap">
            <Card className="glass-panel-hover p-4 flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-amber-600/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Map className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Study Roadmap</h4>
                <p className="text-[11px] text-slate-400">Weekly task plan</p>
              </div>
            </Card>
          </Link>
        </div>

        {/* Middle Section: Recent Interviews & Activity Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Interviews */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" /> Recent Mock Interviews
              </h3>
              <Link href="/dashboard/history" className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1">
                <span>View All History</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_RECENT_INTERVIEWS.slice(0, 2).map((interview) => (
                <InterviewCard key={interview.id} interview={interview} />
              ))}
            </div>
          </div>

          {/* Weekly Practice Activity Chart */}
          <Card className="p-6 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-white font-mono">Weekly Practice Load</h3>
                <Badge variant="outline">Last 7 Days</Badge>
              </div>

              <div className="w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="day" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                    <YAxis stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1E293B',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        color: '#F8FAFC',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="score" fill="#2563EB" radius={[6, 6, 0, 0]} name="Score %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
              <span>Avg Daily Prep: <strong className="text-white font-mono">56 mins</strong></span>
              <span className="text-emerald-400 font-mono flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Optimal Load
              </span>
            </div>
          </Card>
        </div>

        {/* Upcoming Scheduled Sessions */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" /> Upcoming Scheduled AI Sessions
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_UPCOMING_INTERVIEWS.map((session) => (
              <InterviewCard key={session.id} interview={session} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
