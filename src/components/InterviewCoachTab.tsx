import { useEffect, useState } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Square,
  Send,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Award,
} from 'lucide-react';
import type { InterviewTrackId, InterviewTurnRecord, Medium } from '../types.ts';
import { MarkdownRenderer } from './MarkdownRenderer.tsx';

interface InterviewCoachTabProps {
  medium: Medium;
}

interface TrackOption {
  id: InterviewTrackId;
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  placeholder: { en: string; hi: string };
}

const INTERVIEW_TRACKS: TrackOption[] = [
  {
    id: 'btech',
    title: { en: 'BTech Placement', hi: 'BTech प्लेसमेंट' },
    subtitle: {
      en: 'Core Engineering, Projects & HR',
      hi: 'कोर इंजीनियरिंग, प्रोजेक्ट व HR',
    },
    placeholder: {
      en: 'e.g. CSE / Mechanical / Final-year project',
      hi: 'जैसे: CSE / मैकेनिकल / फाइनल ईयर प्रोजेक्ट',
    },
  },
  {
    id: 'software',
    title: { en: 'Software Engineer', hi: 'सॉफ्टवेयर इंजीनियर' },
    subtitle: {
      en: 'DSA, DBMS, OS & System Design',
      hi: 'DSA, DBMS, OS व सिस्टम डिज़ाइन',
    },
    placeholder: {
      en: 'e.g. Java/React Backend, Arrays & Trees',
      hi: 'जैसे: Java/React बैकएंड, डेटा स्ट्रक्चर',
    },
  },
  {
    id: 'data_analyst',
    title: { en: 'Data Analyst', hi: 'डेटा एनालिस्ट' },
    subtitle: {
      en: 'SQL, Python, Excel & Case Studies',
      hi: 'SQL, Python, Excel व केस स्टडी',
    },
    placeholder: {
      en: 'e.g. SQL Joins, Power BI, Business Metrics',
      hi: 'जैसे: SQL Joins, Power BI, बिज़नेस केस',
    },
  },
  {
    id: 'airforce',
    title: { en: 'Indian Airforce (SSB)', hi: 'भारतीय वायु सेना (SSB)' },
    subtitle: {
      en: 'PIQ, SRT, OLQs & AFCAT Officer Panel',
      hi: 'PIQ, SRT, OLQs व AFCAT ऑफिसर पैनल',
    },
    placeholder: {
      en: 'e.g. AFCAT Flying Branch / Agniveer Vayu',
      hi: 'जैसे: AFCAT फ्लाइंग ब्रांच / अग्निवीर वायु',
    },
  },
];

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function InterviewCoachTab({ medium }: InterviewCoachTabProps) {
  const [selectedTrack, setSelectedTrack] = useState<InterviewTrackId>('btech');
  const [focusTopic, setFocusTopic] = useState('');

  const [sessionActive, setSessionActive] = useState(false);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentTopicTag, setCurrentTopicTag] = useState('');
  const [answerDraft, setAnswerDraft] = useState('');

  const [pendingNextQuestion, setPendingNextQuestion] = useState('');
  const [pendingNextTag, setPendingNextTag] = useState('');
  const [latestEvaluation, setLatestEvaluation] = useState<InterviewTurnRecord | null>(null);
  const [completedTurns, setCompletedTurns] = useState<InterviewTurnRecord[]>([]);
  const [overallSummary, setOverallSummary] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const currentTrackObj =
    INTERVIEW_TRACKS.find((t) => t.id === selectedTrack) || INTERVIEW_TRACKS[0];

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [questionNumber, sessionActive]);

  function speakText(text: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = medium === 'hi' ? 'hi-IN' : 'en-IN';
    u.rate = 0.96;
    u.onend = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  function handleVoiceInput() {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      setError(
        medium === 'hi'
          ? 'इस ब्राउज़र में माइक डिक्टेशन उपलब्ध नहीं है — कृपया उत्तर टाइप करें।'
          : 'Voice dictation is not available in this browser — please type your answer.'
      );
      return;
    }
    setError('');
    const recognition = new Rec();
    recognition.lang = medium === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.continuous = false;
    setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      if (transcript) {
        setAnswerDraft((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  }

  async function startInterview() {
    setLoading(true);
    setError('');
    setCompletedTurns([]);
    setLatestEvaluation(null);
    setPendingNextQuestion('');
    setPendingNextTag('');
    setOverallSummary('');
    setIsFinished(false);
    setAnswerDraft('');
    setQuestionNumber(1);

    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'start',
          track: selectedTrack,
          medium,
          questionNumber: 1,
          focusTopic: focusTopic.trim(),
        }),
      });
      const data = (await res.json()) as {
        question?: string;
        topicTag?: string;
        error?: string;
      };
      if (!res.ok || !data.question) {
        throw new Error(data.error || 'Could not start AI interview.');
      }
      setCurrentQuestion(data.question);
      setCurrentTopicTag(data.topicTag || 'Round 1');
      setSessionActive(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI Interview Coach.');
    } finally {
      setLoading(false);
    }
  }

  async function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (!answerDraft.trim() || loading) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate',
          track: selectedTrack,
          medium,
          questionNumber,
          currentQuestion,
          userAnswer: answerDraft.trim(),
          focusTopic: focusTopic.trim(),
          previousQA: completedTurns.map((t) => ({
            question: t.question,
            answer: t.answer,
            score: t.score,
          })),
        }),
      });

      const data = (await res.json()) as {
        score?: number;
        feedback?: string;
        idealAnswerTip?: string;
        nextQuestion?: string;
        nextTopicTag?: string;
        overallSummary?: string;
        error?: string;
      };

      if (!res.ok || typeof data.score !== 'number') {
        throw new Error(data.error || 'Failed to evaluate answer.');
      }

      const record: InterviewTurnRecord = {
        questionNumber,
        topicTag: currentTopicTag,
        question: currentQuestion,
        answer: answerDraft.trim(),
        score: data.score,
        feedback: data.feedback || '',
        idealAnswerTip: data.idealAnswerTip || '',
      };

      setCompletedTurns((prev) => [...prev, record]);
      setLatestEvaluation(record);

      if (questionNumber >= 5) {
        setOverallSummary(data.overallSummary || '');
        setIsFinished(true);
      } else {
        setPendingNextQuestion(data.nextQuestion || '');
        setPendingNextTag(data.nextTopicTag || `Round ${questionNumber + 1}`);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to evaluate answer.');
    } finally {
      setLoading(false);
    }
  }

  function advanceToNextQuestion() {
    if (!pendingNextQuestion) return;
    setQuestionNumber((n) => n + 1);
    setCurrentQuestion(pendingNextQuestion);
    setCurrentTopicTag(pendingNextTag);
    setPendingNextQuestion('');
    setPendingNextTag('');
    setLatestEvaluation(null);
    setAnswerDraft('');
    setError('');
  }

  function resetSession() {
    setSessionActive(false);
    setCompletedTurns([]);
    setLatestEvaluation(null);
    setPendingNextQuestion('');
    setPendingNextTag('');
    setOverallSummary('');
    setIsFinished(false);
    setAnswerDraft('');
    setError('');
  }

  const totalScore = completedTurns.reduce((sum, t) => sum + t.score, 0);
  const avgOutOfTen =
    completedTurns.length > 0 ? (totalScore / completedTurns.length).toFixed(1) : '0.0';

  if (!sessionActive) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="max-w-3xl">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#312e81] dark:text-white">
              🎤 {medium === 'hi' ? 'AI इंटरव्यू और SSB कोच' : 'AI Interview & SSB Coach'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {medium === 'hi'
                ? 'अपना करियर पथ चुनें — AI पैनल एक-एक करके 5 असली इंटरव्यू/SSB प्रश्न पूछेगा और हर उत्तर पर तुरंत 10 में से स्कोर व सुधार सुझाव देगा।'
                : 'Pick your path — an AI panelist asks 5 real interview or SSB questions one by one and gives instant feedback plus a score out of 10.'}
            </p>
          </div>

          {/* 4 Path Selection Cards */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INTERVIEW_TRACKS.map((track) => {
              const active = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#312e81] bg-[#312e81] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-[#312e81] dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:hover:border-emerald-500'
                  }`}
                >
                  <div className="font-display text-base font-bold">{track.title[medium]}</div>
                  <div
                    className={`mt-1 text-xs ${
                      active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {track.subtitle[medium]}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
            <div className="flex-1">
              <label
                htmlFor="interview-focus"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {medium === 'hi'
                  ? 'ब्रांच या फोकस विषय (वैकल्पिक)'
                  : 'Branch or Focus Topic (Optional)'}
              </label>
              <input
                id="interview-focus"
                type="text"
                value={focusTopic}
                onChange={(e) => setFocusTopic(e.target.value)}
                placeholder={currentTrackObj.placeholder[medium]}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#312e81] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={startInterview}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#10b981] px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-600 disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
              <span>
                {loading
                  ? medium === 'hi'
                    ? 'इंटरव्यू शुरू हो रहा है...'
                    : 'Starting Panel...'
                  : medium === 'hi'
                  ? '5-प्रश्न इंटरव्यू शुरू करें'
                  : 'Start 5-Question Interview'}
              </span>
            </button>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#10b981]">
            {currentTrackObj.title[medium]} ·{' '}
            {medium === 'hi' ? `प्रश्न ${questionNumber} / 5` : `Question ${questionNumber} of 5`}
          </p>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            🎤 {medium === 'hi' ? 'लाइव AI इंटरव्यू व SSB सत्र' : 'Live AI Interview & SSB Session'}
          </h1>
        </div>

        <button
          type="button"
          onClick={resetSession}
          className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{medium === 'hi' ? 'ट्रैक बदलें' : 'Change Track'}</span>
        </button>
      </div>

      {/* 5-Step Progress Indicator */}
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((step) => {
          const done = completedTurns.find((t) => t.questionNumber === step);
          const active = !isFinished && questionNumber === step;
          return (
            <div
              key={step}
              className={`rounded-lg border px-2.5 py-2 text-center text-xs font-semibold font-mono-tabular ${
                done
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : active
                  ? 'border-[#312e81] bg-[#312e81] text-white'
                  : 'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              Q{step} {done ? `· ${done.score}/10` : ''}
            </div>
          );
        })}
      </div>

      {!isFinished ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          {/* Interviewer Question Box */}
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-[#312e81] dark:text-indigo-300">
                {medium === 'hi' ? 'पैनलिस्ट का प्रश्न' : 'Interviewer Question'} · {currentTopicTag}
              </span>
              <button
                type="button"
                onClick={() => speakText(currentQuestion)}
                className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-[#312e81] hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-200 cursor-pointer"
              >
                {isSpeaking ? <Square className="h-3 w-3" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{isSpeaking ? (medium === 'hi' ? 'रोकें' : 'Stop') : (medium === 'hi' ? 'सुनें' : 'Listen')}</span>
              </button>
            </div>
            <p className="mt-2.5 text-base font-semibold leading-relaxed text-slate-900 dark:text-white">
              {currentQuestion}
            </p>
          </div>

          {/* Answer Input (Hidden once current question is evaluated until advancing) */}
          {!latestEvaluation ? (
            <form onSubmit={submitAnswer} className="space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="interview-answer"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  {medium === 'hi' ? 'आपका उत्तर' : 'Your Answer'}
                </label>
                <button
                  type="button"
                  onClick={handleVoiceInput}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    isListening
                      ? 'border-red-400 bg-red-50 text-red-700'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                  }`}
                >
                  {isListening ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  <span>
                    {isListening
                      ? medium === 'hi'
                        ? 'सुन रहा है...'
                        : 'Listening...'
                      : medium === 'hi'
                      ? 'बोलकर लिखें'
                      : 'Voice Input'}
                  </span>
                </button>
              </div>

              <textarea
                id="interview-answer"
                rows={4}
                value={answerDraft}
                onChange={(e) => setAnswerDraft(e.target.value)}
                placeholder={
                  medium === 'hi'
                    ? 'अपना उत्तर विस्तार से लिखें (उदाहरण, लॉजिक या अनुभव सहित)...'
                    : 'Write your structured answer here (include examples, steps, or reasoning)...'
                }
                className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 focus:border-[#312e81] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !answerDraft.trim()}
                  className="flex items-center gap-2 rounded-xl bg-[#312e81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>
                    {loading
                      ? medium === 'hi'
                        ? 'मूल्यांकन हो रहा है...'
                        : 'Evaluating Answer...'
                      : medium === 'hi'
                      ? 'उत्तर सबमिट करें व स्कोर देखें'
                      : 'Submit Answer & Get Score'}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            /* Instant Score & Feedback Card */
            <div className="space-y-4 rounded-xl border-2 border-[#10b981]/50 bg-emerald-50/40 p-5 dark:border-emerald-800 dark:bg-emerald-950/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#10b981]" />
                  <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {medium === 'hi' ? 'तत्काल AI फीडबैक' : 'Instant AI Evaluation'}
                  </span>
                </div>
                <span className="rounded-lg bg-[#312e81] px-3.5 py-1.5 font-mono-tabular text-sm font-bold text-white">
                  {medium === 'hi' ? 'स्कोर:' : 'Score:'} {latestEvaluation.score}/10
                </span>
              </div>

              <div className="space-y-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                <strong className="text-slate-900 dark:text-white">
                  {medium === 'hi' ? 'फीडबैक:' : 'Feedback:'}
                </strong>
                <MarkdownRenderer content={latestEvaluation.feedback} variant="chat" />
              </div>

              <div className="rounded-lg border border-emerald-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-emerald-900/50 dark:bg-slate-900 dark:text-slate-300 space-y-1">
                <strong className="text-[#10b981]">
                  {medium === 'hi' ? 'आदर्श उत्तर टिप:' : 'Ideal Answer Tip:'}
                </strong>
                <MarkdownRenderer content={latestEvaluation.idealAnswerTip} variant="chat" />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={advanceToNextQuestion}
                  className="flex items-center gap-2 rounded-xl bg-[#10b981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                >
                  <span>
                    {medium === 'hi'
                      ? `अगला प्रश्न (Q${questionNumber + 1}/5)`
                      : `Next Question (Q${questionNumber + 1}/5)`}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </section>
      ) : (
        /* Final 5-Question Scorecard Summary */
        <section className="rounded-2xl border-2 border-[#312e81] bg-white p-6 space-y-6 dark:border-emerald-600 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {medium === 'hi' ? '5-प्रश्न इंटरव्यू रिपोर्ट' : '5-Question Interview Scorecard'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {currentTrackObj.title[medium]}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="font-mono-tabular text-3xl font-bold text-[#10b981]">
                {avgOutOfTen}/10
              </div>
              <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                {medium === 'hi' ? 'कुल:' : 'Total:'} {totalScore}/50
              </div>
            </div>
          </div>

          {overallSummary && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 text-sm leading-relaxed text-[#312e81] dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-indigo-200 space-y-1">
              <strong className="block text-xs uppercase tracking-wide">
                {medium === 'hi' ? 'पैनल सारांश' : 'Panelist Overall Summary'}
              </strong>
              <MarkdownRenderer content={overallSummary} variant="chat" />
            </div>
          )}

          <div className="space-y-3">
            {completedTurns.map((turn) => (
              <div
                key={turn.questionNumber}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#312e81] dark:text-emerald-400">
                    Q{turn.questionNumber} · {turn.topicTag}
                  </span>
                  <span className="font-mono-tabular text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {turn.score}/10
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{turn.question}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  <strong>{medium === 'hi' ? 'आपका उत्तर:' : 'Your Answer:'}</strong> {turn.answer}
                </p>
                <div className="text-xs text-slate-700 dark:text-slate-200 space-y-0.5">
                  <strong>{medium === 'hi' ? 'फीडबैक:' : 'Feedback:'}</strong>
                  <MarkdownRenderer content={turn.feedback} variant="chat" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startInterview}
              className="rounded-xl bg-[#312e81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 cursor-pointer"
            >
              {medium === 'hi' ? 'नया इंटरव्यू शुरू करें' : 'Start Another Mock Interview'}
            </button>
            <button
              type="button"
              onClick={resetSession}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              {medium === 'hi' ? 'ट्रैक चुनें' : 'Choose Another Track'}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
