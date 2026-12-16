import { useState } from 'react';
import { Award, CheckCircle2, XCircle, ArrowRight, RotateCcw, BookX, Printer, Check } from 'lucide-react';
import type { CourseItem, Medium, MistakeEntry, QuizResultRecord } from '../types.ts';

interface QuizAndCertificateProps {
  course: CourseItem;
  medium: Medium;
  studentName: string;
  onStudentNameChange: (name: string) => void;
  mistakes: MistakeEntry[];
  onAddMistake: (entry: MistakeEntry) => void;
  onToggleMastered: (id: string) => void;
  onQuizComplete: (record: QuizResultRecord) => void;
}

export function QuizAndCertificate({
  course,
  medium,
  studentName,
  onStudentNameChange,
  mistakes,
  onAddMistake,
  onToggleMastered,
  onQuizComplete,
}: QuizAndCertificateProps) {
  const [viewMode, setViewMode] = useState<'quiz' | 'mistakes'>('quiz');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = course.quiz;
  const activeQ = questions[currentIdx];
  const courseMistakes = mistakes.filter((m) => m.courseId === course.id);

  function handleCheck() {
    if (selectedOption === null || checked || !activeQ) return;
    setChecked(true);
    if (selectedOption === activeQ.correctIndex) {
      setScore((prev) => prev + 1);
    } else {
      onAddMistake({
        id: `${course.id}-${activeQ.id}-${Date.now()}`,
        courseId: course.id,
        courseTitle: course.title,
        question: activeQ.question,
        yourAnswer: {
          en: activeQ.options.en[selectedOption],
          hi: activeQ.options.hi[selectedOption],
        },
        correctAnswer: {
          en: activeQ.options.en[activeQ.correctIndex],
          hi: activeQ.options.hi[activeQ.correctIndex],
        },
        explanation: activeQ.explanation,
        savedAt: new Date().toLocaleDateString(),
        mastered: false,
      });
    }
  }

  function handleNext() {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setChecked(false);
    } else {
      const percentage = Math.round((score / questions.length) * 100);
      const passed = percentage >= 60;
      setFinished(true);
      onQuizComplete({
        id: `qr-${Date.now()}`,
        courseId: course.id,
        courseTitle: course.title,
        score,
        total: questions.length,
        percentage,
        passed,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      });
    }
  }

  function resetQuiz() {
    setCurrentIdx(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }

  const percentage = Math.round((score / questions.length) * 100);
  const qualified = percentage >= 60;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800 no-print">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('quiz')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              viewMode === 'quiz'
                ? 'bg-[#312e81] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {medium === 'hi' ? '1-प्रश्न अभ्यास क्विज़' : '1-Question Practice Quiz'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('mistakes')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              viewMode === 'mistakes'
                ? 'bg-[#312e81] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <BookX className="h-3.5 w-3.5" />
            <span>
              {medium === 'hi' ? 'मेरी मिस्टेक नोटबुक' : 'My Mistake Notebook'} ({mistakes.filter((m) => !m.mastered).length})
            </span>
          </button>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {medium === 'hi' ? 'उत्तीर्ण अंक: 60%+' : 'Qualifying Score: 60%+'}
        </span>
      </div>

      {viewMode === 'mistakes' ? (
        <div className="space-y-3">
          {mistakes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {medium === 'hi'
                  ? 'आपकी मिस्टेक नोटबुक अभी खाली है। क्विज़ में गलत उत्तर अपने-आप यहाँ सेव हो जाते हैं।'
                  : 'Your Mistake Notebook is empty. Any wrong answers from quizzes are saved here automatically for revision.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {courseMistakes.length > 0 && (
                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  {medium === 'hi' ? 'इस कोर्स की गलतियाँ:' : 'Mistakes in this course:'} {courseMistakes.length}
                </p>
              )}
              {mistakes.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    m.mastered
                      ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span>{m.courseTitle[medium]}</span>
                      <span className="mx-1.5">·</span>
                      <span>{m.savedAt}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleMastered(m.id)}
                      className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                        m.mastered
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>
                        {m.mastered
                          ? medium === 'hi' ? 'सुधार हो गया' : 'Mastered'
                          : medium === 'hi' ? 'सुधार चिह्नित करें' : 'Mark Mastered'}
                      </span>
                    </button>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                    {m.question[medium]}
                  </p>
                  <div className="mt-2 grid gap-2 text-xs sm:grid-cols-2">
                    <div className="rounded-lg bg-red-50 px-3 py-2 text-red-800 dark:bg-red-950/40 dark:text-red-300">
                      <strong>{medium === 'hi' ? 'आपका उत्तर:' : 'Your Answer:'}</strong> {m.yourAnswer[medium]}
                    </div>
                    <div className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                      <strong>{medium === 'hi' ? 'सही उत्तर:' : 'Correct Answer:'}</strong> {m.correctAnswer[medium]}
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                    {m.explanation[medium]}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : finished ? (
        <div className="space-y-6">
          {/* Qualifying Scorecard */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60 no-print">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {medium === 'hi' ? 'क्वालीफाइंग स्कोरकार्ड' : 'Qualifying Scorecard'}
                </p>
                <h4 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white font-mono-tabular">
                  {score} / {questions.length} ({percentage}%)
                </h4>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
                  {qualified ? (
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      {medium === 'hi' ? 'उत्तीर्ण (Qualified) — प्रमाणपत्र अनलॉक' : 'Qualified — PadhaiPath Certificate Unlocked'}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                      <XCircle className="h-4 w-4" />
                      {medium === 'hi' ? 'और अभ्यास आवश्यक (60% से कम)' : 'Needs Practice (Score 60%+ to Qualify)'}
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={resetQuiz}
                className="flex items-center gap-2 rounded-lg bg-[#312e81] px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{medium === 'hi' ? 'पुनः प्रयास करें' : 'Retake Quiz'}</span>
              </button>
            </div>
          </div>

          {/* Printable PadhaiPath Certificate */}
          {qualified && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 no-print">
                <div className="flex items-center gap-2">
                  <label htmlFor="cert-name" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {medium === 'hi' ? 'प्रमाणपत्र पर नाम:' : 'Name on Certificate:'}
                  </label>
                  <input
                    id="cert-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => onStudentNameChange(e.target.value)}
                    placeholder="Enter your full name"
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-2 rounded-lg bg-[#10b981] px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  <span>{medium === 'hi' ? 'प्रमाणपत्र प्रिंट / PDF' : 'Print / Download Certificate'}</span>
                </button>
              </div>

              <div className="print-only-area rounded-2xl border-2 border-[#312e81] bg-white p-8 text-center text-slate-900 shadow-sm dark:border-emerald-500/70 dark:bg-slate-900 dark:text-slate-100">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-[#312e81] dark:bg-indigo-950 dark:text-emerald-400">
                  <Award className="h-7 w-7" />
                </div>
                <p className="mt-3 font-display text-xs font-bold tracking-widest uppercase text-[#10b981]">
                  PadhaiPath Certificate of Achievement
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#312e81] dark:text-white">
                  {studentName.trim() || 'PadhaiPath Scholar'}
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600 dark:text-slate-300">
                  {medium === 'hi'
                    ? `ने सफलतापूर्वक "${course.title.hi}" मूल्यांकन ${percentage}% अंकों (${score}/${questions.length}) के साथ उत्तीर्ण किया।`
                    : `has successfully qualified in "${course.title.en}" assessment with ${percentage}% accuracy (${score}/${questions.length}).`}
                </p>
                <div className="mt-6 flex items-center justify-center gap-8 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>
                    {medium === 'hi' ? 'तिथि' : 'Issued'}: {new Date().toLocaleDateString('en-IN')}
                  </span>
                  <span>·</span>
                  <span>PadhaiPath Assessment Board</span>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : activeQ ? (
        <div className="space-y-4">
          {/* 1 Question at a time header */}
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>
              {medium === 'hi'
                ? `प्रश्न ${currentIdx + 1} / ${questions.length}`
                : `Question ${currentIdx + 1} of ${questions.length}`}
            </span>
            <span className="font-mono-tabular">
              {medium === 'hi' ? 'वर्तमान स्कोर:' : 'Current Score:'} {score}
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full bg-[#10b981] transition-all"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h4 className="text-base font-semibold leading-snug text-slate-900 dark:text-white">
            {activeQ.question[medium]}
          </h4>

          <div className="space-y-2.5">
            {activeQ.options[medium].map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === activeQ.correctIndex;
              let cardStyle =
                'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700';

              if (checked) {
                if (isCorrect) {
                  cardStyle =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  cardStyle =
                    'border-red-500 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/40 dark:text-red-200';
                }
              } else if (isSelected) {
                cardStyle =
                  'border-[#312e81] bg-indigo-50/70 text-[#312e81] dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-indigo-200';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${cardStyle}`}
                >
                  <span>
                    <span className="mr-2.5 font-mono-tabular text-xs font-bold opacity-70">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </span>
                  {checked && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                  {checked && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-red-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {checked && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">
                {medium === 'hi' ? 'व्याख्या: ' : 'Explanation: '}
              </strong>
              {activeQ.explanation[medium]}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-1">
            {!checked ? (
              <button
                type="button"
                onClick={handleCheck}
                disabled={selectedOption === null}
                className="rounded-lg bg-[#312e81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-40 cursor-pointer"
              >
                {medium === 'hi' ? 'उत्तर जांचें' : 'Check Answer'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 rounded-lg bg-[#10b981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 cursor-pointer"
              >
                <span>
                  {currentIdx + 1 < questions.length
                    ? medium === 'hi' ? 'अगला प्रश्न' : 'Next Question'
                    : medium === 'hi' ? 'परिणाम देखें' : 'Finish & View Scorecard'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
