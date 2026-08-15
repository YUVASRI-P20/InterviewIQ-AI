'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Bell, Sparkles, Plus, Moon } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title = 'Dashboard Overview',
  subtitle = 'Welcome back, Alex. Ready to elevate your technical readiness today?',
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-900/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          {title}
        </h1>
        <p className="text-xs text-slate-400 font-medium hidden sm:block">{subtitle}</p>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Search Bar */}
        <div className="relative hidden lg:block w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search topics, questions..."
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-all"
          />
        </div>

        {/* Notifications Icon */}
        <Link href="/dashboard/notifications" className="relative p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white hover:border-slate-600 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
        </Link>

        {/* Theme Indicator */}
        <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-300" title="Dark Mode Active">
          <Moon className="w-4 h-4 text-purple-400" />
        </div>

        {/* Start Interview Quick Action */}
        <Link href="/dashboard/interview-setup">
          <Button variant="glow" size="sm" className="gap-1.5">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Start AI Mock</span>
          </Button>
        </Link>
      </div>
    </header>
  );
};
