import { useEffect, useState } from 'react';
import { Header } from './components/Header.tsx';
import { LearnWorkspace } from './components/LearnWorkspace.tsx';
import { DistrictRankTab } from './components/DistrictRankTab.tsx';
import { StudyMonitorTab } from './components/StudyMonitorTab.tsx';
import { BooksBazaarTab } from './components/BooksBazaarTab.tsx';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import {
  DEFAULT_BAZAAR_LISTINGS,
  DEFAULT_EXAM_COUNTDOWNS,
  DISTRICT_LEADERBOARD_SEED,
} from './data/locationAndBazaar.ts';
import type {
  BazaarListing,
  ExamCountdown,
  FavoritePlaylist,
  MainTab,
  Medium,
  MistakeEntry,
  QuizResultRecord,
} from './types.ts';

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('learn');
  const [medium, setMedium] = useLocalStorage<Medium>('padhaipath_medium', 'en');
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('padhaipath_dark', false);

  const [studentName, setStudentName] = useLocalStorage<string>('padhaipath_student_name', '');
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

  // District Rank state
  const [selectedState, setSelectedState] = useLocalStorage<string>(
    'padhaipath_state',
    'Uttar Pradesh'
  );
  const [selectedDistrict, setSelectedDistrict] = useLocalStorage<string>(
    'padhaipath_district',
    'Barabanki'
  );
  const [selectedCity, setSelectedCity] = useLocalStorage<string>('padhaipath_city', 'Nawabganj');
  const [userTargetExam, setUserTargetExam] = useLocalStorage<string>(
    'padhaipath_target_exam',
    'DSSSB MTS'
  );

  // Study Monitor state
  const [studyMinutesToday, setStudyMinutesToday] = useLocalStorage<number>(
    'padhaipath_study_mins',
    50
  );
  const [pomodoroSessions, setPomodoroSessions] = useLocalStorage<number>(
    'padhaipath_pomodoro_sessions',
    2
  );
  const [countdowns, setCountdowns] = useLocalStorage<ExamCountdown[]>(
    'padhaipath_countdowns',
    DEFAULT_EXAM_COUNTDOWNS
  );
  const [parentPhone, setParentPhone] = useLocalStorage<string>('padhaipath_parent_phone', '');
  const [parentEmail, setParentEmail] = useLocalStorage<string>('padhaipath_parent_email', '');

  // Books Bazaar state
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

  const districtPeers = DISTRICT_LEADERBOARD_SEED[selectedDistrict] || [];
  const rankNumber = districtPeers.filter((p) => p.points > userPoints).length + 1;
  const userRankDisplay = `#${rankNumber} in ${selectedDistrict}`;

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
    setStudyMinutesToday((prev) => prev + minutes);
    setPomodoroSessions((prev) => prev + 1);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        medium={medium}
        onMediumChange={setMedium}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'learn' && (
          <LearnWorkspace
            medium={medium}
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

        {activeTab === 'rank' && (
          <DistrictRankTab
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

        {activeTab === 'monitor' && (
          <StudyMonitorTab
            medium={medium}
            studentName={studentName}
            selectedDistrict={selectedDistrict}
            selectedCity={selectedCity}
            userRankDisplay={userRankDisplay}
            studyMinutesToday={studyMinutesToday}
            pomodoroSessions={pomodoroSessions}
            onLogPomodoro={handleLogPomodoro}
            countdowns={countdowns}
            onAddCountdown={(item) => setCountdowns((prev) => [...prev, item])}
            onDeleteCountdown={(id) =>
              setCountdowns((prev) => prev.filter((item) => item.id !== id))
            }
            quizzesPassed={passedQuizCount}
            completedLecturesCount={completedLectures.length}
            parentPhone={parentPhone}
            parentEmail={parentEmail}
            onParentPhoneChange={setParentPhone}
            onParentEmailChange={setParentEmail}
          />
        )}

        {activeTab === 'bazaar' && (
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
