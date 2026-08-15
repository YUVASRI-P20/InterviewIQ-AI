'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileUp,
  Upload,
  CheckCircle2,
  FileText,
  ArrowRight,
  Sparkles,
  Cpu,
  Trash2,
  Check,
  Plus,
  Layers,
  Award,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { useResumeStore } from '@/store/useResumeStore';
import { apiClient } from '@/services/apiClient';

export default function ResumeUploadPage() {
  const router = useRouter();
  const {
    resumes,
    activeResumeId,
    currentAnalysis,
    setActiveResume,
    deleteResume,
    parseAndSetResume,
    resetToSample,
  } = useResumeStore();

  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleProcessFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleProcessFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setIsUploading(true);
    setUploadProgress(20);

    // Extract text client-side
    let extractedText = '';
    try {
      if (selectedFile.type.includes('text') || selectedFile.name.endsWith('.txt')) {
        extractedText = await selectedFile.text();
      } else {
        const arrayBuffer = await selectedFile.arrayBuffer();
        const bytes = new Uint8Array(arrayBuffer);
        let str = '';
        for (let i = 0; i < Math.min(bytes.length, 50000); i++) {
          const charCode = bytes[i];
          if ((charCode >= 32 && charCode <= 126) || charCode === 10 || charCode === 13) {
            str += String.fromCharCode(charCode);
          }
        }
        extractedText = str;
      }
    } catch {
      extractedText = selectedFile.name;
    }

    setUploadProgress(60);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      await apiClient.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    } catch {
      // Handled by resilient client store
    }

    setUploadProgress(90);

    // Parse and append to reactive store
    await parseAndSetResume(selectedFile, extractedText);

    setUploadProgress(100);
    setIsUploading(false);
    setIsComplete(true);
  };

  return (
    <div className="flex-1 space-y-6 pb-12">
      <DashboardHeader
        title="Resume Skill Parser & Multi-Resume Library"
        subtitle="Upload and manage multiple technical resumes (PDF, DOCX, TXT) for instant AI skill extraction and ATS role match auditing."
      />

      <main className="p-6 max-w-5xl mx-auto space-y-8">
        {/* Upload Card */}
        <Card className="glass-panel p-8 space-y-6 bg-slate-900/90 border-slate-800 shadow-2xl">
          <div className="text-center space-y-2">
            <Badge variant="primary" className="mb-2 font-mono text-xs">
              AI NLP EXTRACTOR & MULTI-RESUME SUPPORT
            </Badge>
            <h2 className="text-2xl font-bold text-white">Upload A Technical Resume</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Upload any PDF, DOCX, or text resume. InterviewIQ parses your technical competencies, audits project claims, and recommends custom interview topics.
            </p>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all flex flex-col items-center justify-center space-y-4 ${
              dragActive
                ? 'border-blue-500 bg-blue-950/20 scale-[1.01]'
                : 'border-slate-700/80 bg-slate-950/40 hover:border-slate-600'
            }`}
          >
            <div className="h-16 w-16 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <FileUp className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-semibold text-white">
                Drag &amp; Drop your resume here, or{' '}
                <label
                  htmlFor="resume-file-input"
                  className="text-blue-400 hover:text-blue-300 cursor-pointer font-bold underline"
                >
                  browse file
                </label>
              </h3>
              <p className="text-xs text-slate-400 font-mono">PDF, DOCX, TXT up to 10MB</p>
            </div>

            <input
              id="resume-file-input"
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileChange}
              className="hidden"
            />

            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById('resume-file-input')?.click()}
              className="mt-2 text-xs font-mono gap-2"
            >
              <Plus className="w-3.5 h-3.5" /> Select Resume File
            </Button>
          </div>

          {/* Uploading Progress */}
          {isUploading && (
            <div className="space-y-2 p-4 rounded-xl bg-slate-950 border border-slate-800 animate-pulse">
              <div className="flex justify-between text-xs text-slate-300 font-mono">
                <span>Analyzing &amp; Auditing Skills...</span>
                <span>{uploadProgress}%</span>
              </div>
              <ProgressBar progress={uploadProgress} color="blue" />
            </div>
          )}

          {/* Upload Complete Banner */}
          {isComplete && (
            <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">Resume Successfully Parsed!</h4>
                  <p className="text-xs text-slate-300 font-mono">File: {file?.name}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-400">Detected Role Match:</span>
                  <span className="font-bold text-blue-400 ml-2">
                    {currentAnalysis.matchPercentage}% Suitability
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">Extracted Skills:</span>
                  <span className="font-bold text-emerald-400 ml-2">
                    {currentAnalysis.extractedSkills.length} Verified
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  variant="glow"
                  size="md"
                  onClick={() => router.push('/dashboard/resume-analysis')}
                  className="gap-2 text-xs font-mono shadow-xl"
                >
                  <span>View Deep Resume Skill Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => router.push('/dashboard/interview-setup')}
                  className="gap-2 text-xs font-mono"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Launch Tailored AI Interview</span>
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Uploaded Resumes Library */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-400" />
                <span>Your Uploaded Resumes Library ({resumes.length})</span>
              </h3>
              <p className="text-xs text-slate-400">
                You can upload multiple resumes and switch between them to target specific roles or personas.
              </p>
            </div>

            <Button variant="outline" size="sm" onClick={resetToSample} className="text-xs font-mono">
              Reset Sample Resumes
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {resumes.map((res) => {
              const isActive = res.id === activeResumeId;
              return (
                <Card
                  key={res.id}
                  className={`p-5 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                    isActive
                      ? 'bg-slate-900 border-blue-500/80 ring-2 ring-blue-500/20 shadow-xl'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-blue-600/20 border border-blue-500/40 text-blue-400'
                          : 'bg-slate-900 border border-slate-800 text-slate-400'
                      }`}
                    >
                      <FileText className="w-6 h-6" />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center flex-wrap gap-2">
                        <h4 className="text-sm font-bold text-white">{res.fileName}</h4>
                        {isActive && (
                          <span className="px-2 py-0.5 rounded-md bg-blue-600/20 border border-blue-500/40 text-blue-400 text-[10px] font-mono font-bold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Active Target
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold">
                          {res.matchPercentage}% Match
                        </span>
                      </div>

                      <div className="flex items-center flex-wrap gap-1.5">
                        {res.extractedSkills.slice(0, 6).map((skill) => (
                          <span
                            key={skill.name}
                            className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                          >
                            {skill.name}
                          </span>
                        ))}
                        {res.extractedSkills.length > 6 && (
                          <span className="text-[10px] font-mono text-slate-500">
                            +{res.extractedSkills.length - 6} more
                          </span>
                        )}
                      </div>

                      <span className="text-[11px] text-slate-500 font-mono block">
                        Uploaded &amp; Parsed: {res.parsedAt}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
                    {!isActive ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveResume(res.id)}
                        className="text-xs font-mono"
                      >
                        Set as Active
                      </Button>
                    ) : null}

                    <Button
                      variant="glow"
                      size="sm"
                      onClick={() => {
                        setActiveResume(res.id);
                        router.push('/dashboard/resume-analysis');
                      }}
                      className="text-xs font-mono"
                    >
                      View Analysis &rarr;
                    </Button>

                    {resumes.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteResume(res.id)}
                        className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition-colors"
                        title="Delete Resume"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
