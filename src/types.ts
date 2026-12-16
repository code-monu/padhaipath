export type Medium = 'hi' | 'en';
export type MainTab =
  | 'learn'
  | 'interview'
  | 'toppers'
  | 'scholarships'
  | 'colleges'
  | 'report'
  | 'books';
export type StreamCategoryId =
  | 'school'
  | 'btech'
  | 'govt'
  | 'career'
  | 'mba'
  | 'bca'
  | 'mtech_cse'
  | 'msc'
  | 'diploma'
  | 'iti'
  | 'cuet_ug'
  | 'cuet_pg';
export type InterviewTrackId = 'btech' | 'software' | 'data_analyst' | 'airforce';

export interface InterviewTurnRecord {
  questionNumber: number;
  topicTag: string;
  question: string;
  answer: string;
  score: number;
  feedback: string;
  idealAnswerTip: string;
}

export interface ExamAlert {
  id: string;
  examName: BilingualText;
  cycleTag: string;
  upcomingDate: BilingualText;
  status: BilingualText;
  applyUrl: string;
  courseSearchKeyword: string;
}

export interface BilingualText {
  en: string;
  hi: string;
}

export interface CourseRoadmap {
  ladder: {
    en: string[];
    hi: string[];
  };
  eligibility: BilingualText;
  syllabusSummary: BilingualText;
  officialUrl: string;
  officialLabel: string;
}

export interface LectureItem {
  id: string;
  number: number;
  title: BilingualText;
  duration: string;
  videoId: string;
  playlistTopic: string;
  introduction: BilingualText;
  keyPoints: {
    en: string[];
    hi: string[];
  };
  formulasOrCode: BilingualText;
  simpleExample: {
    en: string;
    hi: string;
  };
  examTricks: {
    en: string[];
    hi: string[];
  };
  practiceQuestions: {
    en: string[];
    hi: string[];
  };
  pyq: {
    en: string;
    hi: string;
  };
  handwrittenPoints: {
    en: string[];
    hi: string[];
  };
  formulaOrTrick: BilingualText;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: {
    en: string[];
    hi: string[];
  };
  correctIndex: number;
  explanation: BilingualText;
}

export interface CourseItem {
  id: string;
  category: StreamCategoryId;
  title: BilingualText;
  streamTag: BilingualText;
  keywords: string[];
  playlistTopic: string;
  teacherChannel: BilingualText;
  roadmap: CourseRoadmap;
  lectures: LectureItem[];
  quiz: QuizQuestion[];
}

export interface FavoritePlaylist {
  id: string;
  courseId: string;
  courseTitle: string;
  lectureTitle: string;
  playlistQuery: string;
  medium: Medium;
  savedAt: string;
}

export interface MistakeEntry {
  id: string;
  courseId: string;
  courseTitle: BilingualText;
  question: BilingualText;
  yourAnswer: BilingualText;
  correctAnswer: BilingualText;
  explanation: BilingualText;
  savedAt: string;
  mastered: boolean;
}

export interface QuizResultRecord {
  id: string;
  courseId: string;
  courseTitle: BilingualText;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  date: string;
}

export interface BazaarListing {
  id: string;
  title: string;
  itemType: 'book' | 'notes';
  examCategory: string;
  city: string;
  price: number;
  condition: string;
  whatsapp: string;
  sellerName: string;
  description: string;
  postedAt: string;
}

export interface LocalRanker {
  name: string;
  city: string;
  exam: string;
  points: number;
  dailyHours: number;
}
