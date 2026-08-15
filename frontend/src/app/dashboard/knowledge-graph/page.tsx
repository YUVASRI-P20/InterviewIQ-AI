'use client';

import React from 'react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { InteractiveKnowledgeGraph } from '@/components/domain/InteractiveKnowledgeGraph';

export default function KnowledgeGraphPage() {
  return (
    <div className="flex-1 space-y-6 pb-12">
      <DashboardHeader
        title="Interactive Technical Knowledge Graph"
        subtitle="Dynamic visual topology of your technical mastery, architectural prerequisites, and system design concept trees."
      />

      <main className="p-6 max-w-7xl mx-auto">
        <InteractiveKnowledgeGraph />
      </main>
    </div>
  );
}
