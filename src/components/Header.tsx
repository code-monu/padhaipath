import { useState } from 'react';
import { Moon, Sun, Languages, Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';
import type { MainTab, Medium } from '../types.ts';

interface HeaderProps {
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
  onHomeClick: () => void;
  medium: Medium;
  onMediumChange: (medium: Medium) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const NAV_TABS: { id: MainTab; emoji: string; label: string; mobileLabel: string }[] = [
  { id: 'learn', emoji: '📚', label: 'Learn', mobileLabel: 'Learn' },
  {
    id: 'interview',
    emoji: '🎤',
    label: 'AI Interview & SSB Coach',
    mobileLabel: 'AI Coach',
  },
  { id: 'toppers', emoji: '🏆', label: 'Topper List', mobileLabel: 'Toppers' },
  { id: 'scholarships', emoji: '🎓', label: 'Scholarships', mobileLabel: 'Scholar' },
  { id: 'colleges', emoji: '🌍', label: 'Colleges & Abroad', mobileLabel: 'Colleges' },
  { id: 'report', emoji: '📊', label: 'Report Card', mobileLabel: 'Report' },
  { id: 'books', emoji: '📖', label: 'Old Books', mobileLabel: 'Books' },
];

export function Header({
  activeTab,
  onTabChange,
  onHomeClick,
  medium,
  onMediumChange,
  darkMode,
  onToggleDark,
}: HeaderProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  async function handleInstallClick() {
    if (isInstallable) {
      await install();
    } else {
      setShowInstallGuide(true);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 no-print">
        {/* Top Header: PadhaiPath logo, Install App, Hindi/English toggle, Light/Dark mode button */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 py-2.5 sm:px-6 sm:py-3">
          <button
            type="button"
            onClick={onHomeClick}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 rounded-md cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#312e81] text-white"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                <path d="m9 10 2 2 4-4" stroke="#10b981" strokeWidth="2.5" />
              </svg>
            </span>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#312e81] dark:text-white">
              PadhaiPath
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {!isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="flex items-center gap-1.5 rounded-lg bg-[#10b981] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {medium === 'hi' ? 'ऐप इंस्टॉल करें' : 'Install App'}
                </span>
                <span className="sm:hidden">{medium === 'hi' ? 'इंस्टॉल' : 'Install'}</span>
              </button>
            )}

            <div
              role="group"
              aria-label="Study medium"
              className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => onMediumChange('hi')}
                className={`flex items-center gap-1 rounded-md px-2 sm:px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  medium === 'hi'
                    ? 'bg-[#312e81] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Languages className="h-3.5 w-3.5 hidden md:inline" />
                <span className="hidden sm:inline">Hindi Medium (हिंदी माध्यम)</span>
                <span className="sm:hidden">हिंदी</span>
              </button>
              <button
                type="button"
                onClick={() => onMediumChange('en')}
                className={`rounded-md px-2 sm:px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  medium === 'en'
                    ? 'bg-[#312e81] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <span className="hidden sm:inline">English Medium</span>
                <span className="sm:hidden">ENG</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#312e81]" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop 6-Tab Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:block border-t border-slate-100 bg-slate-50/80 dark:border-slate-800/80 dark:bg-slate-900/60"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-6 py-2">
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#312e81] text-white'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {tab.emoji} {tab.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-7 md:hidden border-t border-slate-200 bg-white/95 px-0.5 py-1.5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 no-print"
      >
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center rounded-lg px-1 py-1 text-[10px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-[#312e81] dark:text-emerald-400 bg-indigo-50 dark:bg-indigo-950/60'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <span className="text-base leading-none">{tab.emoji}</span>
              <span className="mt-1 truncate max-w-full">{tab.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* PWA Install Guidance Modal (for iOS Safari or when browser prompt is deferred/in iframe) */}
      {showInstallGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 no-print">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#312e81] dark:text-white">
                {medium === 'hi' ? 'PadhaiPath ऐप इंस्टॉल करें' : 'Install PadhaiPath App'}
              </h3>
              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                aria-label="Close install guide"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {medium === 'hi'
                  ? '1. Safari में नीचे Share बटन दबाएँ।\n2. स्क्रॉल करके "Add to Home Screen" चुनें।'
                  : '1. Tap the Share button in Safari toolbar.\n2. Scroll down and tap "Add to Home Screen".'}
              </p>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {medium === 'hi'
                  ? 'Chrome या Edge में एड्रेस बार के दाईं ओर Install आइकन (या मेन्यू ⋮ → Install PadhaiPath) पर क्लिक करें। यदि आप प्रीव्यू फ़्रेम में हैं, तो पहले इसे नए टैब में खोलें।'
                  : 'In Chrome or Edge, click the Install icon in the address bar (or menu ⋮ → Install PadhaiPath). If viewing inside a preview frame, open the app in a standalone browser tab to trigger one-tap installation.'}
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowInstallGuide(false)}
              className="mt-5 w-full rounded-xl bg-[#312e81] py-2.5 text-sm font-semibold text-white hover:bg-indigo-800 cursor-pointer"
            >
              {medium === 'hi' ? 'ठीक है' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
