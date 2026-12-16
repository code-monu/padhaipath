import { useState } from 'react';
import { Send, Loader2, RotateCcw } from 'lucide-react';
import type { Medium } from '../types.ts';
import { MarkdownRenderer } from './MarkdownRenderer.tsx';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface DoubtChatProps {
  courseTitle: string;
  lectureTitle: string;
  medium: Medium;
}

export function DoubtChat({ courseTitle, lectureTitle, medium }: DoubtChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const starters =
    medium === 'hi'
      ? [
          'इस विषय को आसान भाषा में समझाएं',
          'परीक्षा में आने वाला मुख्य प्रश्न बताएं',
          'याद रखने की शॉर्ट ट्रिक बताएं',
        ]
      : [
          'Explain this topic in simple words',
          'Give one previous year exam question',
          'Share a quick formula / memory trick',
        ];

  async function askDoubt(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const updatedMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          courseTitle,
          lectureTitle,
          medium,
          history: messages,
        }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };
      if (!response.ok || !data.answer) {
        throw new Error(data.error || 'Could not get an answer right now.');
      }

      setMessages([...updatedMessages, { role: 'model', text: data.answer }]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error occurred.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-white">
            {medium === 'hi' ? 'AI टीचर से तुरंत डाउट पूछें' : 'Ask AI Doubt'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {courseTitle} · {lectureTitle}
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{medium === 'hi' ? 'चैट रीसेट' : 'Clear Chat'}</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {starters.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => askDoubt(prompt)}
            disabled={loading}
            className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-xs font-medium text-[#312e81] hover:bg-indigo-100 disabled:opacity-50 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-900/60 transition-colors cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="max-h-80 min-h-44 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3 dark:border-slate-800 dark:bg-slate-900/60">
        {messages.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {medium === 'hi'
              ? 'कोई भी प्रश्न, सूत्र या उदाहरण नीचे लिखें — तुरंत स्पष्ट उत्तर पाएं।'
              : 'Type any concept question, numerical, or exam doubt below to get a clear explanation.'}
          </p>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#312e81] text-white whitespace-pre-wrap'
                    : 'border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                {msg.role === 'model' ? (
                  <MarkdownRenderer content={msg.text} variant="chat" />
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{medium === 'hi' ? 'उत्तर तैयार किया जा रहा है...' : 'Preparing step-by-step answer...'}</span>
          </div>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          askDoubt(input);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            medium === 'hi'
              ? 'अपना डाउट यहाँ लिखें...'
              : 'Ask your doubt about this lecture...'
          }
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#312e81] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-emerald-500"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="flex items-center gap-2 rounded-lg bg-[#10b981] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
        >
          <Send className="h-4 w-4" />
          <span>{medium === 'hi' ? 'पूछें' : 'Ask'}</span>
        </button>
      </form>
    </div>
  );
}
