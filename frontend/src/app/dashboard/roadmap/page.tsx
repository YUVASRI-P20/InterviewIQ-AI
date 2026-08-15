'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Map,
  CheckCircle2,
  Clock,
  BookOpen,
  Code2,
  Layers,
  ArrowRight,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { MOCK_ROADMAP } from '@/constants/mockData';
import { DailyTask } from '@/types/roadmap';

export default function LearningRoadmapPage() {
  const [roadmap, setRoadmap] = useState(MOCK_ROADMAP);

  const toggleTask = (weekNum: number, taskId: string) => {
    setRoadmap((prev) => ({
      ...prev,
      weeklyPlans: prev.weeklyPlans.map((w) => {
        if (w.weekNumber !== weekNum) return w;
        return {
          ...w,
          dailyTasks: w.dailyTasks.map((t) =>
            t.id === taskId ? { ...t, completed: !t.completed } : t
          ),
        };
      }),
    }));
  };

  const getTaskIcon = (type: DailyTask['type']) => {
    if (type === 'Reading') return BookOpen;
    if (type === 'Coding Practice') return Code2;
    return Layers;
  };

  return (
    <div className="flex-1 space-y-6">
      <DashboardHeader
        title="Personalized Learning Roadmap"
        subtitle={`Custom study curriculum for ${roadmap.targetRole}`}
      />

      <main className="p-6 max-w-6xl mx-auto space-y-8">
        {/* Progress Header Banner */}
        <Card className="glass-panel p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 w-full sm:w-2/3">
            <div className="flex items-center space-x-2">
              <Badge variant="primary">AI AUTO-GENERATED</Badge>
              <span className="text-xs text-slate-400 font-mono">Target: Vercel & OpenAI</span>
            </div>
            <h2 className="text-xl font-bold text-white">{roadmap.title}</h2>
            <ProgressBar progress={roadmap.overallProgressPercentage} label="Roadmap Completion Progress" color="gradient" />
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center shrink-0">
            <span className="text-[10px] text-slate-400 uppercase font-mono block">Estimated Time</span>
            <span className="text-xl font-bold text-blue-400 font-mono">3 Weeks Left</span>
          </div>
        </Card>

        {/* Weekly Plans Timeline */}
        <div className="space-y-6">
          {roadmap.weeklyPlans.map((week) => (
            <Card key={week.weekNumber} className="p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold font-mono">
                    W{week.weekNumber}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{week.theme}</h3>
                    <p className="text-xs text-slate-400 font-mono">Focus: {week.focusArea}</p>
                  </div>
                </div>

                <Badge
                  variant={
                    week.status === 'Completed'
                      ? 'success'
                      : week.status === 'In Progress'
                      ? 'primary'
                      : 'outline'
                  }
                >
                  {week.status}
                </Badge>
              </div>

              {/* Daily Task Items */}
              <div className="space-y-3">
                {week.dailyTasks.map((task) => {
                  const Icon = getTaskIcon(task.type);
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(week.weekNumber, task.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                        task.completed
                          ? 'bg-slate-900/40 border-slate-800 opacity-70'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <button
                          type="button"
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-700'
                          }`}
                        >
                          {task.completed && <CheckCircle2 className="w-4 h-4" />}
                        </button>

                        <div className="space-y-0.5">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-mono text-blue-400">{task.day}</span>
                            <h4 className={`text-sm font-bold ${task.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                              {task.title}
                            </h4>
                          </div>
                          <p className="text-xs text-slate-400">{task.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 shrink-0">
                        <Badge variant="outline" className="gap-1 text-[10px]">
                          <Icon className="w-3 h-3 text-purple-400" /> {task.type}
                        </Badge>
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {task.estimatedMinutes}m
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
