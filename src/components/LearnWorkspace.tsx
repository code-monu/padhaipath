import { useEffect, useRef, useState } from 'react';
import {
  Search,
  PlayCircle,
  Bookmark,
  BookmarkCheck,
  Volume2,
  Square,
  Printer,
  CheckCircle2,
  FileText,
  PenTool,
  MessageSquare,
  Award,
  Sparkles,
  ExternalLink,
  Video,
  BookX,
  Check,
  Compass,
  UserCheck,
  BookOpenCheck,
  Bell,
  Loader2,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  parseYouTubeUrl,
  buildYouTubeEmbedUrl,
  type YouTubeSearchResult,
} from '../utils/youtube.ts';
import {
  COURSES,
  STREAM_CATEGORIES,
  createDynamicCourse,
  findMatchingCourses,
} from '../data/curriculum.ts';
import { LATEST_EXAM_ALERTS } from '../data/examAlerts.ts';
import { TODAY_CURRENT_AFFAIRS, TODAY_DAILY_VOCAB } from '../data/dailyBriefing.ts';
import { useLocalStorage } from '../hooks/useLocalStorage.ts';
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
import { MarkdownRenderer, stripMarkdownForSpeech } from './MarkdownRenderer.tsx';
import {
  generateDetailedNotesDirect,
  type GeneratedLectureNotes,
} from '../utils/geminiClient.ts';

interface LearnWorkspaceProps {
  medium: Medium;
  activeCourse: CourseItem | null;
  onSelectCourse: (course: CourseItem | null) => void;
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

function buildLectureSearchQuery(
  _course: CourseItem,
  lectureTitle: string,
  medium: Medium
): string {
  const cleanTitle = lectureTitle.replace(/^(?:Lecture|लेक्चर)\s*\d+\s*:\s*/i, '').trim();
  const suffix = medium === 'hi' && /[\u0900-\u097F]/.test(cleanTitle) ? 'lecture hindi' : 'lecture';
  return `${cleanTitle} ${suffix}`.replace(/\s+/g, ' ').trim();
}

export function LearnWorkspace({
  medium,
  activeCourse,
  onSelectCourse,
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
  const [selectedCategory, setSelectedCategory] = useState<StreamCategoryId>('school');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLectureIdx, setActiveLectureIdx] = useState(0);
  const [videoTab, setVideoTab] = useState<VideoSubTab>('notes');
  const [showSimpleExample, setShowSimpleExample] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showHomeMistakes, setShowHomeMistakes] = useState(false);
  const [briefingTab, setBriefingTab] = useState<'affairs' | 'vocab'>('affairs');
  const [briefingReadDate, setBriefingReadDate] = useLocalStorage<string>(
    'padhaipath_daily_briefing_date',
    ''
  );

  // Live YouTube search & pasted video/playlist link controls
  const [playlistInput, setPlaylistInput] = useState('');
  const [customEmbedUrl, setCustomEmbedUrl] = useState<string | null>(null);
  const [customPlayingMeta, setCustomPlayingMeta] = useState<{
    videoId?: string;
    title: string;
    channel?: string;
    duration?: string;
    isPlaylist?: boolean;
  } | null>(null);
  const [searchResults, setSearchResults] = useState<YouTubeSearchResult[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchReqIdRef = useRef(0);
  const searchCacheRef = useRef<Map<string, YouTubeSearchResult[]>>(new Map());

  // AI-generated detailed Markdown notes cached in localStorage
  const [aiNotesCache, setAiNotesCache] = useLocalStorage<Record<string, GeneratedLectureNotes>>(
    'padhaipath_ai_notes_v1',
    {}
  );
  const [notesGeneratingKey, setNotesGeneratingKey] = useState<string | null>(null);
  const attemptedNotesKeysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeCourse?.id, activeLectureIdx, medium]);

  async function fetchDirectYouTubeResults(query: string): Promise<YouTubeSearchResult[]> {
    const env =
      typeof import.meta !== 'undefined' && import.meta.env
        ? (import.meta.env as Record<string, string | undefined>)
        : {};
    const apiKey = (env.VITE_YOUTUBE_API_KEY || env.VITE_GEMINI_API_KEY || '').trim();
    if (!apiKey) return [];

    try {
      const apiUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&videoEmbeddable=true&q=${encodeURIComponent(
        query
      )}&key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(apiUrl);
      if (!res.ok) return [];
      const data = (await res.json()) as {
        items?: Array<{
          id?: { videoId?: string };
          snippet?: {
            title?: string;
            channelTitle?: string;
            thumbnails?: { medium?: { url?: string }; default?: { url?: string } };
          };
        }>;
      };
      if (!Array.isArray(data.items)) return [];
      return data.items
        .map((item): YouTubeSearchResult | null => {
          const videoId = item.id?.videoId;
          const title = item.snippet?.title;
          if (!videoId || !title) return null;
          return {
            videoId,
            title,
            channel: item.snippet?.channelTitle || 'YouTube',
            duration: 'Lecture',
            thumbnail:
              item.snippet?.thumbnails?.medium?.url ||
              item.snippet?.thumbnails?.default?.url ||
              `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
          };
        })
        .filter((x): x is YouTubeSearchResult => x !== null);
    } catch {
      return [];
    }
  }

  async function runYouTubeSearch(query: string, autoPlayFirst = false, fallbackEmbedSearch = false) {
    const trimmed = query.trim();
    if (!trimmed) return;
    const reqId = ++searchReqIdRef.current;

    const cached = searchCacheRef.current.get(trimmed);
    if (cached && cached.length > 0) {
      setSearchLoading(false);
      setSearchResults(cached);
      if (autoPlayFirst && cached[0]) {
        const first = cached[0];
        setCustomEmbedUrl(
          `https://www.youtube-nocookie.com/embed/${encodeURIComponent(first.videoId)}?autoplay=1&rel=0`
        );
        setCustomPlayingMeta({
          videoId: first.videoId,
          title: first.title,
          channel: first.channel,
          duration: first.duration,
        });
      }
      return;
    }

    if (fallbackEmbedSearch) {
      setSearchLoading(true);
    }

    const results = await fetchDirectYouTubeResults(trimmed);
    if (reqId !== searchReqIdRef.current) return;
    setSearchLoading(false);

    if (results.length > 0) {
      searchCacheRef.current.set(trimmed, results);
      setSearchResults(results);
      if (autoPlayFirst || fallbackEmbedSearch) {
        const first = results[0];
        setCustomEmbedUrl(
          `https://www.youtube-nocookie.com/embed/${encodeURIComponent(first.videoId)}?autoplay=1&rel=0`
        );
        setCustomPlayingMeta({
          videoId: first.videoId,
          title: first.title,
          channel: first.channel,
          duration: first.duration,
        });
      }
      return;
    }

    setSearchResults([]);
    if (fallbackEmbedSearch) {
      const normalizedQuery = /\blecture\b/i.test(trimmed) ? trimmed : `${trimmed} lecture`;
      setCustomEmbedUrl(
        `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(
          normalizedQuery
        )}&rel=0`
      );
      setCustomPlayingMeta({
        title: normalizedQuery,
        channel: 'YouTube Search',
      });
    }
  }

  useEffect(() => {
    searchReqIdRef.current += 1;
    setCustomEmbedUrl(null);
    setCustomPlayingMeta(null);

    if (activeCourse) {
      const lec = activeCourse.lectures[activeLectureIdx] || activeCourse.lectures[0];
      const autoQuery = buildLectureSearchQuery(activeCourse, lec.title[medium], medium);
      setPlaylistInput(autoQuery);
      void runYouTubeSearch(autoQuery, true, false);
    } else {
      setSearchResults([]);
      setSearchLoading(false);
    }
  }, [activeCourse?.id, activeLectureIdx, medium]);

  async function triggerAiNotesGeneration(course: CourseItem, lectureIdx: number, force = false) {
    const lec = course.lectures[lectureIdx] || course.lectures[0];
    if (!lec) return;
    const noteKey = `${course.id}::${lec.id}::${medium}`;
    if (!force && (aiNotesCache[noteKey] || attemptedNotesKeysRef.current.has(noteKey))) {
      return;
    }
    attemptedNotesKeysRef.current.add(noteKey);
    setNotesGeneratingKey(noteKey);
    try {
      const generated = await generateDetailedNotesDirect({
        courseTitle: course.title[medium],
        lectureTitle: lec.title[medium],
        medium,
      });
      setAiNotesCache((prev) => ({
        ...prev,
        [noteKey]: generated,
      }));
    } catch {
      // Silently keep structured topic-specific notes if offline or unconfigured
    } finally {
      setNotesGeneratingKey((curr) => (curr === noteKey ? null : curr));
    }
  }

  useEffect(() => {
    if (activeCourse && (videoTab === 'notes' || videoTab === 'handwritten')) {
      void triggerAiNotesGeneration(activeCourse, activeLectureIdx, false);
    }
  }, [activeCourse?.id, activeLectureIdx, medium, videoTab]);

  const filteredCategoryCourses = COURSES.filter((c) => c.category === selectedCategory);
  const searchMatches = findMatchingCourses(searchQuery);

  function openCourse(course: CourseItem) {
    onSelectCourse(course);
    setActiveLectureIdx(0);
    setVideoTab('notes');
    setSearchQuery('');
    setShowHomeMistakes(false);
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

  function handleVideoSearchOrPaste(e: React.FormEvent) {
    e.preventDefault();
    const raw = playlistInput.trim();
    if (!raw) return;

    const parsedLink = parseYouTubeUrl(raw);
    if (parsedLink) {
      searchReqIdRef.current += 1;
      setSearchLoading(false);
      setSearchResults([]);
      setCustomEmbedUrl(buildYouTubeEmbedUrl(parsedLink, true));
      setCustomPlayingMeta({
        videoId: parsedLink.kind !== 'playlist' ? parsedLink.videoId : undefined,
        title:
          parsedLink.kind === 'playlist'
            ? medium === 'hi'
              ? 'पेस्ट की गई YouTube प्लेलिस्ट'
              : 'Pasted YouTube Teacher Playlist'
            : parsedLink.kind === 'video_playlist'
            ? medium === 'hi'
              ? 'पेस्ट किया गया YouTube वीडियो व प्लेलिस्ट'
              : 'Pasted YouTube Video & Playlist'
            : medium === 'hi'
            ? 'पेस्ट किया गया YouTube वीडियो'
            : 'Pasted YouTube Video',
        channel:
          parsedLink.kind === 'playlist' || parsedLink.kind === 'video_playlist'
            ? `Playlist ID: ${parsedLink.playlistId}`
            : `Video ID: ${parsedLink.videoId}`,
        isPlaylist: parsedLink.kind !== 'video',
      });
      return;
    }

    void runYouTubeSearch(raw, true, true);
  }

  function handleSelectSearchCard(item: YouTubeSearchResult) {
    setCustomEmbedUrl(
      `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.videoId)}?autoplay=1&rel=0`
    );
    setCustomPlayingMeta({
      videoId: item.videoId,
      title: item.title,
      channel: item.channel,
      duration: item.duration,
    });
  }

  function handleResetToBuiltInVideo() {
    setCustomEmbedUrl(null);
    setCustomPlayingMeta(null);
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
    const defaultLectureQuery = buildLectureSearchQuery(
      activeCourse,
      lecture.title[medium],
      medium
    );
    const fallbackSearchQuery =
      parseYouTubeUrl(playlistInput)
        ? defaultLectureQuery
        : playlistInput.trim() || defaultLectureQuery;

    const directEmbedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
      lecture.videoId
    )}?rel=0`;
    const activeEmbedSrc = customEmbedUrl || directEmbedUrl;

    const parsedExternal = parseYouTubeUrl(playlistInput);
    const youtubeExternalUrl = parsedExternal
      ? playlistInput.trim()
      : customPlayingMeta?.videoId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(customPlayingMeta.videoId)}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(fallbackSearchQuery)}`;

    const favId = `${activeCourse.id}-${lecture.id}`;
    const isFavorited = favoritePlaylists.some((f) => f.id === favId);
    const isLectureDone = completedLectures.includes(lecture.id);

    const noteKey = `${activeCourse.id}::${lecture.id}::${medium}`;
    const aiNotes = aiNotesCache[noteKey];
    const isGeneratingNotes = notesGeneratingKey === noteKey;
    const displayedNotes: GeneratedLectureNotes = aiNotes || {
      introduction: lecture.introduction[medium],
      keyPoints: lecture.keyPoints[medium],
      formulasOrCode: lecture.formulasOrCode[medium],
      simpleExample: lecture.simpleExample[medium],
      examTricks: lecture.examTricks[medium],
      practiceQuestions: lecture.practiceQuestions[medium],
    };

    const speechText = stripMarkdownForSpeech(
      [
        lecture.title[medium],
        displayedNotes.introduction,
        ...displayedNotes.keyPoints,
        showSimpleExample ? displayedNotes.simpleExample : '',
        ...displayedNotes.examTricks,
        ...displayedNotes.practiceQuestions,
      ]
        .filter(Boolean)
        .join('. ')
    );

    return (
      <div className="space-y-6">
        {/* Top Workspace Bar with Clear "← Back" Button */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between no-print">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSelectCourse(null)}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
            >
              {medium === 'hi' ? '← वापस' : '← Back'}
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white break-words">
                {activeCourse.title[medium]}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {activeCourse.teacherChannel[medium]} · {activeCourse.lectures.length}{' '}
                {medium === 'hi' ? 'लेक्चर' : 'Lectures'}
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
                playlistQuery: fallbackSearchQuery,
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
                ? 'पसंदीदा प्लेलिस्ट सेव करें'
                : 'Save Favorite Playlist'}
            </span>
          </button>
        </div>

        {/* 3-Card Roadmap Guide: Which Exam to Give? / Age & Eligibility / Syllabus & Official Link */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3 no-print">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-[#312e81] dark:text-emerald-400">
              <Compass className="h-4 w-4 shrink-0" />
              <span>
                {medium === 'hi'
                  ? 'कौन-सी परीक्षा दें? (क्रमबद्ध रोडमैप)'
                  : 'Which Exam to Give? (Step-by-Step Ladder)'}
              </span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {activeCourse.roadmap.ladder[medium].map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-[#312e81] dark:text-emerald-400">
              <UserCheck className="h-4 w-4 shrink-0" />
              <span>{medium === 'hi' ? 'आयु सीमा एवं पात्रता' : 'Age & Eligibility'}</span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {activeCourse.roadmap.eligibility[medium]}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#312e81] dark:text-emerald-400">
                <BookOpenCheck className="h-4 w-4 shrink-0" />
                <span>
                  {medium === 'hi'
                    ? 'पाठ्यक्रम एवं आधिकारिक वेबसाइट'
                    : 'Syllabus & Official Website Link'}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {activeCourse.roadmap.syllabusSummary[medium]}
              </p>
            </div>
            <a
              href={activeCourse.roadmap.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#10b981] hover:underline"
            >
              <span>{activeCourse.roadmap.officialLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Video Player + 10-Lecture Queue */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start no-print">
          <div className="lg:col-span-8 min-w-0 space-y-3">
            {/* Search YouTube Videos OR Paste Any Video / Playlist URL */}
            <form
              onSubmit={handleVideoSearchOrPaste}
              className="flex flex-col sm:flex-row gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={playlistInput}
                  onChange={(e) => setPlaylistInput(e.target.value)}
                  placeholder={
                    medium === 'hi'
                      ? 'विषय खोजें (जैसे: DSSSB MTS Maths) या YouTube वीडियो/प्लेलिस्ट लिंक पेस्ट करें...'
                      : 'Search topic (e.g. Operating System) OR paste YouTube video / playlist URL...'
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs sm:text-sm text-slate-900 focus:border-[#312e81] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="submit"
                  disabled={searchLoading}
                  className="flex items-center gap-1.5 rounded-lg bg-[#312e81] px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {searchLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Video className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {parseYouTubeUrl(playlistInput)
                      ? medium === 'hi'
                        ? 'पेस्ट लिंक चलाएं'
                        : 'Play Pasted Link'
                      : medium === 'hi'
                      ? 'YouTube वीडियो खोजें'
                      : 'Search YouTube'}
                  </span>
                </button>
                {customEmbedUrl && (
                  <button
                    type="button"
                    onClick={handleResetToBuiltInVideo}
                    className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{medium === 'hi' ? 'बिल्ट-इन लेक्चर' : 'Built-in Lesson'}</span>
                  </button>
                )}
              </div>
            </form>

            {/* Video Embed */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800">
              {searchLoading && !customEmbedUrl ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center text-white">
                  <Loader2 className="h-8 w-8 animate-spin text-[#10b981]" />
                  <p className="text-xs sm:text-sm font-semibold">
                    {medium === 'hi'
                      ? 'सही लेक्चर वीडियो लोड हो रहा है...'
                      : 'Loading matching lecture video...'}
                  </p>
                  <p className="max-w-md truncate text-[11px] text-slate-400">
                    {playlistInput}
                  </p>
                </div>
              ) : (
                <iframe
                  key={activeEmbedSrc}
                  src={activeEmbedSrc}
                  title={customPlayingMeta?.title || lecture.title[medium]}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              )}
            </div>

            {/* Video Controls & Open on YouTube Button */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 xl:flex-row xl:items-center xl:justify-between dark:border-slate-800 dark:bg-slate-900">
              <div className="w-full min-w-0 xl:flex-1">
                <h2 className="text-sm sm:text-base font-semibold leading-snug text-slate-900 dark:text-white break-words">
                  {customPlayingMeta ? customPlayingMeta.title : lecture.title[medium]}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {customPlayingMeta
                    ? [
                        customPlayingMeta.channel,
                        customPlayingMeta.duration,
                        `${medium === 'hi' ? 'लेक्चर' : 'Lecture'} ${lecture.number}/10`,
                      ]
                        .filter(Boolean)
                        .join(' · ')
                    : `${medium === 'hi' ? 'लेक्चर' : 'Lecture'} ${lecture.number}/10 · ${lecture.duration}`}
                </p>
              </div>

              <div className="flex w-full flex-wrap items-center gap-2 xl:w-auto xl:shrink-0">
                <a
                  href={youtubeExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#312e81] dark:text-emerald-400 shrink-0" />
                  <span>{medium === 'hi' ? 'YouTube पर खोलें' : 'Open on YouTube'}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onToggleLectureComplete(lecture.id)}
                  className={`flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isLectureDone
                      ? 'bg-[#10b981] text-white'
                      : 'bg-[#312e81] text-white hover:bg-indigo-800'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {isLectureDone
                      ? medium === 'hi' ? 'पूर्ण हो गया ✓' : 'Completed ✓'
                      : medium === 'hi' ? 'पूर्ण चिह्नित करें' : 'Mark Completed'}
                  </span>
                </button>
              </div>
            </div>

            {/* Live Clickable Search Results Video Cards */}
            {searchResults.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#312e81] dark:text-emerald-400">
                    {medium === 'hi'
                      ? `मिलते-जुलते लेक्चर वीडियो (${searchResults.length}) — कोई भी चुनें`
                      : `Matching Lecture Videos (${searchResults.length}) — Click Any to Switch`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchResults([])}
                    className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>{medium === 'hi' ? 'बंद करें' : 'Hide'}</span>
                  </button>
                </div>

                <div className="grid max-h-64 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                  {searchResults.map((item) => {
                    const isPlayingCard = customPlayingMeta?.videoId === item.videoId;
                    return (
                      <button
                        key={item.videoId}
                        type="button"
                        onClick={() => handleSelectSearchCard(item)}
                        className={`flex items-start gap-2.5 rounded-lg border p-2 text-left transition-colors cursor-pointer ${
                          isPlayingCard
                            ? 'border-[#10b981] bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/30'
                            : 'border-slate-200 bg-slate-50 hover:border-[#312e81] hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:hover:border-emerald-500'
                        }`}
                      >
                        <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-md bg-slate-900">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute bottom-1 right-1 rounded bg-slate-950/85 px-1.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-white">
                            {item.duration}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                            {item.title}
                          </p>
                          <p className="mt-1 truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {item.channel}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 10 Sequential Lectures Sidebar */}
          <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {medium === 'hi' ? '10 क्रमिक लेक्चर' : '10 Sequential Lectures'}
              </h3>
              <span className="text-xs font-mono-tabular font-semibold text-[#10b981]">
                {activeCourse.lectures.filter((l) => completedLectures.includes(l.id)).length}/
                {activeCourse.lectures.length}
              </span>
            </div>
            <div className="mt-3 max-h-[430px] overflow-y-auto space-y-2 pr-1">
              {activeCourse.lectures.map((item, idx) => {
                const active = idx === activeLectureIdx;
                const done = completedLectures.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLectureIdx(idx)}
                    className={`flex w-full items-start gap-3 rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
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
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Under-Video Learning Panel */}
        <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 print:border-0 print:bg-white">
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
                  label: medium === 'hi' ? 'क्विज़ व मिस्टेक नोटबुक' : 'Quiz & Mistake Notebook',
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

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void triggerAiNotesGeneration(activeCourse, activeLectureIdx, true)}
                      disabled={isGeneratingNotes}
                      className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-[#312e81] hover:bg-indigo-100 disabled:opacity-60 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 cursor-pointer"
                    >
                      {isGeneratingNotes ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isGeneratingNotes
                          ? medium === 'hi'
                            ? 'AI नोट्स बन रहे हैं...'
                            : 'Generating AI Notes...'
                          : medium === 'hi'
                          ? '✨ AI नोट्स अपडेट करें'
                          : '✨ Refresh AI Notes'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="flex items-center gap-1.5 rounded-lg bg-[#312e81] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>
                        {medium === 'hi' ? '📄 PDF नोट्स डाउनलोड करें' : '📄 Download PDF Notes'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Print-ready PadhaiPath Branded 5-Section Structured Notes */}
                <div className="space-y-5">
                  <div className="border-b-2 border-[#312e81]/20 pb-3 dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold tracking-wide uppercase text-[#10b981]">
                        PadhaiPath · {activeCourse.title[medium]}
                      </p>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {medium === 'hi' ? 'हिंदी माध्यम' : 'English Medium'} · {lecture.duration}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lecture.title[medium]}
                    </h3>
                  </div>

                  {/* 1. Introduction */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#312e81] dark:text-emerald-400">
                      {medium === 'hi' ? '1. परिचय (Introduction)' : '1. Introduction'}
                    </h4>
                    <MarkdownRenderer content={displayedNotes.introduction} className="mt-1.5" />
                  </div>

                  {/* 2. Key Concepts */}
                  <div className="space-y-2.5">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#312e81] dark:text-emerald-400">
                      {medium === 'hi' ? '2. मुख्य अवधारणाएं (Key Concepts)' : '2. Key Concepts'}
                    </h4>
                    <ul className="space-y-2.5">
                      {displayedNotes.keyPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/40"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 font-mono-tabular text-xs font-bold text-[#312e81] dark:bg-indigo-950 dark:text-emerald-400">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <MarkdownRenderer content={pt} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3. Important Formulas / Code Examples */}
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#312e81] dark:text-emerald-400">
                      {medium === 'hi'
                        ? '3. महत्वपूर्ण सूत्र एवं कोड उदाहरण (Formulas / Code Examples)'
                        : '3. Important Formulas / Code Examples'}
                    </h4>
                    <MarkdownRenderer content={displayedNotes.formulasOrCode} />

                    {showSimpleExample && displayedNotes.simpleExample && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                        <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                          {medium === 'hi' ? 'हल किया गया सरल उदाहरण' : 'Worked Simple Example'}
                        </p>
                        <MarkdownRenderer content={displayedNotes.simpleExample} />
                      </div>
                    )}
                  </div>

                  {/* 4. Exam Tricks */}
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30 space-y-2">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#312e81] dark:text-indigo-300">
                      {medium === 'hi' ? '4. परीक्षा शॉर्ट ट्रिक्स (Exam Tricks)' : '4. Exam Tricks'}
                    </h4>
                    <ul className="space-y-2">
                      {displayedNotes.examTricks.map((trick, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 text-xs font-bold text-[#10b981] shrink-0">★</span>
                          <div className="min-w-0 flex-1">
                            <MarkdownRenderer content={trick} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 5. Practice Questions */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950 space-y-2.5">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#312e81] dark:text-emerald-400">
                      {medium === 'hi'
                        ? '5. अभ्यास प्रश्न एवं PYQ (Practice Questions)'
                        : '5. Practice Questions & PYQs'}
                    </h4>
                    <div className="space-y-2.5">
                      {displayedNotes.practiceQuestions.map((qText, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <MarkdownRenderer content={qText} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {videoTab === 'handwritten' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 no-print">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isGeneratingNotes
                      ? medium === 'hi'
                        ? 'AI से विस्तृत कॉपी नोट्स तैयार हो रहे हैं...'
                        : 'Generating detailed AI copy notes...'
                      : medium === 'hi'
                      ? 'रंगीन हाइलाइटर और मार्जिन के साथ छात्रों की रिवीजन कॉपी'
                      : 'Lined student register format with highlighter accents & quick-revision margins'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void triggerAiNotesGeneration(activeCourse, activeLectureIdx, true)}
                      disabled={isGeneratingNotes}
                      className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-[#312e81] hover:bg-indigo-100 disabled:opacity-60 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 cursor-pointer"
                    >
                      {isGeneratingNotes ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      <span>{medium === 'hi' ? '✨ नया AI कॉपी नोट' : '✨ Refresh AI Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="flex items-center gap-1.5 rounded-lg bg-[#312e81] px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>{medium === 'hi' ? 'कॉपी नोट्स प्रिंट करें' : 'Print Copy Notes'}</span>
                    </button>
                  </div>
                </div>

                <div className="print-only-area notebook-paper rounded-xl border border-amber-200/90 py-5 pl-12 pr-4 sm:py-7 sm:pl-20 sm:pr-7 dark:border-slate-700">
                  {/* Decorative spiral/register binder holes inside left margin */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 sm:left-4 top-8 bottom-8 flex flex-col justify-between"
                  >
                    {[0, 1, 2, 3, 4].map((dot) => (
                      <span
                        key={dot}
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full border border-slate-300 bg-slate-100 shadow-inner dark:border-slate-600 dark:bg-slate-950"
                      />
                    ))}
                  </div>

                  {/* Notebook Top Header */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-red-400/50 pb-2">
                    <span className="font-handwriting text-xl sm:text-2xl font-bold text-[#312e81] dark:text-indigo-300">
                      {activeCourse.title[medium]} — {lecture.title[medium]}
                    </span>
                    <span className="font-handwriting text-base sm:text-lg font-bold text-red-600 dark:text-red-400">
                      Page #{lecture.number} · {lecture.duration}
                    </span>
                  </div>

                  <div className="mt-4 space-y-5 font-handwriting text-[1.15rem] sm:text-[1.25rem] leading-[2rem] text-slate-800 dark:text-slate-100">
                    {/* 1. Intro */}
                    <div>
                      <span className="ink-highlight-yellow font-bold text-[#312e81] dark:text-amber-200">
                        {medium === 'hi' ? '1. परिचय:' : '1. Intro:'}
                      </span>
                      <MarkdownRenderer content={displayedNotes.introduction} variant="notebook" className="mt-1" />
                    </div>

                    {/* 2. Key Concepts */}
                    <div>
                      <span className="ink-highlight-green font-bold text-emerald-950 dark:text-emerald-200">
                        {medium === 'hi' ? '2. मुख्य बिंदु (Key Concepts):' : '2. Key Concepts:'}
                      </span>
                      <div className="mt-1 space-y-1">
                        {displayedNotes.keyPoints.map((line, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="font-bold text-red-600 dark:text-red-400 shrink-0">→</span>
                            <MarkdownRenderer content={line} variant="notebook" className="min-w-0 flex-1" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 3. Formula / Code Box */}
                    <div className="rounded-xl border-2 border-dashed border-emerald-600/70 bg-emerald-50/60 p-3.5 sm:p-4 dark:bg-emerald-950/30">
                      <span className="ink-highlight-yellow text-base sm:text-lg font-bold text-[#312e81] dark:text-amber-200">
                        {medium === 'hi' ? '3. सूत्र / कोड बॉक्स:' : '3. Formula / Code Box:'}
                      </span>
                      <div className="mt-2">
                        <MarkdownRenderer content={displayedNotes.formulasOrCode} />
                      </div>
                      {displayedNotes.simpleExample && (
                        <div className="mt-2 border-t border-emerald-300/60 pt-2 dark:border-emerald-800/60">
                          <MarkdownRenderer content={displayedNotes.simpleExample} variant="notebook" />
                        </div>
                      )}
                    </div>

                    {/* 4. Exam Tricks */}
                    <div>
                      <span className="ink-highlight-yellow font-bold text-[#312e81] dark:text-amber-200">
                        {medium === 'hi' ? '4. टॉपर्स एग्जाम ट्रिक्स ★' : '4. Topper Exam Tricks ★'}
                      </span>
                      <div className="mt-1 space-y-1">
                        {displayedNotes.examTricks.map((trick, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="font-bold text-[#10b981] shrink-0">★</span>
                            <MarkdownRenderer content={trick} variant="notebook" className="min-w-0 flex-1" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 5. Practice Questions */}
                    <div>
                      <span className="ink-highlight-green font-bold text-emerald-950 dark:text-emerald-200">
                        {medium === 'hi' ? '5. त्वरित अभ्यास प्रश्न ✓' : '5. Quick Practice Check ✓'}
                      </span>
                      <div className="mt-1 space-y-1">
                        {displayedNotes.practiceQuestions.map((q, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="font-bold text-[#312e81] dark:text-emerald-400 shrink-0">Q{i + 1}.</span>
                            <MarkdownRenderer
                              content={q.replace(/^\*\*(?:Q|प्रश्न)\s*\d+(?:\s*\(PYQ\))?[.:]*\*\*\s*/i, '')}
                              variant="notebook"
                              className="min-w-0 flex-1"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {videoTab === 'doubt' && (
              <DoubtChat
                key={`${activeCourse.id}-${lecture.id}`}
                courseTitle={activeCourse.title[medium]}
                lectureTitle={lecture.title[medium]}
                medium={medium}
              />
            )}

            {videoTab === 'quiz' && (
              <QuizAndCertificate
                key={activeCourse.id}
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

  // ================= CLEAN HOME SCREEN =================
  const unmasteredCount = mistakes.filter((m) => !m.mastered).length;
  const nowDate = new Date();
  const todayKey = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(nowDate.getDate()).padStart(2, '0')}`;
  const isBriefingDoneToday = briefingReadDate === todayKey;

  const briefingAudioText =
    briefingTab === 'affairs'
      ? TODAY_CURRENT_AFFAIRS.map(
          (item) => `${item.headline[medium]} ${item.examPoint[medium]}`
        ).join('. ')
      : TODAY_DAILY_VOCAB.map(
          (v) => `${v.word[medium]}. ${v.meaning[medium]}. ${v.usage[medium]}`
        ).join('. ');

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Compact Today's 5-Min Current Affairs & Daily Vocab Card */}
      <section className="rounded-2xl border border-indigo-200 bg-white p-4 sm:p-5 dark:border-indigo-900/60 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#312e81] dark:text-white">
              📅{' '}
              {medium === 'hi'
                ? 'आज के 5-मिनट करंट अफेयर्स व डेली वोकैब'
                : "Today's 5-Min Current Affairs & Daily Vocab"}
            </h2>
            <span className="text-[11px] font-mono-tabular font-semibold text-[#10b981]">
              {nowDate.toLocaleDateString(medium === 'hi' ? 'hi-IN' : 'en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setBriefingTab('affairs')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                  briefingTab === 'affairs'
                    ? 'bg-[#312e81] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {medium === 'hi' ? 'करंट अफेयर्स' : 'Current Affairs'}
              </button>
              <button
                type="button"
                onClick={() => setBriefingTab('vocab')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                  briefingTab === 'vocab'
                    ? 'bg-[#312e81] text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {medium === 'hi' ? 'डेली वोकैब' : 'Daily Vocab'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAudioToggle(briefingAudioText)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {isSpeaking ? <Square className="h-3 w-3" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">
                {isSpeaking
                  ? medium === 'hi' ? 'रोकें' : 'Stop'
                  : medium === 'hi' ? 'सुनें' : 'Listen'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setBriefingReadDate(isBriefingDoneToday ? '' : todayKey)}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isBriefingDoneToday
                  ? 'bg-[#10b981] text-white'
                  : 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {isBriefingDoneToday
                  ? medium === 'hi' ? 'आज पढ़ा ✓' : 'Done Today ✓'
                  : medium === 'hi' ? 'पढ़ लिया चिह्नित करें' : 'Mark Read'}
              </span>
            </button>
          </div>
        </div>

        {briefingTab === 'affairs' ? (
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {TODAY_CURRENT_AFFAIRS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#10b981]">
                  {item.tag[medium]}
                </p>
                <p className="mt-1 text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                  {item.headline[medium]}
                </p>
                <p className="mt-1.5 text-[11px] leading-snug text-[#312e81] dark:text-indigo-300">
                  {item.examPoint[medium]}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {TODAY_DAILY_VOCAB.map((voc) => (
              <div
                key={voc.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#312e81] dark:text-emerald-400">
                    {voc.word[medium]}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {voc.partOfSpeech[medium]}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-200">{voc.meaning[medium]}</p>
                <p className="mt-1 text-[11px] italic text-slate-600 dark:text-slate-400">
                  {voc.usage[medium]}
                </p>
                <p className="mt-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {voc.synonymOrNote[medium]}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Search Any Exam/Topic Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl flex-1 space-y-4">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {medium === 'hi'
                ? 'कोई भी परीक्षा या विषय खोजें और पढ़ाई शुरू करें'
                : 'Search any exam or topic to start learning'}
            </h1>

            <form onSubmit={handleInstantSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    medium === 'hi'
                      ? 'कोई भी परीक्षा/विषय लिखें (जैसे: DSSSB MTS, BTech Automobile, SSC CGL, NEET)...'
                      : 'Search Any Exam/Topic (e.g. DSSSB MTS, BTech Automobile, SSC CGL, NEET)...'
                  }
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#312e81] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#312e81] px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {medium === 'hi' ? '10-लेक्चर कोर्स खोलें' : 'Open 10-Lecture Course'}
              </button>
            </form>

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
                        {course.streamTag[medium]} · 10 {medium === 'hi' ? 'लेक्चर' : 'Lectures'}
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
                          ? `"${searchQuery}" के लिए 10-लेक्चर कोर्स खोलें`
                          : `Open 10-lecture course for "${searchQuery}"`}
                      </p>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400">
                        {medium === 'hi'
                          ? 'रोडमैप, वीडियो, PDF नोट्स, AI डाउट व क्विज़ सहित'
                          : 'Includes roadmap, sequential lectures, PDF notes, AI doubt & quiz'}
                      </p>
                    </div>
                    <PlayCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                  </button>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowHomeMistakes((p) => !p)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-[#312e81] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 cursor-pointer shrink-0"
          >
            <BookX className="h-4 w-4 text-[#10b981]" />
            <span>
              {medium === 'hi' ? 'मेरी मिस्टेक नोटबुक' : 'My Mistake Notebook'} ({unmasteredCount})
            </span>
          </button>
        </div>

        {/* Quick Revision Mistake Notebook Drawer on Home */}
        {showHomeMistakes && (
          <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {medium === 'hi' ? 'मेरी मिस्टेक नोटबुक (त्वरित रिवीजन)' : 'My Mistake Notebook (Quick Revision)'}
            </h2>
            {mistakes.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {medium === 'hi'
                  ? 'अभी कोई गलती सेव नहीं है। किसी भी कोर्स के क्विज़ में गलत उत्तर अपने-आप यहाँ सेव हो जाते हैं।'
                  : 'No mistakes saved yet. Wrong quiz answers are automatically saved here for quick revision.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {mistakes.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-4 ${
                      m.mastered
                        ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {m.courseTitle[medium]} · {m.savedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(m.id)}
                        className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold cursor-pointer ${
                          m.mastered
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-200'
                        }`}
                      >
                        <Check className="h-3 w-3" />
                        <span>{m.mastered ? (medium === 'hi' ? 'तैयार' : 'Mastered') : (medium === 'hi' ? 'सुधारें' : 'Mark Mastered')}</span>
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                      {m.question[medium]}
                    </p>
                    <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-400">
                      <strong>{medium === 'hi' ? 'सही उत्तर:' : 'Correct:'}</strong> {m.correctAnswer[medium]}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4 Stream Category Cards & Selected Stream Courses */}
      <section className="space-y-5">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STREAM_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#312e81] bg-[#312e81] text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-[#312e81] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-500'
                }`}
              >
                <div className="font-display text-base font-bold">{cat.label[medium]}</div>
                <div
                  className={`mt-1 text-xs ${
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
          {filteredCategoryCourses.map((course) => {
            const doneCount = course.lectures.filter((l) => completedLectures.includes(l.id)).length;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => openCourse(course)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#312e81] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500 transition-colors cursor-pointer"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {course.lectures.length} {medium === 'hi' ? 'लेक्चर' : 'Lectures'}
                    {doneCount > 0 && ` · ${doneCount}/10 ${medium === 'hi' ? 'पूर्ण' : 'done'}`}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 group-hover:text-[#312e81] dark:text-white dark:group-hover:text-emerald-400">
                    {course.title[medium]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {course.streamTag[medium]}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#10b981] dark:border-slate-800">
                  <span>{medium === 'hi' ? 'रोडमैप व क्लास खोलें' : 'Open Roadmap & Classes'}</span>
                  <PlayCircle className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Latest Exam & Form Alerts Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#10b981]" />
            <h2 className="font-display text-lg font-bold text-[#312e81] dark:text-white">
              🔔 {medium === 'hi' ? 'ताज़ा परीक्षा और फॉर्म अलर्ट' : 'Latest Exam & Form Alerts'}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {medium === 'hi'
              ? 'SSC · DSSSB · UPSSSC · वायु सेना · रेलवे · GATE'
              : 'SSC · DSSSB · UPSSSC · Indian Airforce · Railway · GATE'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {LATEST_EXAM_ALERTS.map((alert) => {
            const matchedCourse = findMatchingCourses(alert.courseSearchKeyword)[0];
            return (
              <div
                key={alert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#312e81] dark:text-indigo-300">
                      {alert.cycleTag}
                    </span>
                    <span className="text-[11px] font-semibold text-[#10b981]">
                      {alert.status[medium]}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {alert.examName[medium]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {alert.upcomingDate[medium]}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                  <a
                    href={alert.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#312e81] hover:underline dark:text-emerald-400"
                  >
                    <span>{medium === 'hi' ? 'आधिकारिक आवेदन लिंक' : 'Official Apply Link'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {matchedCourse && (
                    <button
                      type="button"
                      onClick={() => openCourse(matchedCourse)}
                      className="rounded-lg bg-[#10b981] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-600 cursor-pointer"
                    >
                      {medium === 'hi' ? 'तैयारी शुरू करें' : 'Start Prep'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved Favorite Teacher Playlists */}
      {favoritePlaylists.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            {medium === 'hi' ? 'सेव की गई पसंदीदा प्लेलिस्ट' : 'Saved Favorite Teacher Playlists'}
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
                    {fav.lectureTitle}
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
    </div>
  );
}
