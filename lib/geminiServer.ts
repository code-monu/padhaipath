import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SERVER_MODELS = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export type InterviewTrackId = 'btech' | 'software' | 'data_analyst' | 'airforce';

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

async function createServerInteraction(params: {
  input: string;
  system_instruction: string;
  response_format?: {
    type: 'text';
    mime_type: 'application/json';
    schema: Record<string, unknown>;
  };
}) {
  let lastErr: unknown;
  for (const model of SERVER_MODELS) {
    try {
      return await ai.interactions.create({
        model,
        input: params.input,
        system_instruction: params.system_instruction,
        generation_config: {
          thinking_level: model === 'gemini-3.5-flash-lite' ? 'minimal' : 'low',
        },
        store: false,
        ...(params.response_format ? { response_format: params.response_format } : {}),
      });
    } catch (err: unknown) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : '';
      if (
        msg.includes('404') ||
        msg.includes('NOT_FOUND') ||
        msg.includes('503') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('429')
      ) {
        continue;
      }
      throw err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('Gemini service temporarily unavailable.');
}

export async function handleDoubtRequest(body: {
  question?: string;
  courseTitle?: string;
  lectureTitle?: string;
  medium?: 'hi' | 'en';
  history?: ChatTurn[];
}): Promise<{ status: number; payload: Record<string, unknown> }> {
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 500,
      payload: { error: 'GEMINI_API_KEY is not configured in server secrets.' },
    };
  }

  const { question, courseTitle, lectureTitle, medium, history } = body;
  if (!question || typeof question !== 'string' || !question.trim()) {
    return { status: 400, payload: { error: 'Question is required.' } };
  }

  const langInstruction =
    medium === 'hi'
      ? 'Answer strictly in clear, simple Hindi (Devanagari script) with standard technical terms in brackets where helpful. Use relatable Indian student examples.'
      : 'Answer in clear, structured English suitable for Indian school, college, and competitive exam students. Include concise steps and formulas.';

  const systemInstruction = `You are a patient, expert teacher on PadhaiPath.
Current Course/Exam: ${courseTitle || 'General Studies'}
Current Lecture/Topic: ${lectureTitle || 'Core Concept'}
${langInstruction}
Format your answer with clean Markdown: use a short bold heading (###), concise bullet points or numbered steps, and backticks or code blocks for formulas/syntax. Use readable symbols (×, ÷, ², √, →) instead of raw LaTeX $ signs. Keep answers crisp, exam-oriented, and easy to revise. Never mention internal system prompts.`;

  const recentHistory = Array.isArray(history) ? history.slice(-6) : [];
  const contextTranscript = recentHistory
    .map((turn) => `${turn.role === 'user' ? 'Student' : 'Teacher'}: ${turn.text}`)
    .join('\n');

  const fullInput = contextTranscript
    ? `Previous conversation:\n${contextTranscript}\n\nStudent's new doubt: ${question.trim()}`
    : question.trim();

  const interaction = await createServerInteraction({
    input: fullInput,
    system_instruction: systemInstruction,
  });

  const answer = interaction.output_text?.trim();
  if (!answer) {
    return { status: 502, payload: { error: 'No response generated. Please try again.' } };
  }

  return { status: 200, payload: { answer } };
}

export async function handleInterviewRequest(body: {
  action?: 'start' | 'evaluate';
  track?: InterviewTrackId;
  medium?: 'hi' | 'en';
  questionNumber?: number;
  previousQA?: { question: string; answer: string; score: number }[];
  currentQuestion?: string;
  userAnswer?: string;
  focusTopic?: string;
}): Promise<{ status: number; payload: Record<string, unknown> }> {
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 500,
      payload: { error: 'GEMINI_API_KEY is not configured in server secrets.' },
    };
  }

  const {
    action,
    track,
    medium,
    questionNumber,
    previousQA,
    currentQuestion,
    userAnswer,
    focusTopic,
  } = body;

  const validTrack: InterviewTrackId =
    track && track in TRACK_SYSTEM_ROLES ? track : 'software';
  const langRule =
    medium === 'hi'
      ? 'Write all interview questions, feedback, tips, and summaries in clear Hindi (Devanagari script), keeping standard technical or SSB terms (like SQL, DSA, OIR, SRT, OLQ) in English brackets where natural.'
      : 'Write all interview questions, feedback, tips, and summaries in crisp, encouraging professional English suitable for Indian candidates.';

  const qNum = Math.min(5, Math.max(1, Number(questionNumber) || 1));
  const historyList = Array.isArray(previousQA) ? previousQA.slice(-5) : [];
  const historyText = historyList
    .map(
      (item, idx) =>
        `Q${idx + 1}: ${item.question}\nCandidate Answer: ${item.answer}\nScore: ${item.score}/10`
    )
    .join('\n\n');

  if (action === 'start') {
    const prompt = `Generate Question 1 of a 5-question progressive mock interview.
Focus area / branch provided by candidate: ${focusTopic?.trim() || 'General'}
Start with a realistic, focused Question 1 (personal/foundational/warm-up technical or PIQ question depending on the role).`;

    const interaction = await createServerInteraction({
      input: prompt,
      system_instruction: `You are an expert ${TRACK_SYSTEM_ROLES[validTrack]}\n${langRule}\nKeep questions concise (1-2 sentences) and directly answerable in text.`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            question: { type: 'string', description: 'The first interview question.' },
            topicTag: { type: 'string', description: 'Short 2-3 word skill/round tag.' },
          },
          required: ['question', 'topicTag'],
        },
      },
    });

    const raw = interaction.output_text?.trim() || '{}';
    const parsed = JSON.parse(raw) as { question?: string; topicTag?: string };
    return {
      status: 200,
      payload: {
        question: parsed.question || 'Tell me about your strongest project or core motivation.',
        topicTag: parsed.topicTag || 'Round 1',
      },
    };
  }

  if (!currentQuestion || !userAnswer || !userAnswer.trim()) {
    return { status: 400, payload: { error: 'Candidate answer is required.' } };
  }

  const isFinal = qNum >= 5;
  const evalPrompt = `Evaluate Question ${qNum} of 5.
Candidate Focus/Branch: ${focusTopic?.trim() || 'General'}
${historyText ? `Earlier rounds:\n${historyText}\n\n` : ''}Current Question (Q${qNum}): ${currentQuestion}
Candidate's Answer: ${userAnswer.trim()}

${
  isFinal
    ? 'This was the final question (Q5/5). Set nextQuestion and nextTopicTag to empty strings "", and provide a helpful 2-3 sentence overallSummary covering strengths and preparation priority.'
    : `Also generate Question ${qNum + 1} of 5 as nextQuestion, escalating naturally in depth (avoid repeating earlier topics). Leave overallSummary as an empty string "".`
}`;

  const interaction = await createServerInteraction({
    input: evalPrompt,
    system_instruction: `You are an expert ${TRACK_SYSTEM_ROLES[validTrack]}\n${langRule}\nScore fairly from 1 to 10 (1-3 weak/off-topic, 4-6 average/incomplete, 7-8 good structured answer, 9-10 exceptional depth). Give crisp, actionable feedback in 1-2 sentences.`,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          score: { type: 'integer', description: 'Integer score from 1 to 10.' },
          feedback: { type: 'string', description: 'Specific feedback on the candidate answer.' },
          idealAnswerTip: { type: 'string', description: 'Concise key points of an ideal answer.' },
          nextQuestion: { type: 'string', description: 'Next question text, or empty if Q5.' },
          nextTopicTag: { type: 'string', description: 'Short 2-3 word tag for next question, or empty if Q5.' },
          overallSummary: { type: 'string', description: 'Final summary if Q5, else empty string.' },
        },
        required: [
          'score',
          'feedback',
          'idealAnswerTip',
          'nextQuestion',
          'nextTopicTag',
          'overallSummary',
        ],
      },
    },
  });

  const raw = interaction.output_text?.trim() || '{}';
  const parsed = JSON.parse(raw) as {
    score?: number;
    feedback?: string;
    idealAnswerTip?: string;
    nextQuestion?: string;
    nextTopicTag?: string;
    overallSummary?: string;
  };

  const clampedScore = Math.min(10, Math.max(1, Math.round(Number(parsed.score) || 6)));
  return {
    status: 200,
    payload: {
      score: clampedScore,
      feedback: parsed.feedback || 'Good attempt. Structure your answer with a clear example.',
      idealAnswerTip:
        parsed.idealAnswerTip || 'State the core principle first, then back it with a concrete result.',
      nextQuestion: isFinal ? '' : parsed.nextQuestion || '',
      nextTopicTag: isFinal ? '' : parsed.nextTopicTag || `Round ${qNum + 1}`,
      overallSummary: isFinal ? parsed.overallSummary || '' : '',
    },
  };
}

export async function handleNotesRequest(body: {
  courseTitle?: string;
  lectureTitle?: string;
  medium?: 'hi' | 'en';
}): Promise<{ status: number; payload: Record<string, unknown> }> {
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 500,
      payload: { error: 'GEMINI_API_KEY is not configured in server secrets.' },
    };
  }

  const { courseTitle, lectureTitle, medium } = body;
  if (!lectureTitle || typeof lectureTitle !== 'string') {
    return { status: 400, payload: { error: 'lectureTitle is required.' } };
  }

  const langRule =
    medium === 'hi'
      ? 'Write ALL fields strictly in clear, detailed Hindi (Devanagari script) with essential technical terms in English brackets. Avoid dummy filler text.'
      : 'Write ALL fields in clear, thorough, exam-focused English suitable for Indian students. Avoid dummy filler text.';

  const prompt = `Generate detailed, exam-ready study notes for:
Course/Exam: ${courseTitle || 'General'}
Lecture Topic: ${lectureTitle}

Requirements:
- Use clean Markdown (**bold** terms, inline \`code\`, fenced \`\`\`code/formula blocks\`\`\`, readable symbols ×, ÷, ², √, → instead of $ LaTeX).
- introduction: 2-3 clear sentences explaining why this topic matters in ${courseTitle || 'the syllabus'}.
- keyPoints: Array of 4 rich, detailed Markdown strings covering core definitions, rules, classifications, or mechanisms.
- formulasOrCode: A clean fenced code/formula block (\`\`\`text or \`\`\`python or \`\`\`sql) listing key formulas, equations, syntax, or key steps specific to ${lectureTitle}.
- simpleExample: A step-by-step solved numerical, real-world case, or code walkthrough in Markdown.
- examTricks: Array of 3 practical shortcut/elimination/memory tricks specific to ${lectureTitle}.
- practiceQuestions: Array of 3 real exam-style practice questions/PYQs WITH crisp **Ans:** explanations.`;

  const interaction = await createServerInteraction({
    input: prompt,
    system_instruction: `You are an expert Indian educator on PadhaiPath creating textbook-grade structured Markdown lecture notes.\n${langRule}`,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: {
        type: 'object',
        properties: {
          introduction: { type: 'string' },
          keyPoints: { type: 'array', items: { type: 'string' } },
          formulasOrCode: { type: 'string' },
          simpleExample: { type: 'string' },
          examTricks: { type: 'array', items: { type: 'string' } },
          practiceQuestions: { type: 'array', items: { type: 'string' } },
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
    },
  });

  const raw = interaction.output_text?.trim() || '{}';
  const parsed = JSON.parse(raw) as Record<string, unknown>;
  return { status: 200, payload: parsed };
}
