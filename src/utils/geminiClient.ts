import type { InterviewTrackId, Medium } from '../types.ts';

export interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

export interface GeneratedLectureNotes {
  introduction: string;
  keyPoints: string[];
  formulasOrCode: string;
  simpleExample: string;
  examTricks: string[];
  practiceQuestions: string[];
}

export async function askDoubtDirect(params: {
  question: string;
  courseTitle: string;
  lectureTitle: string;
  medium: Medium;
  history: ChatTurnInput[];
}): Promise<string> {
  const response = await fetch('/api/doubt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const data = (await response.json().catch(() => ({}))) as {
    answer?: string;
    error?: string;
  };
  if (!response.ok || !data.answer) {
    throw new Error(data.error || 'Could not get an answer right now.');
  }
  return data.answer;
}

export async function runInterviewTurnDirect(params: {
  action: 'start' | 'evaluate';
  track: InterviewTrackId;
  medium: Medium;
  questionNumber: number;
  previousQA?: { question: string; answer: string; score: number }[];
  currentQuestion?: string;
  userAnswer?: string;
  focusTopic?: string;
}): Promise<{
  question?: string;
  topicTag?: string;
  score?: number;
  feedback?: string;
  idealAnswerTip?: string;
  nextQuestion?: string;
  nextTopicTag?: string;
  overallSummary?: string;
}> {
  const res = await fetch('/api/interview', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const data = (await res.json().catch(() => ({}))) as {
    question?: string;
    topicTag?: string;
    score?: number;
    feedback?: string;
    idealAnswerTip?: string;
    nextQuestion?: string;
    nextTopicTag?: string;
    overallSummary?: string;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(data.error || 'AI Interview request failed.');
  }
  return data;
}

export async function generateDetailedNotesDirect(params: {
  courseTitle: string;
  lectureTitle: string;
  medium: Medium;
}): Promise<GeneratedLectureNotes> {
  const res = await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const data = (await res.json().catch(() => ({}))) as Partial<GeneratedLectureNotes> & {
    error?: string;
  };
  if (!res.ok || !data.introduction || !Array.isArray(data.keyPoints) || data.keyPoints.length === 0) {
    throw new Error(data.error || 'Could not generate AI study notes.');
  }

  return {
    introduction: data.introduction,
    keyPoints: data.keyPoints,
    formulasOrCode: data.formulasOrCode || '',
    simpleExample: data.simpleExample || '',
    examTricks: Array.isArray(data.examTricks) ? data.examTricks : [],
    practiceQuestions: Array.isArray(data.practiceQuestions) ? data.practiceQuestions : [],
  };
}
