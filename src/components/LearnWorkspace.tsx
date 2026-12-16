import { useEffect, useState } from 'react';
import {
  Search,
  PlayCircle,
  Bookmark,
  BookmarkCheck,
  Volume2,
  Square,
  Printer,
  ArrowLeft,
  CheckCircle2,
  FileText,
  PenTool,
  MessageSquare,
  Award,
  Sparkles,
} from 'lucide-react';
import {
  COURSES,
  STREAM_CATEGORIES,
  createDynamicCourse,
  findMatchingCourses,
} from '../data/curriculum.ts';
import type {
  CourseItem,
  FavoritePlaylist,
  Medium,
  MistakeEntry,
  QuizResultRecord,
  StreamCategoryId,
} from '../types.ts';
import { DoubtChat } from './DoubtChat.tsx';
import { QuizAndCertificate } from './QuizAndCertificate.tsx';

interface LearnWorkspaceProps {
  medium: Medium;
  favoritePlaylists: FavoritePlaylist[];
  onToggleFavorite: (fav: FavoritePlaylist) => void;
  completedLectures: string[];
  onToggleLectureComplete: (lectureId: string) => void;
  studentName: string;
  onStudentNameChange: (name: string) => void;
  mistakes: MistakeEntry[];
  onAddMistake: (entry: MistakeEntry) => void;
  onToggleMastered: (id: string) => void;
  onQuizComplete: (record: QuizResultRecord) => void;
}

type VideoSubTab = 'notes' | 'handwritten' | 'doubt' | 'quiz';

export function LearnWorkspace({
  medium,
  favoritePlaylists,
  onToggleFavorite,
  completedLectures,
  onToggleLectureComplete,
  studentName,
  onStudentNameChange,
  mistakes,
  onAddMistake,
  onToggleMastered,
  onQuizComplete,
}: LearnWorkspaceProps) {
  const [selectedCategory, setSelectedCategory] = useState<StreamCategoryId>('govt');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);
  const [activeLectureIdx, setActiveLectureIdx] = useState(0);
  const [videoTab, setVideoTab] = useState<VideoSubTab>('notes');
  const [showSimpleExample, setShowSimpleExample] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeCourse?.id, activeLectureIdx, medium]);

  const filteredCategoryCourses = COURSES.filter((c) => c.category === selectedCategory);
  const searchMatches = findMatchingCourses(searchQuery);

  function openCourse(course: CourseItem) {
    setActiveCourse(course);
    setActiveLectureIdx(0);
    setVideoTab('notes');
    setSearchQuery('');
  }

  function handleInstantSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    if (searchMatches.length > 0) {
      openCourse(searchMatches[0]);
    } else {
      openCourse(createDynamicCourse(q));
    }
  }

  function handleAudioToggle(textToRead: string) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = medium === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  if (activeCourse) {
    const lecture = activeCourse.lectures[activeLectureIdx] || activeCourse.lectures[0];
    const mediumSuffix = medium === 'hi' ? 'hindi medium' : 'english';
    const playlistSearchQuery = `${lecture.playlistTopic} ${mediumSuffix} full course playlist`;
    const embedUrl = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(
      playlistSearchQuery
    )}`;

    const favId = `${activeCourse.id}-${lecture.id}`;
    const isFavorited = favoritePlaylists.some((f) => f.id === favId);
    const isLectureDone = completedLectures.includes(lecture.id);

    const speechText = [
      lecture.title[medium],
      ...lecture.keyPoints[medium],
      showSimpleExample ? lecture.simpleExample[medium] : '',
      lecture.formulaOrTrick[medium],
    ]
      .filter(Boolean)
      .join('. ');

    return (
      <div className="space-y-6">
        {/* Top Workspace Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveCourse(null)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{medium === 'hi' ? 'सभी कोर्स' : 'All Streams'}</span>
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {activeCourse.title[medium]}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeCourse.teacherChannel[medium]} · {activeCourse.streamTag[medium]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onToggleFavorite({
                id: favId,
                courseId: activeCourse.id,
                courseTitle: activeCourse.title[medium],
                lectureTitle: lecture.title[medium],
                playlistQuery: playlistSearchQuery,
                medium,
                savedAt: new Date().toLocaleDateString(),
              })
            }
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isFavorited
                ? 'bg-[#10b981] text-white'
                : 'border border-indigo-200 bg-indigo-50 text-[#312e81] hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
            }`}
          >
            {isFavorited ? (
              <BookmarkCheck className="h-4 w-4" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
            <span>
              {isFavorited
                ? medium === 'hi'
                  ? 'पसंदीदा प्लेलिस्ट सेव है'
                  : 'Saved Favorite Playlist'
                : medium === 'hi'
                ? 'पसंदीदा टीचर प्लेलिस्ट सेव करें'
                : 'Save Favorite Teacher Playlist'}
            </span>
          </button>
        </div>

        {/* 2-Zone Video + Sequential Playlist Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch no-print">
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800">
              <iframe
                key={embedUrl}
                src={embedUrl}
                title={lecture.title[medium]}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  {lecture.title[medium]}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {medium === 'hi' ? 'क्रमिक प्लेलिस्ट' : 'Sequential Course Playlist'} · {lecture.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleLectureComplete(lecture.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isLectureDone
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isLectureDone
                    ? medium === 'hi' ? 'लेक्चर पूर्ण' : 'Lecture Completed'
                    : medium === 'hi' ? 'पूर्ण चिह्नित करें' : 'Mark Completed'}
                </span>
              </button>
            </div>
          </div>

          {/* Sequential Lecture Queue */}
          <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {medium === 'hi' ? 'क्रमिक लेक्चर सूची' : 'Sequential Teacher Playlist'}
              </h3>
              <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                {activeCourse.lectures.filter((l) => completedLectures.includes(l.id)).length}/
                {activeCourse.lectures.length}
              </span>
            </div>
            <div className="mt-3 space-y-2 flex-1">
              {activeCourse.lectures.map((item, idx) => {
                const active = idx === activeLectureIdx;
                const done = completedLectures.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLectureIdx(idx)}
                    className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#312e81] bg-indigo-50/70 dark:border-emerald-500 dark:bg-indigo-950/40'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold font-mono-tabular ${
                        done
                          ? 'bg-[#10b981] text-white'
                          : active
                          ? 'bg-[#312e81] text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {done ? '✓' : item.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                        {item.title[medium]}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.duration} · {medium === 'hi' ? 'लेक्चर' : 'Lecture'} {item.number}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Under-Video Learning Panel */}
        <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 px-4 pt-3 dark:border-slate-800 no-print">
            {(
              [
                {
                  id: 'notes',
                  icon: FileText,
                  label: medium === 'hi' ? 'लेक्चर नोट्स (PDF)' : 'Lecture Notes',
                },
                {
                  id: 'handwritten',
                  icon: PenTool,
                  label: medium === 'hi' ? 'हस्तलिखित कॉपी नोट्स' : 'Handwritten Copy Notes',
                },
                {
                  id: 'doubt',
                  icon: MessageSquare,
                  label: medium === 'hi' ? 'AI डाउट पूछें' : 'Ask AI Doubt',
                },
                {
                  id: 'quiz',
                  icon: Award,
                  label: medium === 'hi' ? 'क्विज़ व प्रमाणपत्र' : 'Quiz & Certificate',
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = videoTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setVideoTab(tab.id)}
                  className={`flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#10b981] text-[#312e81] dark:text-emerald-400'
                      : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-6">
            {videoTab === 'notes' && (
              <div className="space-y-5 print-only-area">
                <div className="flex flex-wrap items-center justify-between gap-3 no-print">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSimpleExample((prev) => !prev)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        showSimpleExample
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {medium === 'hi'
                          ? `सरल उदाहरण: ${showSimpleExample ? 'चालू' : 'बंद'}`
                          : `Simple Example: ${showSimpleExample ? 'ON' : 'OFF'}`}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAudioToggle(speechText)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'border-red-400 bg-red-50 text-red-700 dark:border-red-700 dark:bg-red-950/40 dark:text-red-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {isSpeaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      <span>
                        {isSpeaking
                          ? medium === 'hi' ? 'ऑडियो रोकें' : 'Stop Audio'
                          : medium === 'hi' ? '🔊 ऑडियो सुनें' : '🔊 Audio Listen'}
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 rounded-lg bg-[#312e81] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>{medium === 'hi' ? 'PDF डाउनलोड करें' : 'Download PDF'}</span>
                  </button>
                </div>

                {/* Print / Notes Sheet */}
                <div className="space-y-4">
                  <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
                    <p className="text-xs font-semibold text-[#10b981]">
                      PadhaiPath Study Notes · {activeCourse.title[medium]}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lecture.title[medium]}
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {lecture.keyPoints[medium].map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1 font-mono-tabular text-xs font-bold text-[#312e81] dark:text-emerald-400">
                          0{idx + 1}.
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  {showSimpleExample && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100">
                      <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                        {medium === 'hi' ? 'सरल उदाहरण' : 'Simple Example'}
                      </p>
                      <p className="mt-1">{lecture.simpleExample[medium]}</p>
                    </div>
                  )}

                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 text-sm text-[#312e81] dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-indigo-200">
                    <span className="font-bold">
                      {medium === 'hi' ? 'मुख्य सूत्र / शॉर्ट ट्रिक: ' : 'Key Formula / Exam Trick: '}
                    </span>
                    {lecture.formulaOrTrick[medium]}
                  </div>
                </div>
              </div>
            )}

            {videoTab === 'handwritten' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between no-print">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {medium === 'hi'
                      ? 'छात्रों द्वारा तैयार रिवीजन कॉपी फॉर्मेट'
                      : 'Revision register format optimized for quick memory recall'}
                  </p>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 rounded-lg bg-[#312e81] px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>{medium === 'hi' ? 'कॉपी नोट्स प्रिंट करें' : 'Print Copy Notes'}</span>
                  </button>
                </div>

                <div className="print-only-area notebook-paper rounded-xl border border-slate-300 bg-[#fffef8] p-6 pl-16 shadow-xs dark:border-slate-700 dark:bg-slate-900/90">
                  <div className="flex flex-wrap items-center justify-between border-b border-indigo-200/70 pb-2 dark:border-slate-700">
                    <span className="font-handwriting text-lg font-bold text-[#312e81] dark:text-indigo-300">
                      {activeCourse.title[medium]} — {lecture.title[medium]}
                    </span>
                    <span className="font-handwriting text-sm text-red-600 dark:text-red-400">
                      Page #{lecture.number}
                    </span>
                  </div>

                  <div className="mt-4 space-y-4 font-handwriting text-lg leading-[2.18rem] text-slate-800 dark:text-slate-100">
                    {lecture.handwrittenPoints[medium].map((line, i) => (
                      <p key={i}>
                        <span className="mr-2 font-bold text-emerald-700 dark:text-emerald-400">→</span>
                        {line}
                      </p>
                    ))}
                    <div className="mt-4 inline-block rounded-lg border-2 border-dashed border-emerald-600/70 bg-emerald-50/70 px-4 py-2 text-base text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200">
                      <strong>★ Imp Note: </strong>
                      {lecture.formulaOrTrick[medium]}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {videoTab === 'doubt' && (
              <DoubtChat
                courseTitle={activeCourse.title[medium]}
                lectureTitle={lecture.title[medium]}
                medium={medium}
              />
            )}

            {videoTab === 'quiz' && (
              <QuizAndCertificate
                course={activeCourse}
                medium={medium}
                studentName={studentName}
                onStudentNameChange={onStudentNameChange}
                mistakes={mistakes}
                onAddMistake={onAddMistake}
                onToggleMastered={onToggleMastered}
                onQuizComplete={onQuizComplete}
              />
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Instant Exam Search Hero */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="max-w-3xl space-y-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {medium === 'hi'
              ? 'अपनी परीक्षा या विषय खोजें और तुरंत पढ़ाई शुरू करें'
              : 'Search any exam, class, or career path to open its study workspace'}
          </h1>

          <form onSubmit={handleInstantSearchSubmit} className="relative flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  medium === 'hi'
                    ? 'कोई भी परीक्षा लिखें (जैसे: DSSSB MTS, Class 12 PCM, BTech CSE, NEET)...'
                    : 'Instant Exam Search (e.g. DSSSB MTS, Class 12 PCM, BTech CSE, UPSC, NEET)...'
                }
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#312e81] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#312e81] px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {medium === 'hi' ? 'अध्ययन शुरू करें' : 'Open Study Workspace'}
            </button>
          </form>

          {/* Instant Search Dropdown Matches */}
          {searchQuery.trim().length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950 space-y-2">
              {searchMatches.slice(0, 5).map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => openCourse(course)}
                  className="flex w-full items-center justify-between rounded-lg bg-white px-3.5 py-2.5 text-left hover:border-[#312e81] border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {course.title[medium]}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {course.streamTag[medium]}
                    </p>
                  </div>
                  <PlayCircle className="h-4 w-4 text-[#10b981] shrink-0" />
                </button>
              ))}
              {searchMatches.length === 0 && (
                <button
                  type="button"
                  onClick={() => openCourse(createDynamicCourse(searchQuery))}
                  className="flex w-full items-center justify-between rounded-lg bg-emerald-50 px-3.5 py-2.5 text-left border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                      {medium === 'hi'
                        ? `"${searchQuery}" के लिए नया स्टडी वर्कस्पेस खोलें`
                        : `Create & open study workspace for "${searchQuery}"`}
                    </p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400">
                      {medium === 'hi'
                        ? 'क्रमिक प्लेलिस्ट, नोट्स, AI डाउट और क्विज़ सहित'
                        : 'Includes sequential playlist, PDF notes, AI doubt & quiz'}
                    </p>
                  </div>
                  <PlayCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                </button>
              )}
            </div>
          )}

          {/* Quick Exam Shortcuts */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="font-medium text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'लोकप्रिय:' : 'Quick open:'}
            </span>
            {['dsssb', 'class-12-pcm', 'btech-cse', 'ssc', 'career-neet'].map((id) => {
              const found = COURSES.find((c) => c.id === id);
              if (!found) return null;
              return (
                <button
                  key={found.id}
                  type="button"
                  onClick={() => openCourse(found)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 hover:border-[#312e81] hover:text-[#312e81] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-emerald-500 cursor-pointer"
                >
                  {found.title[medium]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Saved Favorite Teacher Playlists */}
      {favoritePlaylists.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {medium === 'hi' ? 'आपकी पसंदीदा टीचर प्लेलिस्ट' : 'Saved Favorite Teacher Playlists'}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {favoritePlaylists.map((fav) => (
              <div
                key={fav.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => {
                    const matched =
                      COURSES.find((c) => c.id === fav.courseId) ||
                      createDynamicCourse(fav.courseTitle);
                    openCourse(matched);
                  }}
                  className="min-w-0 flex-1 text-left cursor-pointer"
                >
                  <p className="truncate text-sm font-semibold text-[#312e81] dark:text-emerald-400">
                    {fav.courseTitle}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {fav.lectureTitle} · {fav.savedAt}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(fav)}
                  aria-label="Remove favorite playlist"
                  className="rounded-lg p-2 text-emerald-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <BookmarkCheck className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4 Stream Categories */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          {STREAM_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#312e81] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <div className="text-sm font-bold whitespace-nowrap">{cat.label[medium]}</div>
                <div
                  className={`text-[11px] whitespace-nowrap ${
                    active ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {cat.countLabel[medium]}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategoryCourses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => openCourse(course)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#312e81] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500 transition-colors cursor-pointer"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {course.teacherChannel[medium]} · {course.lectures.length}{' '}
                  {medium === 'hi' ? 'लेक्चर' : 'Lectures'}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 group-hover:text-[#312e81] dark:text-white dark:group-hover:text-emerald-400">
                  {course.title[medium]}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {course.streamTag[medium]}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#10b981] dark:border-slate-800">
                <span>
                  {medium === 'hi' ? 'प्लेलिस्ट, नोट्स व क्विज़ खोलें' : 'Open Playlist, Notes & Quiz'}
                </span>
                <PlayCircle className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
