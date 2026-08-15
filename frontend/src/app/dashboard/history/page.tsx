'use client';

import React, { useState } from 'react';
import { Search, Filter, History, Download, ArrowRight, Plus } from 'lucide-react';
import Link from 'next/link';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { InterviewCard } from '@/components/domain/InterviewCard';
import { MOCK_RECENT_INTERVIEWS } from '@/constants/mockData';

export default function InterviewHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDomain, setFilterDomain] = useState('All');

  const filteredInterviews = MOCK_RECENT_INTERVIEWS.filter((session) => {
    const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) || session.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDomain = filterDomain === 'All' || session.domain.includes(filterDomain);
    return matchesSearch && matchesDomain;
  });

  return (
    <div className="flex-1 space-y-6">
      <DashboardHeader
        title="Interview History & Archives"
        subtitle="Review past AI technical interview scores, replay audio transcripts, and track long-term growth."
      />

      <main className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Search & Filter Header Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search history by company or title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <select
              value={filterDomain}
              onChange={(e) => setFilterDomain(e.target.value)}
              className="h-10 rounded-xl bg-slate-900 border border-slate-700 px-4 text-xs text-slate-200 font-mono focus:outline-none"
            >
              <option value="All">All Domains</option>
              <option value="Frontend">Frontend Engineering</option>
              <option value="Backend">Backend & Infrastructure</option>
              <option value="AI">AI & Backend</option>
            </select>

            <Link href="/dashboard/interview-setup">
              <Button variant="glow" size="sm" className="gap-1 text-xs">
                <Plus className="w-4 h-4" /> Start New Session
              </Button>
            </Link>
          </div>
        </div>

        {/* History Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInterviews.map((session) => (
            <InterviewCard key={session.id} interview={session} />
          ))}
        </div>
      </main>
    </div>
  );
}
