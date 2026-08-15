'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Award, Clock, ArrowRight, BrainCircuit, PlaySquare } from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MOCK_RECENT_INTERVIEWS } from '@/constants/mockData';

export default function InterviewSummaryPage() {
  const session = MOCK_RECENT_INTERVIEWS[0];

  return (
    <div className="flex-1 space-y-6">
      <DashboardHeader
        title="Mock Interview Completed!"
        subtitle="Great work! Your adaptive AI technical session performance has been evaluated."
      />

      <main className="p-6 max-w-4xl mx-auto space-y-8">
        <Card className="glass-panel p-8 text-center space-y-6 relative overflow-hidden">
          <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/10">
            <CheckCircle2 className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <Badge variant="success" className="mb-2 font-mono">SESSION COMPLETE</Badge>
            <h2 className="text-3xl font-extrabold text-white">{session.title}</h2>
            <p className="text-xs text-slate-400 font-mono">Company Persona: {session.companyName} • Level: {session.difficulty}</p>
          </div>

          {/* Core Performance Gauge Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 font-mono block">Overall Score</span>
              <span className="text-2xl font-bold text-blue-400 font-mono">91%</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 font-mono block">Technical Depth</span>
              <span className="text-2xl font-bold text-purple-400 font-mono">94%</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 font-mono block">Communication</span>
              <span className="text-2xl font-bold text-emerald-400 font-mono">89%</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 font-mono block">Duration</span>
              <span className="text-2xl font-bold text-amber-400 font-mono">{session.durationMinutes}m</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard/ai-feedback">
              <Button variant="glow" size="lg" className="gap-2">
                <BrainCircuit className="w-4 h-4" /> View AI Feedback & Radar Chart
              </Button>
            </Link>
            <Link href="/dashboard/replay">
              <Button variant="outline" size="lg" className="gap-2">
                <PlaySquare className="w-4 h-4 text-purple-400" /> Replay Interview Timeline
              </Button>
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
