import { useEffect, useState } from 'react';
import {
  Printer,
  Play,
  Pause,
  RotateCcw,
  Trophy,
  MapPin,
  GraduationCap,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import {
  DISTRICT_LEADERBOARD_SEED,
  INDIA_LOCATIONS,
  SCHOLARSHIP_GUIDES,
} from '../data/locationAndBazaar.ts';
import type { LocalRanker, Medium, QuizResultRecord } from '../types.ts';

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
  selectedState: string;
  selectedDistrict: string;
  selectedCity: string;
  onLocationChange: (state: string, district: string, city: string) => void;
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
  selectedState,
  selectedDistrict,
  selectedCity,
  onLocationChange,
  userPoints,
  pomodoroSessions,
  onLogPomodoro,
}: ReportCardTabProps) {
  const [mode, setMode] = useState<TimerMode>(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionLoggedBanner, setSessionLoggedBanner] = useState(false);
  const [showExtras, setShowExtras] = useState<'none' | 'district' | 'timer' | 'scholarship'>('none');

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

  // Location & District Rank calculation
  const stateObj = INDIA_LOCATIONS.find((s) => s.state === selectedState) || INDIA_LOCATIONS[0];
  const districtObj =
    stateObj.districts.find((d) => d.name === selectedDistrict) || stateObj.districts[0];

  const baseSeed: LocalRanker[] = DISTRICT_LEADERBOARD_SEED[districtObj.name] || [
    { name: 'Aarav Sharma', city: districtObj.cities[0], exam: 'SSC CGL', points: 1420, dailyHours: 6.0 },
    { name: 'Neha Verma', city: districtObj.cities[1] || districtObj.cities[0], exam: 'DSSSB PRT', points: 1180, dailyHours: 5.0 },
    { name: 'Rohan Patel', city: districtObj.cities[0], exam: 'BTech CSE', points: 910, dailyHours: 4.0 },
  ];

  const displayName = studentName.trim() || (medium === 'hi' ? 'PadhaiPath छात्र' : 'PadhaiPath Student');
  const displayExam = targetExam.trim() || 'DSSSB MTS';

  const leaderboard = [
    ...baseSeed,
    {
      name: displayName,
      city: selectedCity,
      exam: displayExam,
      points: userPoints,
      dailyHours: dailyStudyHours,
      isUser: true,
    },
  ].sort((a, b) => b.points - a.points);

  const userRank = leaderboard.findIndex((r) => 'isUser' in r && r.isUser) + 1;
  const topper = leaderboard[0];
  const pointsGap = Math.max(0, topper.points - userPoints);
  const netGainPerDay = Math.max(25, Math.round(dailyStudyHours * 25 + 60 - topper.dailyHours * 12));
  const daysToBeatTopper = pointsGap === 0 ? 0 : Math.ceil(pointsGap / netGainPerDay);

  // Videos completed display (active/target course out of 10)
  const videosCompletedOutOfTen = activeCourseVideosCompleted > 0
    ? Math.min(10, activeCourseVideosCompleted)
    : Math.min(10, completedLectures.length);

  // Average Quiz Score %
  const avgQuizPct =
    quizResults.length > 0
      ? Math.round(quizResults.reduce((sum, r) => sum + r.percentage, 0) / quizResults.length)
      : 0;

  const districtRankLabel = `#${userRank} (${selectedCity}, ${districtObj.name})`;

  // Parent WhatsApp & Gmail report text
  const reportMessage =
    medium === 'hi'
      ? `📊 PadhaiPath छात्र प्रगति रिपोर्ट कार्ड\n\nछात्र का नाम: ${displayName}\nलक्ष्य परीक्षा: ${displayExam}\nदैनिक अध्ययन: ${dailyStudyHours} घंटे/दिन\nपूर्ण वीडियो लेक्चर: ${videosCompletedOutOfTen}/10\nक्विज़ स्कोर: ${avgQuizPct}%\nजिला रैंक: ${districtRankLabel}\n\n— PadhaiPath द्वारा जनित`
      : `📊 PadhaiPath Student Progress Report Card\n\nStudent Name: ${displayName}\nTarget Exam: ${displayExam}\nDaily Study Hours: ${dailyStudyHours} hrs/day\nVideos Completed: ${videosCompletedOutOfTen}/10\nQuiz Score: ${avgQuizPct}%\nDistrict Rank: ${districtRankLabel}\n\n— Generated on PadhaiPath`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(reportMessage)}`;
  const mailSubject =
    medium === 'hi'
      ? `PadhaiPath रिपोर्ट कार्ड - ${displayName} (${displayExam})`
      : `PadhaiPath Report Card - ${displayName} (${displayExam})`;
  const gmailUrl = `mailto:?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
    reportMessage
  )}`;

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-6">
      {/* Editable Profile Strip (Hidden on print) */}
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
              {medium === 'hi' ? 'दैनिक अध्ययन घंटे' : 'Daily Study Hours'}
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
              PadhaiPath · {medium === 'hi' ? 'आधिकारिक प्रगति पत्र' : 'Official Coaching Report Card'}
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#312e81] dark:text-white">
              {displayName}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'लक्ष्य परीक्षा' : 'Target Exam'}: <strong>{displayExam}</strong> ·{' '}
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
            <span>{medium === 'hi' ? 'रिपोर्ट कार्ड प्रिंट / PDF' : 'Print Report Card'}</span>
          </button>
        </div>

        {/* 6 Core Coaching Metrics */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'छात्र का नाम' : 'Student Name'}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white truncate">
              {displayName}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'लक्ष्य परीक्षा' : 'Target Exam'}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white truncate">
              {displayExam}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'दैनिक अध्ययन समय' : 'Daily Study Hours'}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#312e81] dark:text-emerald-400 font-mono-tabular">
              {dailyStudyHours} {medium === 'hi' ? 'घंटे/दिन' : 'hrs/day'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'पूर्ण वीडियो लेक्चर' : 'Videos Completed'}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#312e81] dark:text-white font-mono-tabular">
              {videosCompletedOutOfTen}/10
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'क्विज़ स्कोर %' : 'Quiz Score %'}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#10b981] font-mono-tabular">
              {avgQuizPct}%
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'जिला रैंक' : 'District Rank'}
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#312e81] dark:text-emerald-400 font-mono-tabular">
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
            <span>📲 {medium === 'hi' ? 'माता-पिता को WhatsApp पर भेजें' : 'Send Report to Parents on WhatsApp'}</span>
          </a>

          <a
            href={gmailUrl}
            className="flex items-center gap-2 rounded-xl bg-[#312e81] px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors"
          >
            <span>📧 {medium === 'hi' ? 'Gmail से भेजें' : 'Send via Gmail'}</span>
          </a>
        </div>
      </section>

      {/* Clean Quick Tools Toggle Bar (District Rank Details, Pomodoro Timer, Scholarship Guide) */}
      <section className="space-y-4 no-print">
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: 'district',
                icon: Trophy,
                label: medium === 'hi' ? 'जिला रैंक व कैच-अप बदलें' : 'District & Catch-Up Calculator',
              },
              {
                id: 'timer',
                icon: Play,
                label: medium === 'hi' ? '25/50-मिनट स्टडी टाइमर' : '25/50-Min Focus Timer',
              },
              {
                id: 'scholarship',
                icon: GraduationCap,
                label: medium === 'hi' ? 'छात्रवृत्ति गाइड (NSP / UP)' : 'Scholarship Guide (NSP / UP)',
              },
            ] as const
          ).map((tool) => {
            const Icon = tool.icon;
            const active = showExtras === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setShowExtras(active ? 'none' : tool.id)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#312e81] bg-[#312e81] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>

        {showExtras === 'district' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {medium === 'hi' ? 'राज्य (State)' : 'State'}
                </label>
                <select
                  value={stateObj.state}
                  onChange={(e) => {
                    const nextS = INDIA_LOCATIONS.find((s) => s.state === e.target.value) || INDIA_LOCATIONS[0];
                    onLocationChange(nextS.state, nextS.districts[0].name, nextS.districts[0].cities[0]);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {INDIA_LOCATIONS.map((s) => (
                    <option key={s.state} value={s.state}>
                      {s.state}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {medium === 'hi' ? 'जिला (District)' : 'District'}
                </label>
                <select
                  value={districtObj.name}
                  onChange={(e) => {
                    const nextD = stateObj.districts.find((d) => d.name === e.target.value) || stateObj.districts[0];
                    onLocationChange(stateObj.state, nextD.name, nextD.cities[0]);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {stateObj.districts.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {medium === 'hi' ? 'शहर (City)' : 'City'}
                </label>
                <select
                  value={districtObj.cities.includes(selectedCity) ? selectedCity : districtObj.cities[0]}
                  onChange={(e) => onLocationChange(stateObj.state, districtObj.name, e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {districtObj.cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#312e81] dark:text-indigo-200">
                <MapPin className="h-4 w-4 text-[#10b981]" />
                <span>
                  {medium === 'hi'
                    ? `जिला टॉपर (${topper.name}) को पछाड़ने में अनुमानित दिन: `
                    : `Days needed to beat District Topper (${topper.name}): `}
                  <strong className="font-mono-tabular">{daysToBeatTopper}</strong>
                </span>
              </div>
              <span className="text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
                {userPoints} pts · {dailyStudyHours} hrs/day
              </span>
            </div>
          </div>
        )}

        {showExtras === 'timer' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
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
              <span className="text-xs font-mono-tabular font-semibold text-[#10b981]">
                {pomodoroSessions} {medium === 'hi' ? 'सत्र पूर्ण' : 'sessions completed'}
              </span>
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
                {medium === 'hi' ? 'सत्र सफलतापूर्वक सेव हो गया!' : 'Session logged!'}
              </p>
            )}
          </div>
        )}

        {showExtras === 'scholarship' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {SCHOLARSHIP_GUIDES.map((sch) => (
              <article
                key={sch.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#10b981]">{sch.authority[medium]}</p>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {sch.name[medium]}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{sch.eligibility[medium]}</p>
                  <p className="text-xs font-semibold text-[#312e81] dark:text-indigo-300">
                    {sch.amount[medium]}
                  </p>
                </div>
                <a
                  href={sch.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#312e81] hover:underline dark:text-emerald-400"
                >
                  <span>{medium === 'hi' ? 'आधिकारिक पोर्टल' : 'Official Portal'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
