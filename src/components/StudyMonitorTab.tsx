import { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  CalendarClock,
  GraduationCap,
  ExternalLink,
  MessageCircle,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { SCHOLARSHIP_GUIDES } from '../data/locationAndBazaar.ts';
import type { ExamCountdown, Medium } from '../types.ts';

interface StudyMonitorTabProps {
  medium: Medium;
  studentName: string;
  selectedDistrict: string;
  selectedCity: string;
  userRankDisplay: string;
  studyMinutesToday: number;
  pomodoroSessions: number;
  onLogPomodoro: (minutes: number) => void;
  countdowns: ExamCountdown[];
  onAddCountdown: (item: ExamCountdown) => void;
  onDeleteCountdown: (id: string) => void;
  quizzesPassed: number;
  completedLecturesCount: number;
  parentPhone: string;
  parentEmail: string;
  onParentPhoneChange: (val: string) => void;
  onParentEmailChange: (val: string) => void;
}

type TimerMode = 25 | 50 | 5;

export function StudyMonitorTab({
  medium,
  studentName,
  selectedDistrict,
  selectedCity,
  userRankDisplay,
  studyMinutesToday,
  pomodoroSessions,
  onLogPomodoro,
  countdowns,
  onAddCountdown,
  onDeleteCountdown,
  quizzesPassed,
  completedLecturesCount,
  parentPhone,
  parentEmail,
  onParentPhoneChange,
  onParentEmailChange,
}: StudyMonitorTabProps) {
  const [mode, setMode] = useState<TimerMode>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionLoggedBanner, setSessionLoggedBanner] = useState(false);

  const [newExamName, setNewExamName] = useState('');
  const [newExamDate, setNewExamDate] = useState('');

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode !== 5) {
            onLogPomodoro(mode);
            setSessionLoggedBanner(true);
          }
          return mode * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running, mode, onLogPomodoro]);

  function switchMode(nextMode: TimerMode) {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(nextMode * 60);
    setSessionLoggedBanner(false);
  }

  function handleAddExam(e: React.FormEvent) {
    e.preventDefault();
    if (!newExamName.trim() || !newExamDate) return;
    onAddCountdown({
      id: `ex-${Date.now()}`,
      name: newExamName.trim(),
      date: newExamDate,
    });
    setNewExamName('');
    setNewExamDate('');
  }

  function daysRemaining(targetDate: string): number {
    const diff = new Date(targetDate).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const nextExam = countdowns[0];
  const nextExamDays = nextExam ? daysRemaining(nextExam.date) : null;

  const reportSummary =
    medium === 'hi'
      ? `PadhaiPath दैनिक प्रगति रिपोर्ट\nछात्र: ${studentName || 'PadhaiPath छात्र'}\nस्थान: ${selectedCity}, ${selectedDistrict} (${userRankDisplay})\nआज का अध्ययन: ${studyMinutesToday} मिनट (${pomodoroSessions} पोमोडोरो सत्र)\nपूर्ण लेक्चर: ${completedLecturesCount}\nउत्तीर्ण क्विज़: ${quizzesPassed}${
          nextExam ? `\nआगामी परीक्षा: ${nextExam.name} (${nextExamDays} दिन शेष)` : ''
        }`
      : `PadhaiPath Daily Study Report\nStudent: ${studentName || 'PadhaiPath Scholar'}\nLocation: ${selectedCity}, ${selectedDistrict} (${userRankDisplay})\nStudy Time Today: ${studyMinutesToday} mins (${pomodoroSessions} Pomodoro sessions)\nLectures Completed: ${completedLecturesCount}\nQuizzes Passed: ${quizzesPassed}${
          nextExam ? `\nNext Exam: ${nextExam.name} (${nextExamDays} days left)` : ''
        }`;

  const cleanWaPhone = parentPhone.replace(/[^0-9]/g, '');
  const waHref = cleanWaPhone
    ? `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(reportSummary)}`
    : `https://wa.me/?text=${encodeURIComponent(reportSummary)}`;

  const mailSubject =
    medium === 'hi'
      ? `PadhaiPath दैनिक अध्ययन रिपोर्ट - ${studentName || 'छात्र'}`
      : `PadhaiPath Study Progress Report - ${studentName || 'Student'}`;
  const mailHref = `mailto:${encodeURIComponent(parentEmail.trim())}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(reportSummary)}`;

  return (
    <div className="space-y-6">
      {/* Top Row: Pomodoro Timer + Exam Countdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Pomodoro Timer */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? '25/50-मिनट पोमोडोरो टाइमर' : '25/50-Min Pomodoro Focus Timer'}
            </h1>
            <span className="text-xs font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
              {studyMinutesToday} min · {pomodoroSessions} {medium === 'hi' ? 'सत्र' : 'sessions'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { m: 25 as TimerMode, label: medium === 'hi' ? '25 मिनट फोकस' : '25 Min Focus' },
                { m: 50 as TimerMode, label: medium === 'hi' ? '50 मिनट डीप स्टडी' : '50 Min Deep Study' },
                { m: 5 as TimerMode, label: medium === 'hi' ? '5 मिनट ब्रेक' : '5 Min Break' },
              ]
            ).map((opt) => (
              <button
                key={opt.m}
                type="button"
                onClick={() => switchMode(opt.m)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === opt.m
                    ? 'bg-[#312e81] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-50 py-8 text-center dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="font-mono-tabular text-5xl sm:text-6xl font-bold tracking-tight text-[#312e81] dark:text-white">
              {mm}:{ss}
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {mode === 5
                ? medium === 'hi' ? 'आराम का समय' : 'Short Recovery Break'
                : medium === 'hi' ? `${mode} मिनट एकाग्र अध्ययन` : `${mode}-Minute Deep Focus Block`}
            </p>
          </div>

          {sessionLoggedBanner && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {medium === 'hi'
                  ? 'अध्ययन सत्र सफलतापूर्वक सेव हो गया!'
                  : 'Focus session logged to your daily monitor!'}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSessionLoggedBanner(false);
                setRunning((prev) => !prev);
              }}
              className="flex items-center gap-2 rounded-lg bg-[#10b981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>
                {running
                  ? medium === 'hi' ? 'रोकें' : 'Pause'
                  : medium === 'hi' ? 'शुरू करें' : 'Start'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(mode * 60);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{medium === 'hi' ? 'रीसेट' : 'Reset'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onLogPomodoro(mode === 5 ? 25 : mode);
                setSessionLoggedBanner(true);
              }}
              className="ml-auto rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-semibold text-[#312e81] hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200 cursor-pointer"
            >
              {medium === 'hi' ? `+${mode === 5 ? 25 : mode} मि. जोड़ें` : `+ Log ${mode === 5 ? 25 : mode}m Session`}
            </button>
          </div>
        </section>

        {/* Exam Countdown */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <CalendarClock className="h-4 w-4 text-[#10b981]" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? 'परीक्षा उल्टी गिनती (Exam Countdown)' : 'Exam Countdown'}
            </h2>
          </div>

          <form onSubmit={handleAddExam} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
            <input
              type="text"
              value={newExamName}
              onChange={(e) => setNewExamName(e.target.value)}
              placeholder={medium === 'hi' ? 'परीक्षा नाम (जैसे DSSSB MTS)' : 'Exam name (e.g. DSSSB MTS)'}
              className="sm:col-span-6 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <input
              type="date"
              value={newExamDate}
              onChange={(e) => setNewExamDate(e.target.value)}
              className="sm:col-span-4 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <button
              type="submit"
              className="sm:col-span-2 flex items-center justify-center gap-1 rounded-lg bg-[#312e81] px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-800 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>{medium === 'hi' ? 'जोड़ें' : 'Add'}</span>
            </button>
          </form>

          <div className="space-y-2.5 max-h-64 overflow-y-auto">
            {countdowns.map((item) => {
              const days = daysRemaining(item.date);
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                      {item.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="font-display text-xl font-bold text-[#312e81] dark:text-emerald-400 font-mono-tabular">
                        {days}
                      </span>
                      <span className="ml-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {medium === 'hi' ? 'दिन शेष' : 'days left'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteCountdown(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-slate-200 hover:text-red-600 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 1-Click Parents Report */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? 'अभिभावक प्रगति रिपोर्ट (1-क्लिक)' : '1-Click Parents Progress Report'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {medium === 'hi'
                ? 'सीधे WhatsApp या Gmail द्वारा माता-पिता को आज की पढ़ाई रिपोर्ट भेजें'
                : 'Send today’s verified study hours, quizzes, and rank directly via WhatsApp or Gmail'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div>
              <label htmlFor="parent-wa" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'अभिभावक WhatsApp नंबर (वैकल्पिक)' : 'Parent WhatsApp Number (optional)'}
              </label>
              <input
                id="parent-wa"
                type="tel"
                value={parentPhone}
                onChange={(e) => onParentPhoneChange(e.target.value)}
                placeholder="e.g. 919876543210"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="parent-mail" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {medium === 'hi' ? 'अभिभावक ईमेल (वैकल्पिक)' : 'Parent Gmail / Email (optional)'}
              </label>
              <input
                id="parent-mail"
                type="email"
                value={parentEmail}
                onChange={(e) => onParentEmailChange(e.target.value)}
                placeholder="parent@gmail.com"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#10b981] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{medium === 'hi' ? 'WhatsApp से रिपोर्ट भेजें' : 'Send Report via WhatsApp'}</span>
              </a>

              <a
                href={mailHref}
                className="flex items-center gap-2 rounded-lg bg-[#312e81] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-800 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{medium === 'hi' ? 'Gmail से रिपोर्ट भेजें' : 'Send Report via Gmail'}</span>
              </a>
            </div>
          </div>

          <pre className="lg:col-span-7 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            {reportSummary}
          </pre>
        </div>
      </section>

      {/* Scholarship Guide (NSP, UP Scholarship, PM-YASASVI) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-[#312e81] dark:text-emerald-400" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {medium === 'hi' ? 'छात्रवृत्ति मार्गदर्शिका (NSP · UP Scholarship)' : 'Scholarship Guide (NSP · UP Scholarship)'}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {SCHOLARSHIP_GUIDES.map((sch) => (
            <article
              key={sch.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-[#10b981]">{sch.authority[medium]}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {sch.name[medium]}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {sch.eligibility[medium]}
                </p>
                <div className="rounded-lg bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-[#312e81] dark:bg-indigo-950/50 dark:text-indigo-200">
                  {sch.amount[medium]}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {medium === 'hi' ? 'आवश्यक दस्तावेज़:' : 'Required Documents:'}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    {sch.documents[medium].map((doc, i) => (
                      <li key={i}>· {doc}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {sch.deadlineHint[medium]}
                </span>
                <a
                  href={sch.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-[#312e81] hover:underline dark:text-emerald-400"
                >
                  <span>{medium === 'hi' ? 'आधिकारिक पोर्टल' : 'Official Portal'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
