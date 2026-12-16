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

function getClientGeminiKey(): string {
  const viteEnv =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env as Record<string, string | undefined>).VITE_GEMINI_API_KEY
      : undefined;
  const nodeEnv =
    typeof process !== 'undefined' && process.env ? process.env.GEMINI_API_KEY : undefined;
  return (viteEnv || nodeEnv || '').trim();
}

export function hasClientGeminiKey(): boolean {
  return Boolean(getClientGeminiKey());
}

const DIRECT_MODELS = ['gemini-2.5-flash', 'gemini-3.5-flash-lite', 'gemini-4-hydrogen'];

async function callGeminiDirect(params: {
  prompt: string;
  systemInstruction: string;
  jsonMode?: boolean;
  responseSchema?: Record<string, unknown>;
}): Promise<string> {
  const apiKey = getClientGeminiKey();
  if (!apiKey) {
    throw new Error('NO_CLIENT_KEY');
  }

  let lastError = 'Gemini API request failed.';

  for (const model of DIRECT_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const generationConfig: Record<string, unknown> = {};
    if (params.jsonMode) {
      generationConfig.responseMimeType = 'application/json';
      if (params.responseSchema) {
        generationConfig.responseSchema = params.responseSchema;
      }
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: params.systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: params.prompt }] }],
        ...(Object.keys(generationConfig).length > 0 ? { generationConfig } : {}),
      }),
    });

    if (res.status === 404 || res.status === 503) {
      const errText = await res.text().catch(() => '');
      lastError = errText || `Model ${model} unavailable (${res.status})`;
      continue;
    }

    const data = (await res.json().catch(() => ({}))) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      error?: { message?: string };
    };

    if (!res.ok) {
      throw new Error(data.error?.message || `Gemini API error (${res.status})`);
    }

    const text =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim() || '';

    if (text) {
      return text;
    }
    lastError = 'Empty response from Gemini.';
  }

  throw new Error(lastError);
}

function stripJsonFences(raw: string): string {
  return raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

export async function askDoubtDirect(params: {
  question: string;
  courseTitle: string;
  lectureTitle: string;
  medium: Medium;
  history: ChatTurnInput[];
}): Promise<string> {
  const langInstruction =
    params.medium === 'hi'
      ? 'Answer strictly in clear, simple Hindi (Devanagari script) with standard technical terms in brackets where helpful. Use relatable Indian student examples.'
      : 'Answer in clear, structured English suitable for Indian school, college, and competitive exam students. Include concise steps and formulas.';

  const systemInstruction = `You are a patient, expert teacher on PadhaiPath.
Current Course/Exam: ${params.courseTitle || 'General Studies'}
Current Lecture/Topic: ${params.lectureTitle || 'Core Concept'}
${langInstruction}
Format your answer with clean Markdown: use a short bold heading (###), concise bullet points or numbered steps, and backticks or code blocks for formulas/syntax. Use readable symbols (×, ÷, ², √, →) instead of raw LaTeX $ signs. Keep answers crisp, exam-oriented, and easy to revise.`;

  const recentHistory = params.history.slice(-6);
  const transcript = recentHistory
    .map((t) => `${t.role === 'user' ? 'Student' : 'Teacher'}: ${t.text}`)
    .join('\n');
  const prompt = transcript
    ? `Previous conversation:\n${transcript}\n\nStudent's new doubt: ${params.question.trim()}`
    : params.question.trim();

  if (hasClientGeminiKey()) {
    return await callGeminiDirect({ prompt, systemInstruction });
  }

  // Fallback to backend proxy when only server-side GEMINI_API_KEY is injected
  const response = await fetch('/api/doubt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = (await response.json()) as { answer?: string; error?: string };
  if (!response.ok || !data.answer) {
    throw new Error(data.error || 'Could not get an answer right now.');
  }
  return data.answer;
}

const TRACK_SYSTEM_ROLES: Record<InterviewTrackId, string> = {
  btech:
    'Senior Campus Placement Panelist for BTech Engineering graduates (covering core engineering fundamentals, final-year project depth, problem solving, and HR readiness).',
  software:
    'Senior Software Engineer & Hiring Bar-Raiser (covering Data Structures, Algorithms, System Design, OOP/DBMS/OS, and real-world engineering trade-offs).',
  data_analyst:
    'Lead Data Analyst Interviewer (covering SQL queries, Python/Pandas, Excel/BI dashboards, statistics/A-B testing, and business case interpretation).',
  airforce:
    'Indian Air Force SSB (Services Selection Board) & AFCAT Interviewing Officer (IO) (covering PIQ personal questions, Situation Reaction Tests (SRT), PPDT/Officer-Like Qualities (OLQs), defence current affairs, and leadership under pressure).',
};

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
  if (!hasClientGeminiKey()) {
    const res = await fetch('/api/interview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = (await res.json()) as {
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

  const langRule =
    params.medium === 'hi'
      ? 'Write all interview questions, feedback, tips, and summaries in clear Hindi (Devanagari script), keeping standard technical or SSB terms (like SQL, DSA, OIR, SRT, OLQ) in English brackets where natural.'
      : 'Write all interview questions, feedback, tips, and summaries in crisp, encouraging professional English suitable for Indian candidates.';

  if (params.action === 'start') {
    const prompt = `Generate Question 1 of a 5-question progressive mock interview.
Focus area / branch provided by candidate: ${params.focusTopic?.trim() || 'General'}
Start with a realistic, focused Question 1 (personal/foundational/warm-up technical or PIQ question depending on the role).`;

    const raw = await callGeminiDirect({
      prompt,
      systemInstruction: `You are an expert ${TRACK_SYSTEM_ROLES[params.track]}\n${langRule}\nKeep questions concise (1-2 sentences) and directly answerable in text.`,
      jsonMode: true,
      responseSchema: {
        type: 'OBJECT',
        properties: {
          question: { type: 'STRING' },
          topicTag: { type: 'STRING' },
        },
        required: ['question', 'topicTag'],
      },
    });
    const parsed = JSON.parse(stripJsonFences(raw)) as { question?: string; topicTag?: string };
    return {
      question: parsed.question || 'Tell me about your strongest project or core motivation.',
      topicTag: parsed.topicTag || 'Round 1',
    };
  }

  const qNum = Math.min(5, Math.max(1, Number(params.questionNumber) || 1));
  const isFinal = qNum >= 5;
  const historyText = (params.previousQA || [])
    .slice(-5)
    .map(
      (item, idx) =>
        `Q${idx + 1}: ${item.question}\nCandidate Answer: ${item.answer}\nScore: ${item.score}/10`
    )
    .join('\n\n');

  const evalPrompt = `Evaluate Question ${qNum} of 5.
Candidate Focus/Branch: ${params.focusTopic?.trim() || 'General'}
${historyText ? `Earlier rounds:\n${historyText}\n\n` : ''}Current Question (Q${qNum}): ${params.currentQuestion}
Candidate's Answer: ${(params.userAnswer || '').trim()}

${
  isFinal
    ? 'This was the final question (Q5/5). Set nextQuestion and nextTopicTag to empty strings "", and provide a helpful 2-3 sentence overallSummary covering strengths and preparation priority.'
    : `Also generate Question ${qNum + 1} of 5 as nextQuestion, escalating naturally in depth (avoid repeating earlier topics). Leave overallSummary as an empty string "".`
}`;

  const raw = await callGeminiDirect({
    prompt: evalPrompt,
    systemInstruction: `You are an expert ${TRACK_SYSTEM_ROLES[params.track]}\n${langRule}\nScore fairly from 1 to 10. Give crisp, actionable Markdown feedback without raw LaTeX $ signs.`,
    jsonMode: true,
    responseSchema: {
      type: 'OBJECT',
      properties: {
        score: { type: 'INTEGER' },
        feedback: { type: 'STRING' },
        idealAnswerTip: { type: 'STRING' },
        nextQuestion: { type: 'STRING' },
        nextTopicTag: { type: 'STRING' },
        overallSummary: { type: 'STRING' },
      },
      required: ['score', 'feedback', 'idealAnswerTip', 'nextQuestion', 'nextTopicTag', 'overallSummary'],
    },
  });

  const parsed = JSON.parse(stripJsonFences(raw)) as {
    score?: number;
    feedback?: string;
    idealAnswerTip?: string;
    nextQuestion?: string;
    nextTopicTag?: string;
    overallSummary?: string;
  };

  return {
    score: Math.min(10, Math.max(1, Math.round(Number(parsed.score) || 6))),
    feedback: parsed.feedback || 'Good attempt. Structure your answer with a clear example.',
    idealAnswerTip:
      parsed.idealAnswerTip || 'State the core principle first, then back it with a concrete result.',
    nextQuestion: isFinal ? '' : parsed.nextQuestion || '',
    nextTopicTag: isFinal ? '' : parsed.nextTopicTag || `Round ${qNum + 1}`,
    overallSummary: isFinal ? parsed.overallSummary || '' : '',
  };
}

export async function generateDetailedNotesDirect(params: {
  courseTitle: string;
  lectureTitle: string;
  medium: Medium;
}): Promise<GeneratedLectureNotes> {
  if (!hasClientGeminiKey()) {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = (await res.json()) as Partial<GeneratedLectureNotes> & { error?: string };
    if (!res.ok || !data.introduction || !Array.isArray(data.keyPoints)) {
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

  const langRule =
    params.medium === 'hi'
      ? 'Write ALL fields strictly in clear, detailed Hindi (Devanagari script) with essential technical terms in English brackets. Avoid dummy filler text.'
      : 'Write ALL fields in clear, thorough, exam-focused English suitable for Indian students. Avoid dummy filler text.';

  const prompt = `Generate detailed, exam-ready study notes for:
Course/Exam: ${params.courseTitle}
Lecture Topic: ${params.lectureTitle}

Requirements:
- Use clean Markdown (**bold** terms, inline \`code\`, fenced \`\`\`code/formula blocks\`\`\`, readable symbols ×, ÷, ², √, → instead of $ LaTeX).
- introduction: 2-3 clear sentences explaining why this topic matters in ${params.courseTitle}.
- keyPoints: Array of 4 rich, detailed Markdown bullet strings covering core definitions, rules, classifications, or mechanisms.
- formulasOrCode: A clean fenced code/formula block (\`\`\`text or \`\`\`python or \`\`\`sql) listing key formulas, equations, syntax, or key steps specific to ${params.lectureTitle}.
- simpleExample: A step-by-step solved numerical, real-world case, or code walkthrough in Markdown.
- examTricks: Array of 3 practical shortcut/elimination/memory tricks specific to ${params.lectureTitle}.
- practiceQuestions: Array of 3 real exam-style practice questions/PYQs WITH crisp **Ans:** explanations.`;

  const raw = await callGeminiDirect({
    prompt,
    systemInstruction: `You are an expert Indian educator on PadhaiPath creating textbook-grade structured Markdown lecture notes.\n${langRule}`,
    jsonMode: true,
    responseSchema: {
      type: 'OBJECT',
      properties: {
        introduction: { type: 'STRING' },
        keyPoints: { type: 'ARRAY', items: { type: 'STRING' } },
        formulasOrCode: { type: 'STRING' },
        simpleExample: { type: 'STRING' },
        examTricks: { type: 'ARRAY', items: { type: 'STRING' } },
        practiceQuestions: { type: 'ARRAY', items: { type: 'STRING' } },
      },
      required: [
        'introduction',
        'keyPoints',
        'formulasOrCode',
        'simpleExample',
        'examTricks',
        'practiceQuestions',
      ],
    },
  });

  const parsed = JSON.parse(stripJsonFences(raw)) as Partial<GeneratedLectureNotes>;
  if (!parsed.introduction || !Array.isArray(parsed.keyPoints) || parsed.keyPoints.length === 0) {
    throw new Error('Incomplete notes payload returned.');
  }

  return {
    introduction: parsed.introduction,
    keyPoints: parsed.keyPoints,
    formulasOrCode: parsed.formulasOrCode || '',
    simpleExample: parsed.simpleExample || '',
    examTricks: Array.isArray(parsed.examTricks) ? parsed.examTricks : [],
    practiceQuestions: Array.isArray(parsed.practiceQuestions) ? parsed.practiceQuestions : [],
  };
}
