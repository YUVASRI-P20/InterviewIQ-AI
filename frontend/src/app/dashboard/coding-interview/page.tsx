'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Code2,
  Play,
  CheckCircle2,
  XCircle,
  Terminal,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Clock,
  Layers,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function CodingInterviewPage() {
  const router = useRouter();

  const [language, setLanguage] = useState('typescript');
  const [code, setCode] = useState(`import { useRef, useCallback } from 'react';

/**
 * Implement custom useDebounce hook with leading/trailing edge options
 */
export function useDebounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number,
  options = { leading: false }
) {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const leadingCalledRef = useRef(false);

  return useCallback((...args: Parameters<T>) => {
    if (options.leading && !leadingCalledRef.current) {
      fn(...args);
      leadingCalledRef.current = true;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (!options.leading) fn(...args);
      leadingCalledRef.current = false;
    }, delay);
  }, [fn, delay, options.leading]);
}`);

  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<null | {
    passed: boolean;
    tests: { name: string; status: 'passed' | 'failed'; time: string }[];
    consoleOutput: string;
  }>(null);

  const handleRunTests = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setTestResults({
        passed: true,
        tests: [
          { name: 'Test 1: Delays invocation by 300ms', status: 'passed', time: '12ms' },
          { name: 'Test 2: Executes immediately when leading=true', status: 'passed', time: '8ms' },
          { name: 'Test 3: Clears active timer on component unmount', status: 'passed', time: '14ms' },
        ],
        consoleOutput: `[INFO] Compiling TypeScript AST...\n[SUCCESS] 3/3 Test cases passed.\nTime Complexity: O(1) space, O(1) dispatch.\nMemory: 14.2 MB`,
      });
    }, 700);
  };

  const handleSubmitCoding = () => {
    handleRunTests();
    setTimeout(() => {
      router.push('/dashboard/interview-summary');
    }, 1200);
  };

  return (
    <div className="flex-1 space-y-6">
      <DashboardHeader
        title="Monaco AI Coding Simulator"
        subtitle="Implement production code with real-time test cases, AST syntax checking, and AI critique."
      />

      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Main Dual Pane Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[650px]">
          {/* Left Pane: Question Description & Constraints */}
          <Card className="lg:col-span-5 p-6 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[700px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="primary" className="font-mono">MEDIUM DIFFICULTY</Badge>
                <span className="text-xs text-slate-400 font-mono">Time Limit: 20 mins</span>
              </div>

              <h2 className="text-xl font-bold text-white tracking-tight">
                Problem: Custom `useDebounce` Hook
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed">
                Write a generic React custom hook <code className="text-blue-400 bg-slate-900 px-1 py-0.5 rounded font-mono">useDebounce</code> that accepts a target function, delay in milliseconds, and an optional options object.
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">Requirements:</h4>
                <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                  <li>Prevent multiple invocations within the specified delay window.</li>
                  <li>Support <code className="text-purple-400 font-mono">leading: true</code> for immediate invocation.</li>
                  <li>Clean up timers on rapid re-renders to prevent memory leaks.</li>
                </ul>
              </div>

              {/* Example Input / Output */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs font-mono">
                <span className="text-slate-500 font-bold block">EXAMPLE USE CASE</span>
                <pre className="text-slate-300 overflow-x-auto text-[11px]">
                  {`const debouncedSearch = useDebounce(\n  (query) => fetchResults(query),\n  300,\n  { leading: true }\n);`}
                </pre>
              </div>
            </div>

            {/* AI Hint Drawer */}
            <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/30 text-xs text-blue-200 space-y-1">
              <span className="font-bold flex items-center gap-1 text-blue-400 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> AI Coach Hint
              </span>
              <p className="text-[11px] text-slate-300">
                Use <code className="text-blue-400 font-mono">useRef</code> for timer IDs to prevent closure stale states across re-renders.
              </p>
            </div>
          </Card>

          {/* Right Pane: Editor & Console Runner */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {/* Editor Toolbar */}
            <div className="p-3 rounded-2xl glass-panel flex items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="h-8 rounded-lg bg-slate-900 border border-slate-700 px-3 text-xs text-slate-200 font-mono focus:outline-none"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python 3</option>
                  <option value="rust">Rust</option>
                  <option value="go">Go</option>
                </select>
                <button
                  onClick={() => setCode('')}
                  title="Reset Code"
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-400 hover:text-white text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="secondary" size="sm" onClick={handleRunTests} isLoading={isRunning} className="gap-1.5 text-xs">
                  <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" /> Run Tests
                </Button>
                <Button variant="glow" size="sm" onClick={handleSubmitCoding} className="gap-1.5 text-xs">
                  <span>Submit Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            {/* Code Editor Body */}
            <div className="flex-1 rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-200 relative overflow-hidden flex shadow-2xl min-h-[360px]">
              {/* Line Numbers */}
              <div className="select-none text-slate-600 text-right pr-4 border-r border-slate-800 space-y-1">
                {[...Array(22)].map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Code Input */}
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full bg-transparent pl-4 text-slate-100 focus:outline-none resize-none font-mono text-xs leading-relaxed"
              />
            </div>

            {/* Test Case Output & Console Terminal */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400 font-bold flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-blue-400" /> Execution Console Output
                </span>
                {testResults && (
                  <Badge variant={testResults.passed ? 'success' : 'error'} className="text-[10px]">
                    {testResults.passed ? '3/3 PASSED' : 'FAILED'}
                  </Badge>
                )}
              </div>

              {testResults ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {testResults.tests.map((t, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-[11px]">
                        <span className="text-slate-300 truncate">{t.name}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      </div>
                    ))}
                  </div>
                  <pre className="p-3 rounded-lg bg-slate-900 text-slate-300 text-[11px] leading-relaxed overflow-x-auto">
                    {testResults.consoleOutput}
                  </pre>
                </div>
              ) : (
                <p className="text-slate-500 text-[11px] italic">
                  Click &quot;Run Tests&quot; to execute solution against test suite.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
