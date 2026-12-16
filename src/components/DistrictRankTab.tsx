import { useState } from 'react';
import { MapPin, Trophy, Calculator, TrendingUp } from 'lucide-react';
import { DISTRICT_LEADERBOARD_SEED, INDIA_LOCATIONS } from '../data/locationAndBazaar.ts';
import type { LocalRanker, Medium } from '../types.ts';

interface DistrictRankTabProps {
  medium: Medium;
  studentName: string;
  selectedState: string;
  selectedDistrict: string;
  selectedCity: string;
  onLocationChange: (state: string, district: string, city: string) => void;
  userPoints: number;
  userTargetExam: string;
  onTargetExamChange: (exam: string) => void;
}

export function DistrictRankTab({
  medium,
  studentName,
  selectedState,
  selectedDistrict,
  selectedCity,
  onLocationChange,
  userPoints,
  userTargetExam,
  onTargetExamChange,
}: DistrictRankTabProps) {
  const [plannedHoursPerDay, setPlannedHoursPerDay] = useState(4.5);
  const [plannedQuizzesPerDay, setPlannedQuizzesPerDay] = useState(2);

  const stateObj =
    INDIA_LOCATIONS.find((s) => s.state === selectedState) || INDIA_LOCATIONS[0];
  const districtObj =
    stateObj.districts.find((d) => d.name === selectedDistrict) || stateObj.districts[0];

  function handleStateSelect(newState: string) {
    const nextStateObj =
      INDIA_LOCATIONS.find((s) => s.state === newState) || INDIA_LOCATIONS[0];
    const nextDist = nextStateObj.districts[0];
    onLocationChange(nextStateObj.state, nextDist.name, nextDist.cities[0]);
  }

  function handleDistrictSelect(newDistrict: string) {
    const nextDist =
      stateObj.districts.find((d) => d.name === newDistrict) || stateObj.districts[0];
    onLocationChange(stateObj.state, nextDist.name, nextDist.cities[0]);
  }

  const baseSeed: LocalRanker[] = DISTRICT_LEADERBOARD_SEED[districtObj.name] || [
    { name: 'Aarav Sharma', city: districtObj.cities[0], exam: 'SSC CGL', points: 1420, dailyHours: 6.0 },
    { name: 'Neha Verma', city: districtObj.cities[1] || districtObj.cities[0], exam: 'DSSSB PRT', points: 1180, dailyHours: 5.0 },
    { name: 'Rohan Patel', city: districtObj.cities[0], exam: 'BTech CSE', points: 910, dailyHours: 4.0 },
  ];

  const userRow: LocalRanker & { isUser?: boolean } = {
    name: studentName.trim() || (medium === 'hi' ? 'आप (PadhaiPath छात्र)' : 'You (PadhaiPath Scholar)'),
    city: selectedCity,
    exam: userTargetExam || 'DSSSB MTS',
    points: userPoints,
    dailyHours: plannedHoursPerDay,
    isUser: true,
  };

  const leaderboard: (LocalRanker & { isUser?: boolean })[] = [
    ...baseSeed,
    userRow,
  ].sort((a, b) => b.points - a.points);

  const userRankIndex = leaderboard.findIndex((r) => r.isUser);
  const userRank = userRankIndex + 1;
  const topper = leaderboard[0];
  const pointsGap = Math.max(0, topper.points - userPoints);

  // Catch-up calculation: 25 pts per study hour + 30 pts per quiz
  const dailyPointsRate = Math.round(plannedHoursPerDay * 25 + plannedQuizzesPerDay * 30);
  const topperDailyPace = Math.round(topper.dailyHours * 12); // net relative gain factor
  const netGainPerDay = Math.max(25, dailyPointsRate - topperDailyPace);
  const daysToBeatTopper = pointsGap === 0 ? 0 : Math.ceil(pointsGap / netGainPerDay);

  return (
    <div className="space-y-6">
      {/* Location Selector Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? 'जिला रैंक व कैच-अप कैलकुलेटर' : 'District Rank & Catch-Up Calculator'}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {medium === 'hi'
                ? 'अपने राज्य, जिले और शहर के छात्रों के साथ अपनी रैंक देखें'
                : 'Select your State, District, and City to compare your local study rank'}
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 dark:bg-indigo-950/50">
            <Trophy className="h-5 w-5 text-[#10b981]" />
            <div>
              <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                {medium === 'hi' ? 'आपकी स्थानीय रैंक' : 'Your Local Rank'}
              </p>
              <p className="font-display text-lg font-bold text-[#312e81] dark:text-white font-mono-tabular">
                #{userRank} / {leaderboard.length} · {selectedCity}
              </p>
            </div>
          </div>
        </div>

        {/* Cascading State / District / City Selectors */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="rank-state" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'राज्य (State)' : 'State'}
            </label>
            <select
              id="rank-state"
              value={stateObj.state}
              onChange={(e) => handleStateSelect(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {INDIA_LOCATIONS.map((s) => (
                <option key={s.state} value={s.state}>
                  {s.state}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rank-district" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'जिला (District)' : 'District'}
            </label>
            <select
              id="rank-district"
              value={districtObj.name}
              onChange={(e) => handleDistrictSelect(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {stateObj.districts.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rank-city" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'शहर / कस्बा (City)' : 'City / Town'}
            </label>
            <select
              id="rank-city"
              value={districtObj.cities.includes(selectedCity) ? selectedCity : districtObj.cities[0]}
              onChange={(e) => onLocationChange(stateObj.state, districtObj.name, e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {districtObj.cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rank-exam" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'आपकी लक्ष्य परीक्षा' : 'Your Target Exam'}
            </label>
            <input
              id="rank-exam"
              type="text"
              value={userTargetExam}
              onChange={(e) => onTargetExamChange(e.target.value)}
              placeholder="e.g. DSSSB MTS"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Split: District Leaderboard + Catch-Up Calculator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Leaderboard */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <MapPin className="h-4 w-4 text-[#10b981]" />
              <span>
                {districtObj.name} · {selectedCity} {medium === 'hi' ? 'लीडरबोर्ड' : 'Leaderboard'}
              </span>
            </h2>
            <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
              {medium === 'hi' ? 'आपका स्कोर:' : 'Your Score:'} {userPoints} pts
            </span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">{medium === 'hi' ? 'रैंक' : 'Rank'}</th>
                  <th className="py-2 pr-3 font-semibold">{medium === 'hi' ? 'छात्र' : 'Student'}</th>
                  <th className="py-2 pr-3 font-semibold">{medium === 'hi' ? 'शहर / परीक्षा' : 'City · Exam'}</th>
                  <th className="py-2 text-right font-semibold">{medium === 'hi' ? 'अंक' : 'Points'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {leaderboard.map((row, index) => (
                  <tr
                    key={`${row.name}-${index}`}
                    className={
                      row.isUser
                        ? 'bg-emerald-50/70 font-semibold text-slate-900 dark:bg-emerald-950/30 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="py-3 pr-3 font-mono-tabular font-bold">#{index + 1}</td>
                    <td className="py-3 pr-3">
                      {row.name}
                      {row.isUser && (
                        <span className="ml-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          ({medium === 'hi' ? 'आप' : 'You'})
                        </span>
                      )}
                    </td>
                    <td className="py-3 pr-3 text-xs text-slate-500 dark:text-slate-400">
                      {row.city} · {row.exam}
                    </td>
                    <td className="py-3 text-right font-mono-tabular font-semibold">
                      {row.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            {medium === 'hi'
              ? 'टिप: लेक्चर पूरा करने (+50), पोमोडोरो सत्र (+30) और क्विज़ पास करने (+100) से आपके अंक बढ़ते हैं।'
              : 'Earn points automatically: +50 per completed lecture, +30 per Pomodoro session, +100 per passed quiz.'}
          </p>
        </section>

        {/* Catch-Up Calculator */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <Calculator className="h-4 w-4 text-[#312e81] dark:text-emerald-400" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? 'टॉपर कैच-अप कैलकुलेटर' : 'Topper Catch-Up Calculator'}
            </h2>
          </div>

          <div className="rounded-xl bg-[#312e81] p-5 text-white">
            <p className="text-xs font-medium text-indigo-200">
              {medium === 'hi'
                ? `जिला टॉपर (${topper.name}) को पछाड़ने में लगने वाले दिन`
                : `Estimated days to beat District Topper (${topper.name})`}
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold font-mono-tabular">
                {daysToBeatTopper}
              </span>
              <span className="text-sm font-semibold text-emerald-300">
                {medium === 'hi' ? 'दिन' : daysToBeatTopper === 1 ? 'day' : 'days'}
              </span>
            </div>
            <p className="mt-2 text-xs text-indigo-100">
              {pointsGap === 0
                ? medium === 'hi'
                  ? 'बधाई हो! आप वर्तमान में जिले में #1 स्थान पर हैं।'
                  : 'You are currently #1 in your district!'
                : medium === 'hi'
                ? `वर्तमान अंतर: ${pointsGap} अंक · आपकी दैनिक बढ़त: +${netGainPerDay} अंक/दिन`
                : `Current gap: ${pointsGap} pts · Net catch-up pace: +${netGainPerDay} pts/day`}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="calc-hours" className="text-slate-700 dark:text-slate-300">
                  {medium === 'hi' ? 'दैनिक अध्ययन घंटे' : 'Your Daily Study Hours'}
                </label>
                <span className="font-mono-tabular text-[#312e81] dark:text-emerald-400">
                  {plannedHoursPerDay} hrs/day
                </span>
              </div>
              <input
                id="calc-hours"
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={plannedHoursPerDay}
                onChange={(e) => setPlannedHoursPerDay(Number(e.target.value))}
                className="mt-2 w-full accent-[#10b981]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="calc-quizzes" className="text-slate-700 dark:text-slate-300">
                  {medium === 'hi' ? 'दैनिक अभ्यास क्विज़' : 'Daily Practice Quizzes'}
                </label>
                <span className="font-mono-tabular text-[#312e81] dark:text-emerald-400">
                  {plannedQuizzesPerDay} quizzes/day
                </span>
              </div>
              <input
                id="calc-quizzes"
                type="range"
                min={0}
                max={6}
                step={1}
                value={plannedQuizzesPerDay}
                onChange={(e) => setPlannedQuizzesPerDay(Number(e.target.value))}
                className="mt-2 w-full accent-[#312e81]"
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <TrendingUp className="h-4 w-4 text-[#10b981] shrink-0 mt-0.5" />
            <span>
              {medium === 'hi'
                ? `यदि आप रोज़ ${plannedHoursPerDay} घंटे पढ़ें और ${plannedQuizzesPerDay} क्विज़ हल करें, तो आप प्रतिदिन ~${dailyPointsRate} अंक अर्जित करेंगे।`
                : `Studying ${plannedHoursPerDay} hrs/day and completing ${plannedQuizzesPerDay} quizzes/day earns ~${dailyPointsRate} pts/day.`}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
