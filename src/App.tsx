import { useEffect, useState } from 'react';
import { Header } from './components/Header.tsx';
import { LearnWorkspace } from './components/LearnWorkspace.tsx';
import { TopperListTab } from './components/TopperListTab.tsx';
import { ScholarshipsTab } from './components/ScholarshipsTab.tsx';
import { ReportCardTab } from './components/ReportCardTab.tsx';
import { BooksBazaarTab } from './components/BooksBazaarTab.tsx';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import { DEFAULT_BAZAAR_LISTINGS } from './data/locationAndBazaar.ts';
import type {
  BazaarListing,
  CourseItem,
  FavoritePlaylist,
  MainTab,
  Medium,
  MistakeEntry,
  QuizResultRecord,
} from './types.ts';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('learn');
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  const [medium, setMedium] = useLocalStorage<Medium>('padhaipath_medium', 'en');
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('padhaipath_dark', false);

  const [studentName, setStudentName] = useLocalStorage<string>('padhaipath_student_name', '');
  const [userTargetExam, setUserTargetExam] = useLocalStorage<string>(
    'padhaipath_target_exam',
    'DSSSB MTS'
  );
  const [dailyStudyHours, setDailyStudyHours] = useLocalStorage<number>(
    'padhaipath_daily_hours',
    4
  );

  const [favoritePlaylists, setFavoritePlaylists] = useLocalStorage<FavoritePlaylist[]>(
    'padhaipath_favorites',
    []
  );
  const [completedLectures, setCompletedLectures] = useLocalStorage<string[]>(
    'padhaipath_completed_lectures',
    []
  );
  const [mistakes, setMistakes] = useLocalStorage<MistakeEntry[]>('padhaipath_mistakes', []);
  const [quizResults, setQuizResults] = useLocalStorage<QuizResultRecord[]>(
    'padhaipath_quiz_results',
    []
  );

  // District Topper List state
  const [selectedState, setSelectedState] = useLocalStorage<string>(
    'padhaipath_state',
    'Uttar Pradesh'
  );
  const [selectedDistrict, setSelectedDistrict] = useLocalStorage<string>(
    'padhaipath_district',
    'Barabanki'
  );
  const [selectedCity, setSelectedCity] = useLocalStorage<string>('padhaipath_city', 'Nawabganj');

  const [pomodoroSessions, setPomodoroSessions] = useLocalStorage<number>(
    'padhaipath_pomodoro_sessions',
    2
  );

  const [bazaarListings, setBazaarListings] = useLocalStorage<BazaarListing[]>(
    'padhaipath_bazaar',
    DEFAULT_BAZAAR_LISTINGS
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const passedQuizCount = quizResults.filter((r) => r.passed).length;
  const userPoints =
    220 + completedLectures.length * 50 + pomodoroSessions * 30 + passedQuizCount * 100;

  const activeCourseVideosCompleted = activeCourse
    ? activeCourse.lectures.filter((l) => completedLectures.includes(l.id)).length
    : 0;

  function handleToggleFavorite(fav: FavoritePlaylist) {
    setFavoritePlaylists((prev) =>
      prev.some((f) => f.id === fav.id)
        ? prev.filter((f) => f.id !== fav.id)
        : [fav, ...prev]
    );
  }

  function handleToggleLectureComplete(lectureId: string) {
    setCompletedLectures((prev) =>
      prev.includes(lectureId) ? prev.filter((id) => id !== lectureId) : [...prev, lectureId]
    );
  }

  function handleAddMistake(entry: MistakeEntry) {
    setMistakes((prev) => [entry, ...prev]);
  }

  function handleToggleMastered(id: string) {
    setMistakes((prev) =>
      prev.map((m) => (m.id === id ? { ...m, mastered: !m.mastered } : m))
    );
  }

  function handleQuizComplete(record: QuizResultRecord) {
    setQuizResults((prev) => [record, ...prev]);
  }

  function handleLogPomodoro(minutes: number) {
    setPomodoroSessions((prev) => prev + 1);
    setDailyStudyHours((prev) => Number((prev + minutes / 60).toFixed(1)));
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        onHomeClick={() => {
          setActiveTab('learn');
          setActiveCourse(null);
        }}
        medium={medium}
        onMediumChange={setMedium}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 md:py-8 md:pb-10">
        {activeTab === 'learn' && (
          <LearnWorkspace
            medium={medium}
            activeCourse={activeCourse}
            onSelectCourse={(course) => {
              setActiveCourse(course);
              if (course) {
                setUserTargetExam(course.title[medium]);
              }
            }}
            favoritePlaylists={favoritePlaylists}
            onToggleFavorite={handleToggleFavorite}
            completedLectures={completedLectures}
            onToggleLectureComplete={handleToggleLectureComplete}
            studentName={studentName}
            onStudentNameChange={setStudentName}
            mistakes={mistakes}
            onAddMistake={handleAddMistake}
            onToggleMastered={handleToggleMastered}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {activeTab === 'toppers' && (
          <TopperListTab
            medium={medium}
            studentName={studentName}
            selectedState={selectedState}
            selectedDistrict={selectedDistrict}
            selectedCity={selectedCity}
            onLocationChange={(state, district, city) => {
              setSelectedState(state);
              setSelectedDistrict(district);
              setSelectedCity(city);
            }}
            userPoints={userPoints}
            userTargetExam={userTargetExam}
            onTargetExamChange={setUserTargetExam}
          />
        )}

        {activeTab === 'scholarships' && <ScholarshipsTab medium={medium} />}

        {activeTab === 'report' && (
          <ReportCardTab
            medium={medium}
            studentName={studentName}
            onStudentNameChange={setStudentName}
            targetExam={userTargetExam}
            onTargetExamChange={setUserTargetExam}
            dailyStudyHours={dailyStudyHours}
            onDailyStudyHoursChange={setDailyStudyHours}
            completedLectures={completedLectures}
            activeCourseVideosCompleted={activeCourseVideosCompleted}
            quizResults={quizResults}
            selectedState={selectedState}
            selectedDistrict={selectedDistrict}
            selectedCity={selectedCity}
            userPoints={userPoints}
            pomodoroSessions={pomodoroSessions}
            onLogPomodoro={handleLogPomodoro}
          />
        )}

        {activeTab === 'books' && (
          <BooksBazaarTab
            medium={medium}
            listings={bazaarListings}
            onAddListing={(item) => setBazaarListings((prev) => [item, ...prev])}
            onDeleteListing={(id) =>
              setBazaarListings((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}
      </main>
    </div>
  );
}
