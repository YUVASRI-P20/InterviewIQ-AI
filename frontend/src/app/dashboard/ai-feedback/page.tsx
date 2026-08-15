'use client';

import React from 'react';
import Link from 'next/link';
import {
  BrainCircuit,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  AlertTriangle,
  Lightbulb,
  FileCheck,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RadarChartWidget } from '@/components/domain/RadarChartWidget';
import { MOCK_AI_FEEDBACK } from '@/constants/mockData';

export default function AIFeedbackPage() {
  const report = MOCK_AI_FEEDBACK;

  return (
    <div className="flex-1 space-y-6">
      <DashboardHeader
        title="AI Technical Feedback & Analysis"
        subtitle="Multi-dimensional score evaluation, hallucination detection, and knowledge gap audit."
      />

      <main className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Overall Score</span>
            <div className="text-3xl font-extrabold text-blue-400 font-mono">{report.overallScore}%</div>
            <span className="text-[11px] text-emerald-400 font-mono">Passed Vercel Benchmark</span>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Technical Depth</span>
            <div className="text-3xl font-extrabold text-purple-400 font-mono">{report.technicalScore}%</div>
            <span className="text-[11px] text-slate-400 font-mono">React & System Architecture</span>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Communication</span>
            <div className="text-3xl font-extrabold text-emerald-400 font-mono">{report.communicationScore}%</div>
            <span className="text-[11px] text-slate-400 font-mono">Clear Systemic Logic</span>
          </Card>

          <Card className="p-4 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Confidence Rating</span>
            <div className="text-3xl font-extrabold text-amber-400 font-mono">{report.confidenceScore}%</div>
            <span className="text-[11px] text-slate-400 font-mono">Voice & Tone Analysis</span>
          </Card>
        </div>

        {/* Middle Section: Radar Chart & Strengths/Weaknesses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Radar Chart */}
          <Card className="lg:col-span-6 p-6 flex flex-col justify-between">
            <RadarChartWidget data={report.radarData} />
          </Card>

          {/* Strengths & Weaknesses */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Key Demonstrated Strengths
              </h3>
              <ul className="space-y-2">
                {report.strengths.map((str, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" /> Areas for Improvement
              </h3>
              <ul className="space-y-2">
                {report.weaknesses.map((w, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        {/* Technical Hallucinations & Knowledge Gaps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hallucinations */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-400" /> Technical Hallucination Audit
              </h3>
              <Badge variant="error">1 Detected</Badge>
            </div>

            <div className="space-y-3">
              {report.hallucinations.map((h) => (
                <div key={h.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-red-400 font-bold uppercase">Statement Claimed</span>
                    <Badge variant="error">{h.severity} Severity</Badge>
                  </div>
                  <p className="text-xs text-slate-300 italic">&quot;{h.statement}&quot;</p>

                  <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/30 text-xs text-red-200 space-y-1">
                    <strong className="block font-mono text-[10px] text-red-400">AI Correction & Explanation:</strong>
                    <p>{h.correction}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Knowledge Gaps */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-purple-400" /> Knowledge Gap Audit
              </h3>
              <Badge variant="secondary">Actionable</Badge>
            </div>

            <div className="space-y-3">
              {report.knowledgeGaps.map((g) => (
                <div key={g.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <h4 className="text-sm font-bold text-white">{g.topic}</h4>
                  <p className="text-xs text-slate-400">{g.description}</p>
                  <div className="p-3 rounded-lg bg-purple-950/30 border border-purple-500/30 text-xs text-purple-200">
                    <strong className="block font-mono text-[10px] text-purple-400">Recommended Action:</strong>
                    <p>{g.recommendedAction}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CTA to Learning Roadmap */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-purple-900/30 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white">Generate Personalized Learning Plan?</h4>
            <p className="text-xs text-slate-300">Convert your detected knowledge gaps into a structured weekly task roadmap.</p>
          </div>
          <Link href="/dashboard/roadmap">
            <Button variant="glow" size="md" className="gap-2">
              <span>View Learning Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
