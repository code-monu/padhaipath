import { ExternalLink, GraduationCap, FileCheck2 } from 'lucide-react';
import { SCHOLARSHIP_GUIDES } from '../data/locationAndBazaar.ts';
import type { Medium } from '../types.ts';

interface ScholarshipsTabProps {
  medium: Medium;
}

export function ScholarshipsTab({ medium }: ScholarshipsTabProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#312e81] text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              🎓 {medium === 'hi' ? 'सरकारी छात्रवृत्ति पोर्टल (Scholarships)' : 'Official Scholarship Portals & Schemes'}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {medium === 'hi'
                ? 'NSP, UP Scholarship, AICTE और PM विद्यालक्ष्मी के सीधे आधिकारिक लिंक व पात्रता'
                : 'Direct official portal links, eligibility & document checklists for Indian students'}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SCHOLARSHIP_GUIDES.map((sch) => (
          <article
            key={sch.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="space-y-3.5">
              <div>
                <p className="text-xs font-semibold text-[#10b981]">{sch.authority[medium]}</p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {sch.name[medium]}
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {sch.eligibility[medium]}
              </p>

              <div className="rounded-xl bg-indigo-50/80 px-4 py-2.5 text-xs font-semibold text-[#312e81] dark:bg-indigo-950/50 dark:text-indigo-200">
                {sch.amount[medium]}
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#10b981]" />
                  <span>{medium === 'hi' ? 'आवश्यक दस्तावेज़:' : 'Required Documents:'}</span>
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {sch.documents[medium].map((doc, i) => (
                    <li key={i}>· {doc}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {sch.deadlineHint[medium]}
              </span>
              <a
                href={sch.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg bg-[#312e81] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 transition-colors whitespace-nowrap"
              >
                <span>{medium === 'hi' ? 'आधिकारिक पोर्टल खोलें' : 'Visit Official Portal'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
