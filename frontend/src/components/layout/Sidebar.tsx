'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Video,
  Code2,
  BrainCircuit,
  Network,
  Map,
  PlaySquare,
  History,
  TrendingUp,
  Users,
  Settings,
  Bell,
  User,
  LogOut,
  Cpu,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { useAuthStore } from '@/store/useAuthStore';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  section?: string;
}

const navItems: NavItem[] = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Resume Analyzer', href: '/dashboard/resume-upload', icon: FileText, section: 'INTERVIEW PREP' },
  { label: 'Readiness Predictor', href: '/dashboard/interview-readiness', icon: Sparkles, badge: 'New AI' },
  { label: 'AI Technical Interview', href: '/dashboard/interview-setup', icon: Video, badge: 'Live AI' },
  { label: 'Coding Interview', href: '/dashboard/coding-interview', icon: Code2 },
  { label: 'AI Feedback & Scores', href: '/dashboard/ai-feedback', icon: BrainCircuit, section: 'ANALYTICS' },
  { label: 'Knowledge Graph', href: '/dashboard/knowledge-graph', icon: Network },
  { label: 'Learning Roadmap', href: '/dashboard/roadmap', icon: Map },
  { label: 'Interview Replay', href: '/dashboard/replay', icon: PlaySquare },
  { label: 'Interview History', href: '/dashboard/history', icon: History, section: 'PROGRESS' },
  { label: 'Progress Analytics', href: '/dashboard/progress', icon: TrendingUp },
  { label: 'Recruiter Portal', href: '/dashboard/recruiter', icon: Users, badge: 'Enterprise' },
  { label: 'Profile', href: '/dashboard/profile', icon: User, section: 'ACCOUNT' },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-slate-900/90 backdrop-blur-xl flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div className="flex flex-col flex-1 overflow-y-auto px-4 py-6 scrollbar-none">
        {/* Brand */}
        <Link href="/dashboard" className="flex items-center space-x-3 px-2 mb-6 group">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-0.5 shadow-md shadow-blue-500/20">
            <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Cpu className="h-4 w-4 text-blue-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base tracking-tight text-white flex items-center gap-1">
              InterviewIQ <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-400 font-mono">AI</span>
            </span>
          </div>
        </Link>

        {/* Readiness Badge Widget */}
        <div className="mx-1 mb-6 p-3.5 rounded-xl bg-gradient-to-br from-blue-900/40 to-slate-800 border border-blue-500/20">
          <div className="flex justify-between items-center text-xs mb-1.5">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Readiness Score
            </span>
            <span className="font-bold text-blue-400 font-mono">{user?.readinessScore || 88}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${user?.readinessScore || 88}%` }}
            />
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item, idx) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <React.Fragment key={item.href}>
                {item.section && idx !== 0 && (
                  <div className="pt-4 pb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                    {item.section}
                  </div>
                )}
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group',
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-white border border-blue-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <Icon
                      className={cn(
                        'h-4 w-4 transition-colors',
                        isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'
                      )}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={cn(
                        'text-[10px] px-2 py-0.5 rounded-full font-semibold',
                        item.badge === 'Live AI'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* User Footer Bar */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/50 flex items-center justify-between">
        <div className="flex items-center space-x-3 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
            alt={user?.name || 'User'}
            className="h-9 w-9 rounded-full object-cover ring-2 ring-blue-500/30 shrink-0"
          />
          <div className="flex flex-col truncate">
            <span className="text-xs font-semibold text-white truncate">{user?.name || 'Alex Chen'}</span>
            <span className="text-[11px] text-slate-400 truncate">{user?.email || 'alex@interviewiq.ai'}</span>
          </div>
        </div>
        <button
          onClick={() => {
            logout();
            router.push('/login');
          }}
          title="Sign Out"
          className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};
