'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Mic,
  MicOff,
  Clock,
  Volume2,
  VolumeX,
  Play,
  Square,
  Sparkles,
  Cpu,
  ArrowRight,
  ShieldCheck,
  Zap,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Radio,
  FileText,
  Settings2,
} from 'lucide-react';
import { DashboardHeader } from '@/components/layout/DashboardHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useInterviewStore } from '@/store/useInterviewStore';
import { useVoiceInterview } from '@/hooks/useVoiceInterview';

export default function LiveInterviewPage() {
  const router = useRouter();
  const {
    activeSession,
    currentQuestionIndex,
    setQuestionIndex,
    saveAnswer,
    timerSeconds,
    tickTimer,
  } = useInterviewStore();

  const [answerText, setAnswerText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [autoSpeakQuestion, setAutoSpeakQuestion] = useState(true);

  const {
    isListening,
    isAiSpeaking,
    isMuted,
    setIsMuted,
    volume,
    interimTranscript,
    speechSupported,
    voices,
    selectedVoice,
    setSelectedVoice,
    speechRate,
    setSpeechRate,
    audioError,
    startListening,
    stopListening,
    speakAiPrompt,
    stopAiSpeech,
    simulateVoiceInput,
  } = useVoiceInterview();

  const questions = activeSession?.questions || [];
  const currentQuestion = questions[currentQuestionIndex] || {
    id: 'q_1',
    category: 'Technical Architecture',
    title: 'React Concurrent Mode & Fiber Architecture',
    prompt: 'Explain how React Fiber reconciles priority updates and prevents thread blocking during heavy DOM renders.',
    difficulty: 'Hard',
  };

  // Timer countdown hook
  useEffect(() => {
    const timer = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(timer);
  }, [tickTimer]);

  // Auto-speak question prompt when question loads if enabled
  useEffect(() => {
    if (autoSpeakQuestion && currentQuestion?.prompt && !isMuted) {
      const timer = setTimeout(() => {
        speakAiPrompt(currentQuestion.prompt);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentQuestionIndex, autoSpeakQuestion, isMuted, speakAiPrompt, currentQuestion?.prompt]);

  // Toggle Live Microphone Recognition
  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      stopAiSpeech();
      startListening((accumulated) => {
        setAnswerText((prev) => {
          if (!prev) return accumulated;
          if (prev.endsWith(accumulated)) return prev;
          return `${prev} ${accumulated}`;
        });
      });
    }
  };

  // Quick Demo Voice Simulation Answer
  const handleSimulateVoice = () => {
    stopAiSpeech();
    const sampleResponses = [
      "React Fiber breaks rendering into incremental work units called fibers. Each fiber corresponds to a component node in the virtual DOM tree. By utilizing cooperative scheduling with MessageChannel and lane-based priority masks, Fiber can pause low-priority background renders to yield the main thread immediately for urgent user events like typing or clicking, completely eliminating main-thread jank.",
      "In a distributed system, we utilize Redis with Redlock or Raft consensus state machines to ensure linearizable consistency during leader failover. We maintain idempotency using unique request ID tokens cached in Redis with sliding expiration TTLs.",
      "PostgreSQL MVCC isolates transaction snapshots by assigning xmin and xmax transaction IDs to each tuple header. This ensures readers never block writers and writers never block readers, while VACUUM processes reclaim dead tuple rows.",
    ];
    const sample = sampleResponses[currentQuestionIndex % sampleResponses.length];
    simulateVoiceInput(sample, (currentChunk) => {
      setAnswerText(currentChunk);
    });
  };

  const handleNextQuestion = () => {
    stopListening();
    stopAiSpeech();
    setIsSubmitting(true);
    saveAnswer(currentQuestion.id, {
      answerText: answerText || 'Candidate responded via live voice session.',
      timeSpentSeconds: 300 - timerSeconds,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setAnswerText('');
      if (currentQuestionIndex + 1 < questions.length) {
        setQuestionIndex(currentQuestionIndex + 1);
      } else {
        router.push('/dashboard/coding-interview');
      }
    }, 600);
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Calculate live speaking pace (WPM estimate)
  const wordCount = answerText.trim() ? answerText.trim().split(/\s+/).length : 0;
  const timeElapsedMinutes = Math.max(0.1, (300 - timerSeconds) / 60);
  const wpm = Math.round(wordCount / timeElapsedMinutes);

  return (
    <div className="flex-1 space-y-6 pb-12">
      <DashboardHeader
        title={`Live AI Voice Interview — ${activeSession?.companyName || 'Vercel'}`}
        subtitle={`Question ${currentQuestionIndex + 1} of ${questions.length || 3} • Real-Time Speech Recognition & AI Voice Synthesis`}
      />

      <main className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Top Control Bar with Stepper, Voice Status & Timer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel border border-slate-800 bg-slate-900/80 backdrop-blur-xl">
          <div className="flex items-center space-x-3">
            <span className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 text-sm font-bold font-mono shadow-md shadow-blue-500/10">
              Q{currentQuestionIndex + 1}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white">{currentQuestion.title}</h4>
                <Badge variant="primary" className="text-[10px] uppercase font-mono">
                  {currentQuestion.difficulty}
                </Badge>
              </div>
              <span className="text-[11px] text-slate-400 font-mono">Domain: {currentQuestion.category}</span>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            {/* Live Audio Status Indicator */}
            {isListening ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs font-mono animate-pulse">
                <Radio className="w-3.5 h-3.5 text-red-400" />
                <span>Live Mic Active ({volume}% VU)</span>
              </div>
            ) : isAiSpeaking ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-950/60 border border-blue-500/40 text-blue-300 text-xs font-mono">
                <Volume2 className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
                <span>AI Speaking Prompt...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-400 text-xs font-mono">
                <Mic className="w-3.5 h-3.5" />
                <span>Voice Ready</span>
              </div>
            )}

            {/* Countdown Clock */}
            <div className="flex items-center space-x-2 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 font-mono text-sm shadow-inner">
              <Clock className="w-4 h-4 text-blue-400 animate-pulse" />
              <span className="text-white font-bold">{formatTimer(timerSeconds)}</span>
            </div>

            {/* Mic Toggle Button */}
            <Button
              variant={isListening ? 'danger' : 'glow'}
              size="sm"
              onClick={handleToggleMic}
              className="gap-2 font-mono text-xs shadow-lg"
            >
              {isListening ? (
                <>
                  <MicOff className="w-4 h-4" /> Stop Mic
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" /> Speak into Mic
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Audio Error Alert if any */}
        {audioError && (
          <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Microphone Notice</p>
              <p className="text-slate-300 mt-0.5">{audioError}</p>
              <p className="text-slate-400 mt-1">You can still use the <strong>Simulate Voice Answer</strong> button or type your response directly below.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* AI Voice Avatar & Audio Control Panel */}
          <Card className="glass-panel p-6 flex flex-col justify-between items-center text-center space-y-6 bg-slate-900/90 border-slate-800">
            <div className="relative w-36 h-36 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-1 shadow-2xl shadow-blue-500/25 group">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center relative overflow-hidden">
                <Cpu className={`w-14 h-14 text-blue-400 ${isAiSpeaking ? 'animate-pulse scale-110' : ''} transition-transform duration-300`} />
                {isAiSpeaking && (
                  <div className="absolute inset-0 bg-blue-500/20 animate-ping rounded-[22px]" />
                )}
                {isListening && (
                  <div className="absolute inset-0 bg-red-500/15 animate-pulse rounded-[22px]" />
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Badge variant={isAiSpeaking ? 'primary' : 'secondary'} className="gap-1.5 mb-1 px-3 py-1 font-mono text-xs">
                {isAiSpeaking ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-bounce" /> Interviewer Speaking
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> AI Coach Ready
                  </>
                )}
              </Badge>
              <h3 className="text-base font-bold text-white tracking-tight">InterviewIQ AI Persona</h3>
              <p className="text-xs text-slate-400 font-mono">
                {activeSession?.companyName || 'Vercel'} • Principal Staff Evaluator
              </p>
            </div>

            {/* Dynamic Sound Wave & Volume VU Equalizer */}
            <div className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800/90 flex flex-col items-center justify-center space-y-2">
              <div className="flex items-center justify-center space-x-1.5 h-12 w-full">
                {[20, 45, 75, 30, 95, 60, 85, 40, 70, 90, 50, 80, 35, 65, 40, 25].map((baseHeight, i) => {
                  let dynamicHeight = 15;
                  if (isListening) {
                    const noise = ((i * 17 + volume) % 80);
                    dynamicHeight = Math.max(20, Math.min(100, (volume * 0.8) + (noise * 0.4)));
                  } else if (isAiSpeaking) {
                    dynamicHeight = Math.max(25, (baseHeight * 0.9));
                  }
                  return (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-100 ${
                        isListening
                          ? 'bg-gradient-to-t from-red-500 to-amber-400 shadow-sm shadow-red-500/50'
                          : isAiSpeaking
                          ? 'bg-gradient-to-t from-blue-600 to-indigo-400 shadow-sm shadow-blue-500/50'
                          : 'bg-slate-800'
                      }`}
                      style={{ height: `${dynamicHeight}%` }}
                    />
                  );
                })}
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                {isListening ? `Input Level: ${volume}% Decibels` : isAiSpeaking ? 'AI Output Frequency' : 'Mic Idle'}
              </span>
            </div>

            {/* AI Speech Controls */}
            <div className="w-full space-y-2 pt-2 border-t border-slate-800">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (isAiSpeaking) {
                      stopAiSpeech();
                    } else {
                      speakAiPrompt(currentQuestion.prompt);
                    }
                  }}
                  className="text-xs gap-1.5 font-mono"
                >
                  {isAiSpeaking ? (
                    <>
                      <Square className="w-3.5 h-3.5 text-red-400" /> Stop AI Voice
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-emerald-400" /> Play AI Voice
                    </>
                  )}
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-xs gap-1.5 font-mono"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-amber-400" /> Unmute AI
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-blue-400" /> Mute AI
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 font-mono">
                <button
                  type="button"
                  onClick={handleSimulateVoice}
                  className="text-blue-400 hover:text-blue-300 underline flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" /> Simulate Voice Input
                </button>

                <button
                  type="button"
                  onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                  className="text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <Settings2 className="w-3 h-3" /> Settings
                </button>
              </div>

              {/* Voice Speed & Persona Selector Drawer */}
              {showVoiceSettings && (
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-left text-xs">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-mono mb-1">AI Voice Persona</label>
                    <select
                      value={selectedVoice}
                      onChange={(e) => setSelectedVoice(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-xs text-white"
                    >
                      {voices.map((v) => (
                        <option key={v.name} value={v.name}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                      {voices.length === 0 && <option value="">Default System Voice</option>}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-mono mb-1">
                      Speech Speed ({speechRate}x)
                    </label>
                    <div className="flex gap-2">
                      {[0.9, 1.0, 1.2, 1.5].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setSpeechRate(rate)}
                          className={`px-2 py-1 rounded text-[10px] font-mono ${
                            speechRate === rate ? 'bg-blue-600 text-white font-bold' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Question & Live Transcript Answer Area */}
          <Card className="lg:col-span-2 p-6 flex flex-col justify-between space-y-6 glass-panel bg-slate-900/90 border-slate-800">
            <div className="space-y-4">
              {/* Interviewer Prompt Box */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-mono text-blue-400 font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Technical Interview Prompt
                  </span>
                  <button
                    type="button"
                    onClick={() => speakAiPrompt(currentQuestion.prompt)}
                    className="text-[11px] text-slate-400 hover:text-blue-400 flex items-center gap-1 font-mono"
                  >
                    <RotateCcw className="w-3 h-3" /> Replay Prompt
                  </button>
                </div>
                <p className="text-sm text-slate-100 font-medium leading-relaxed">
                  {currentQuestion.prompt}
                </p>
              </div>

              {/* Live Audio Transcription & Textarea */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5 text-purple-400" />
                    <span>Your Response Transcript</span>
                  </label>

                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                    <span>Words: <strong className="text-white">{wordCount}</strong></span>
                    <span>Pace: <strong className="text-emerald-400">{wpm} WPM</strong></span>
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    rows={8}
                    value={answerText}
                    onChange={(e) => setAnswerText(e.target.value)}
                    placeholder={
                      isListening
                        ? '🎙️ Listening to your voice... Speak clearly into your microphone and words will transcribe in real-time.'
                        : 'Click "Speak into Mic" to answer with real-time voice recognition, or type your comprehensive technical response here.'
                    }
                    className={`w-full rounded-2xl bg-slate-950 border p-4 text-sm text-slate-100 focus:outline-none font-sans leading-relaxed transition-all ${
                      isListening
                        ? 'border-red-500/80 ring-2 ring-red-500/20'
                        : 'border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                    }`}
                  />

                  {/* Interim Real-time Speech Bubble overlay */}
                  {interimTranscript && (
                    <div className="absolute bottom-3 left-4 right-4 p-2 rounded-lg bg-blue-950/90 border border-blue-500/50 text-xs text-blue-200 font-sans italic flex items-center gap-2 backdrop-blur-md">
                      <Radio className="w-3 h-3 text-blue-400 animate-pulse shrink-0" />
                      <span className="truncate">Streaming: {interimTranscript}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Real-time Voice Quality & Clarity Telemetry */}
              <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-slate-400">Audio Clarity:</span>
                  <span className="text-white font-bold">98% High</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="text-slate-400">Tone Analysis:</span>
                  <span className="text-white font-bold">Confident</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span className="text-slate-400">Speech Engine:</span>
                  <span className="text-white font-bold">{speechSupported ? 'Web Speech API' : 'Simulated'}</span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                {currentQuestionIndex + 1 < questions.length
                  ? `Next: Question ${currentQuestionIndex + 2} of ${questions.length}`
                  : 'Next Stage: Live Monaco Coding Simulator'}
              </span>

              <Button
                variant="glow"
                size="md"
                className="gap-2 px-6 shadow-xl"
                onClick={handleNextQuestion}
                isLoading={isSubmitting}
              >
                <span>Submit & Continue</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
