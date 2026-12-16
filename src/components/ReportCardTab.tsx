import { useEffect, useState } from 'react';
import {
  Printer,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
} from 'lucide-react';
import { getDistrictToppers, INDIA_LOCATIONS } from '../data/locationAndBazaar.ts';
import type { Medium, QuizResultRecord } from '../types.ts';

interface ReportCardTabProps {
  medium: Medium;
  studentName: string;
  onStudentNameChange: (val: string) => void;
  targetExam: string;
  onTargetExamChange: (val: string) => void;
  dailyStudyHours: number;
  onDailyStudyHoursChange: (hrs: number) => void;
  completedLectures: string[];
  activeCourseVideosCompleted: number;
  quizResults: QuizResultRecord[];
  attendanceDates: string[];
  selectedState: string;
  selectedDistrict: string;
  selectedCity: string;
  userPoints: number;
  pomodoroSessions: number;
  onLogPomodoro: (minutes: number) => void;
}

type TimerMode = 25 | 50 | 5;

export function ReportCardTab({
  medium,
  studentName,
  onStudentNameChange,
  targetExam,
  onTargetExamChange,
  dailyStudyHours,
  onDailyStudyHoursChange,
  completedLectures,
  activeCourseVideosCompleted,
  quizResults,
  attendanceDates,
  selectedState,
  selectedDistrict,
  selectedCity,
  userPoints,
  pomodoroSessions,
  onLogPomodoro,
}: ReportCardTabProps) {
  const [mode, setMode] = useState<TimerMode>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionLoggedBanner, setSessionLoggedBanner] = useState(false);

  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth()); // 0-indexed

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

  function shiftMonth(delta: number) {
    const next = new Date(calYear, calMonth + delta, 1);
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
  }

  const stateObj = INDIA_LOCATIONS.find((s) => s.state === selectedState) || INDIA_LOCATIONS[0];
  const districtObj =
    stateObj.districts.find((d) => d.name === selectedDistrict) || stateObj.districts[0];

  const baseSeed = getDistrictToppers(districtObj.name, districtObj.cities).slice(0, 10);
  const userRank = baseSeed.filter((p) => p.points > userPoints).length + 1;

  const displayName = studentName.trim() || (medium === 'hi' ? 'PadhaiPath छात्र' : 'PadhaiPath Student');
  const displayExam = targetExam.trim() || 'DSSSB MTS';

  const videosCompletedOutOfTen =
    activeCourseVideosCompleted > 0
      ? Math.min(10, activeCourseVideosCompleted)
      : Math.min(10, completedLectures.length);

  const avgQuizPct =
    quizResults.length > 0
      ? Math.round(quizResults.reduce((sum, r) => sum + r.percentage, 0) / quizResults.length)
      : 0;

  const districtRankLabel = `#${userRank} (${selectedCity}, ${districtObj.name})`;

  const reportMessage =
    medium === 'hi'
      ? `📊 PadhaiPath रिपोर्ट कार्ड\n\nछात्र का नाम: ${displayName}\nलक्ष्य परीक्षा: ${displayExam}\nअध्ययन समय: ${dailyStudyHours} घंटे/दिन\nपूर्ण वीडियो: ${videosCompletedOutOfTen}/10\nक्विज़ औसत %: ${avgQuizPct}%\nजिला रैंक: ${districtRankLabel}`
      : `📊 PadhaiPath Report Card\n\nStudent Name: ${displayName}\nTarget Exam: ${displayExam}\nStudy Hours: ${dailyStudyHours} hrs/day\nVideos Completed: ${videosCompletedOutOfTen}/10\nQuiz Avg %: ${avgQuizPct}%\nDistrict Rank: ${districtRankLabel}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(reportMessage)}`;
  const mailSubject =
    medium === 'hi'
      ? `PadhaiPath रिपोर्ट कार्ड - ${displayName}`
      : `PadhaiPath Report Card - ${displayName}`;
  const gmailUrl = `mailto:?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
    reportMessage
  )}`;

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  // Monthly Green Attendance Calendar computations
  const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const monthPrefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
  const activeDaysInThisMonth = attendanceDates.filter((d) => d.startsWith(monthPrefix)).length;
  const todayLocalStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(now.getDate()).padStart(2, '0')}`;
  const monthLabel = new Date(calYear, calMonth, 1).toLocaleDateString(
    medium === 'hi' ? 'hi-IN' : 'en-IN',
    { month: 'long', year: 'numeric' }
  );
  const weekdayLabels =
    medium === 'hi'
      ? ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6">
      {/* Editable Profile Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 no-print">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="rc-name" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'छात्र का नाम' : 'Student Name'}
            </label>
            <input
              id="rc-name"
              type="text"
              value={studentName}
              onChange={(e) => onStudentNameChange(e.target.value)}
              placeholder={medium === 'hi' ? 'अपना नाम लिखें' : 'Enter student name'}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="rc-exam" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'लक्ष्य परीक्षा' : 'Target Exam'}
            </label>
            <input
              id="rc-exam"
              type="text"
              value={targetExam}
              onChange={(e) => onTargetExamChange(e.target.value)}
              placeholder="e.g. DSSSB MTS"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="rc-hours" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'अध्ययन घंटे (प्रतिदिन)' : 'Study Hours (per day)'}
            </label>
            <input
              id="rc-hours"
              type="number"
              min={0.5}
              max={16}
              step={0.5}
              value={dailyStudyHours}
              onChange={(e) => onDailyStudyHoursChange(Math.max(0.5, Number(e.target.value) || 0.5))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 font-mono-tabular dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Coaching-Style Printable Report Card */}
      <section className="print-only-area rounded-2xl border-2 border-[#312e81] bg-white p-6 sm:p-8 dark:border-emerald-500/70 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-slate-200 pb-5 dark:border-slate-800">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#10b981]">
              PadhaiPath · {medium === 'hi' ? 'आधिकारिक प्रगति पत्र' : 'Student Progress Report Card'}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#312e81] dark:text-white">
              {displayName}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {displayExam} ·{' '}
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>{medium === 'hi' ? 'प्रिंट / PDF सेव करें' : 'Print Report Card'}</span>
          </button>
        </div>

        {/* 5 Core Metrics: Student Name, Study Hours, Videos Completed, Quiz Avg %, District Rank */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'छात्र का नाम' : 'Student Name'}
            </p>
            <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white truncate">
              {displayName}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'अध्ययन घंटे' : 'Study Hours'}
            </p>
            <p className="mt-1 font-display text-xl font-bold text-[#312e81] dark:text-emerald-400 font-mono-tabular">
              {dailyStudyHours} hrs/day
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'पूर्ण वीडियो' : 'Videos Completed'}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#312e81] dark:text-white font-mono-tabular">
              {videosCompletedOutOfTen}/10
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'क्विज़ औसत %' : 'Quiz Avg %'}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#10b981] font-mono-tabular">
              {avgQuizPct}%
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'जिला रैंक' : 'District Rank'}
            </p>
            <p className="mt-1 font-display text-base font-bold text-[#312e81] dark:text-emerald-400 font-mono-tabular">
              {districtRankLabel}
            </p>
          </div>
        </div>

        {/* One-Click Send Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 no-print">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-[#10b981] px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
          >
            <span>📲 {medium === 'hi' ? 'WhatsApp पर भेजें' : 'Send on WhatsApp'}</span>
          </a>

          <a
            href={gmailUrl}
            className="flex items-center gap-2 rounded-xl bg-[#312e81] px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors"
          >
            <span>📧 {medium === 'hi' ? 'Gmail से भेजें' : 'Send via Gmail'}</span>
          </a>
        </div>
      </section>

      {/* Monthly Green Attendance Calendar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CalendarCheck className="h-5 w-5 text-[#10b981]" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {medium === 'hi' ? 'मासिक ग्रीन अटेंडेंस कैलेंडर' : 'Monthly Green Attendance Calendar'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {medium === 'hi'
                  ? 'लेक्चर या क्विज़ पूरा करने पर उस दिन अपने-आप हरा टिक (✓) लग जाता है'
                  : 'Automatically marks a green tick every day you complete a lesson or quiz'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-[#10b981] font-mono-tabular dark:bg-emerald-950/50">
              {activeDaysInThisMonth} {medium === 'hi' ? 'दिन सक्रिय' : 'days ticked'}
            </span>
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="rounded-md p-1.5 text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 text-xs font-semibold text-slate-800 dark:text-slate-200 min-w-[115px] text-center">
                {monthLabel}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="rounded-md p-1.5 text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
          {weekdayLabels.map((wd) => (
            <div
              key={wd}
              className="py-1 text-[11px] font-bold uppercase tracking-wide text-slate-400"
            >
              {wd}
            </div>
          ))}

          {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
            <div key={`empty-${idx}`} className="h-12 sm:h-14 rounded-xl bg-transparent" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const dayNum = idx + 1;
            const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(
              dayNum
            ).padStart(2, '0')}`;
            const isMarked = attendanceDates.includes(dateStr);
            const isToday = dateStr === todayLocalStr;

            return (
              <div
                key={dateStr}
                className={`flex h-12 sm:h-14 flex-col items-center justify-center rounded-xl border text-xs font-mono-tabular transition-colors ${
                  isMarked
                    ? 'border-[#10b981] bg-[#10b981] text-white font-bold shadow-xs'
                    : isToday
                    ? 'border-[#312e81] bg-indigo-50/70 text-[#312e81] font-bold dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-indigo-200'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
                }`}
              >
                <span>{dayNum}</span>
                {isMarked && <span className="text-[11px] leading-none mt-0.5">✓</span>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Clean 25/50-Min Focus Timer */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? '25/50-मिनट स्टडी टाइमर' : '25/50-Min Study Timer'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pomodoroSessions} {medium === 'hi' ? 'सत्र पूर्ण' : 'focus sessions completed'}
            </p>
          </div>
          <div className="flex gap-2">
            {([25, 50, 5] as TimerMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                  mode === m
                    ? 'bg-[#312e81] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                {m === 5 ? '5m Break' : `${m}m Focus`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
          <div className="font-mono-tabular text-4xl font-bold text-[#312e81] dark:text-white">
            {mm}:{ss}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setSessionLoggedBanner(false);
                setRunning((p) => !p);
              }}
              className="flex items-center gap-1.5 rounded-lg bg-[#10b981] px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{running ? (medium === 'hi' ? 'रोकें' : 'Pause') : (medium === 'hi' ? 'शुरू करें' : 'Start')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(mode * 60);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{medium === 'hi' ? 'रीसेट' : 'Reset'}</span>
            </button>
          </div>
        </div>

        {sessionLoggedBanner && (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <CheckCircle2 className="h-4 w-4" />
            {medium === 'hi' ? 'सत्र सफलतापूर्वक सेव हो गया!' : 'Focus session logged to your Report Card!'}
          </p>
        )}
      </section>
    </div>
  );
}
