'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  Award,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  FolderGit2,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useResumeStore } from '@/store/useResumeStore';

export default function ResumeAnalysisPage() {
  const { resumes, activeResumeId, setActiveResume, currentAnalysis: data } = useResumeStore();

  return (
    <div className="flex-1 space-y-6 pb-12">
      <DashboardHeader
        title="Resume Skill & Claim Analysis"
        subtitle={`Detailed breakdown for ${data.fileName}`}
      />

      <main className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Active Resume Switcher Banner */}
        {resumes.length > 1 && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl glass-panel bg-slate-900/90 border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span className="text-slate-400">Target Resume:</span>
              <select
                value={activeResumeId}
                onChange={(e) => setActiveResume(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-blue-500"
              >
                {resumes.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.fileName} ({r.matchPercentage}% Match)
                  </option>
                ))}
              </select>
            </div>

            <Link
              href="/dashboard/resume-upload"
              className="text-xs font-mono text-blue-400 hover:text-blue-300 underline"
            >
              + Upload Another Resume
            </Link>
          </div>
        )}

        {/* Top Summary Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 glass-panel p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <Badge variant="primary" className="mb-1 font-mono text-[10px]">AI PARSED PROFILE</Badge>
                <h2 className="text-xl font-bold text-white">{data.fileName}</h2>
                <p className="text-xs text-slate-400 font-mono">Parsed on {new Date(data.parsedAt).toLocaleDateString()}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700/60 text-center">
              <div className="p-3 rounded-xl bg-slate-900/60">
                <span className="text-[10px] text-slate-400 font-mono block">Extracted Skills</span>
                <span className="text-lg font-bold text-blue-400 font-mono">{data.extractedSkills.length} Verified</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60">
                <span className="text-[10px] text-slate-400 font-mono block">Experience Years</span>
                <span className="text-lg font-bold text-purple-400 font-mono">5+ Years</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60">
                <span className="text-[10px] text-slate-400 font-mono block">Project Verification</span>
                <span className="text-lg font-bold text-emerald-400 font-mono">100% Verified</span>
              </div>
            </div>
          </Card>

          {/* Role Match Score Card */}
          <Card className="glass-panel p-6 flex flex-col items-center justify-center text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Target Role Match Score
            </span>
            <div className="text-4xl font-extrabold text-blue-400 font-mono">{data.matchPercentage}%</div>
            <p className="text-xs text-slate-300">
              High match for <strong className="text-white">Senior Fullstack Engineer</strong> at Vercel.
            </p>
            <Link href="/dashboard/interview-setup" className="w-full pt-2">
              <Button variant="glow" size="sm" className="w-full gap-2 text-xs">
                <span>Start Resume-Based Interview</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/dashboard/resume-optimizer" className="w-full pt-2">
              <Button variant="secondary" size="sm" className="w-full gap-2 text-xs">
                <Sparkles className="w-4 h-4" />
                <span>Optimize My Resume</span>
              </Button>
            </Link>
          </Card>
        </div>

        {/* Extracted Skills & Missing Recommendations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Extracted Skills */}
          <Card className="lg:col-span-2 p-6 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-400" /> Extracted Skill Competencies
            </h3>

            <div className="space-y-4">
              {data.extractedSkills.map((skill, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-sm text-white">{skill.name}</span>
                      <Badge variant="outline">{skill.category}</Badge>
                    </div>
                    <Badge variant={skill.proficiency === 'Expert' ? 'success' : 'primary'}>
                      {skill.proficiency}
                    </Badge>
                  </div>
                  <ProgressBar progress={skill.matchScore} color="blue" showPercentage={false} />
                </div>
              ))}
            </div>
          </Card>

          {/* Missing Skills Warning */}
          <Card className="p-6 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" /> Recommended Skills Gap
            </h3>

            <p className="text-xs text-slate-400">
              Adding these high-demand skills to your stack will increase target role match by +8%.
            </p>

            <div className="space-y-2">
              {data.missingRecommendedSkills.map((skill, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-300 flex items-center justify-between">
                  <span>{skill}</span>
                  <Badge variant="warning">Missing</Badge>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[10px] uppercase font-mono text-purple-400 block">AI Recommendation</span>
              <p className="text-xs text-slate-300">
                Practice gRPC Microservices in Module 2 of your custom Learning Roadmap.
              </p>
            </div>
          </Card>
        </div>

        {/* Work Experience & Project Verification */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Work Experience */}
          <Card className="p-6 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-400" /> Parsed Work Experience
            </h3>

            <div className="space-y-4">
              {data.experience.map((exp, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{exp.role}</h4>
                      <span className="text-xs text-blue-400 font-mono">{exp.company} • {exp.duration}</span>
                    </div>
                    <Badge variant="success" className="gap-1">
                      <ShieldCheck className="w-3 h-3" /> {exp.verificationStatus}
                    </Badge>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 pt-1">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          {/* Project Claims AI Verification */}
          <Card className="p-6 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-emerald-400" /> Deep-Dive Project Verification
            </h3>

            <div className="space-y-4">
              {data.projectClaims.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white">{proj.title}</h4>
                    <div className="flex space-x-1">
                      {proj.techStack.map((t, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-300">{proj.description}</p>
                  <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200">
                    <strong className="block font-mono text-[10px] text-emerald-400">AI Verification Note:</strong>
                    {proj.aiVerificationNotes}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
