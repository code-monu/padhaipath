import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  variant?: 'default' | 'notebook' | 'chat';
  className?: string;
}

function normalizeMarkdown(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/^[•●]\s+/gm, '- ')
    // Convert common LaTeX tokens before stripping $...$ wrappers
    .replace(/\$\$([^$]+)\$\$/g, (_, expr: string) => `\n\`\`\`text\n${cleanLatexExpr(expr)}\n\`\`\`\n`)
    .replace(/(?<![\d\\])\$(?!\d)([^$\n]{1,60}?)\$/g, (_, expr: string) => `\`${cleanLatexExpr(expr)}\``)
    .trim();
}

function cleanLatexExpr(expr: string): string {
  return expr
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\cdot/g, '·')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\rightarrow|\\to/g, '→')
    .replace(/\\Rightarrow/g, '⇒')
    .replace(/\\pm/g, '±')
    .trim();
}

export function stripMarkdownForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[a-zA-Z]*\n?/g, '').replace(/```/g, ''))
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[-*]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/>\s?/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function MarkdownRenderer({
  content,
  variant = 'default',
  className = '',
}: MarkdownRendererProps) {
  const cleaned = normalizeMarkdown(content);
  const isNotebook = variant === 'notebook';
  const isChat = variant === 'chat';

  return (
    <div
      className={`markdown-body ${
        isNotebook
          ? 'font-handwriting text-[1.15rem] sm:text-[1.25rem] leading-[2rem] text-slate-800 dark:text-slate-100'
          : isChat
          ? 'text-sm leading-relaxed text-slate-800 dark:text-slate-100'
          : 'text-sm leading-relaxed text-slate-700 dark:text-slate-200'
      } ${className}`}
    >
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h3
              className={
                isNotebook
                  ? 'mt-2 mb-1 text-xl font-bold text-[#312e81] dark:text-emerald-300 underline decoration-red-400/60 underline-offset-4'
                  : 'mt-3 mb-1.5 font-display text-base font-bold text-[#312e81] dark:text-emerald-400'
              }
            >
              {children}
            </h3>
          ),
          h2: ({ children }) => (
            <h4
              className={
                isNotebook
                  ? 'mt-2 mb-1 text-lg font-bold text-[#312e81] dark:text-emerald-300'
                  : 'mt-3 mb-1.5 font-display text-sm sm:text-base font-bold text-[#312e81] dark:text-emerald-400'
              }
            >
              {children}
            </h4>
          ),
          h3: ({ children }) => (
            <h5
              className={
                isNotebook
                  ? 'mt-1.5 mb-0.5 text-lg font-bold text-indigo-900 dark:text-indigo-200'
                  : 'mt-2.5 mb-1 font-display text-sm font-bold text-slate-900 dark:text-white'
              }
            >
              {children}
            </h5>
          ),
          h4: ({ children }) => (
            <h6 className="mt-2 mb-1 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#10b981]">
              {children}
            </h6>
          ),
          p: ({ children }) => (
            <p className={isNotebook ? 'my-0 leading-[2rem]' : 'my-1.5 leading-relaxed'}>
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong
              className={
                isNotebook
                  ? 'ink-highlight-yellow font-bold text-[#312e81] dark:text-amber-200'
                  : 'font-semibold text-slate-900 dark:text-white'
              }
            >
              {children}
            </strong>
          ),
          em: ({ children }) => (
            <em className="italic text-indigo-900 dark:text-indigo-200">{children}</em>
          ),
          ul: ({ children }) => (
            <ul
              className={
                isNotebook
                  ? 'my-1 list-disc pl-6 space-y-0 leading-[2rem]'
                  : 'my-2 list-disc pl-5 space-y-1.5'
              }
            >
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol
              className={
                isNotebook
                  ? 'my-1 list-decimal pl-6 space-y-0 leading-[2rem]'
                  : 'my-2 list-decimal pl-5 space-y-1.5'
              }
            >
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className={isNotebook ? 'leading-[2rem]' : 'leading-relaxed pl-0.5'}>
              {children}
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote
              className={
                isNotebook
                  ? 'my-2 rounded-lg border-l-4 border-emerald-600 bg-emerald-100/50 px-3 py-1 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'my-2.5 rounded-r-xl border-l-4 border-[#10b981] bg-emerald-50/70 px-3.5 py-2 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100'
              }
            >
              {children}
            </blockquote>
          ),
          pre: ({ children }) => (
            <pre className="my-2.5 overflow-x-auto rounded-xl border border-indigo-200 bg-slate-900 p-3.5 font-mono-tabular text-xs sm:text-[13px] leading-relaxed text-emerald-300 dark:border-slate-700 [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:font-normal [&_code]:text-inherit">
              {children}
            </pre>
          ),
          code: ({ children }) => (
            <code className="rounded border border-indigo-200/80 bg-indigo-50 px-1.5 py-0.5 font-mono-tabular text-[0.88em] font-semibold text-[#312e81] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-emerald-300">
              {children}
            </code>
          ),
          hr: () => (
            <hr className="my-3 border-slate-200 dark:border-slate-700" />
          ),
        }}
      >
        {cleaned}
      </ReactMarkdown>
    </div>
  );
}
