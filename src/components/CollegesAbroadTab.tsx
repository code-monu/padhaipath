import { useState } from 'react';
import {
  Building2,
  GraduationCap,
  Globe2,
  CheckCircle2,
  Banknote,
  ExternalLink,
} from 'lucide-react';
import type { Medium } from '../types.ts';

interface CollegesAbroadTabProps {
  medium: Medium;
}

interface UpCollegeRow {
  rank: number;
  name: string;
  city: string;
  type: { en: string; hi: string };
  exam: 'JEE Advanced' | 'JEE Main / JoSAA' | 'JEE Main / UPTAC';
  cutoff: { en: string; hi: string };
  portalUrl: string;
}

const UP_TOP_10_COLLEGES: UpCollegeRow[] = [
  {
    rank: 1,
    name: 'IIT Kanpur',
    city: 'Kanpur',
    type: { en: 'Central (IIT)', hi: 'केंद्रीय (IIT)' },
    exam: 'JEE Advanced',
    cutoff: {
      en: 'CSE: ~250 AIR · Core: 1,000–8,500 AIR',
      hi: 'CSE: ~250 AIR · कोर: 1,000–8,500 AIR',
    },
    portalUrl: 'https://www.iitk.ac.in',
  },
  {
    rank: 2,
    name: 'IIT (BHU) Varanasi',
    city: 'Varanasi',
    type: { en: 'Central (IIT)', hi: 'केंद्रीय (IIT)' },
    exam: 'JEE Advanced',
    cutoff: {
      en: 'CSE: ~1,000 AIR · Core: 2,000–13,000 AIR',
      hi: 'CSE: ~1,000 AIR · कोर: 2,000–13,000 AIR',
    },
    portalUrl: 'https://www.iitbhu.ac.in',
  },
  {
    rank: 3,
    name: 'MNNIT Allahabad',
    city: 'Prayagraj',
    type: { en: 'Central (NIT)', hi: 'केंद्रीय (NIT)' },
    exam: 'JEE Main / JoSAA',
    cutoff: {
      en: 'CSE: ~4,200–5,500 CRL (99.5+%ile)',
      hi: 'CSE: ~4,200–5,500 CRL (99.5+%ile)',
    },
    portalUrl: 'https://www.mnnit.ac.in',
  },
  {
    rank: 4,
    name: 'IIIT Allahabad',
    city: 'Prayagraj',
    type: { en: 'Central (IIIT)', hi: 'केंद्रीय (IIIT)' },
    exam: 'JEE Main / JoSAA',
    cutoff: {
      en: 'IT: ~5,000–6,200 · ECE: ~12,000–15,000 CRL',
      hi: 'IT: ~5,000–6,200 · ECE: ~12,000–15,000 CRL',
    },
    portalUrl: 'https://www.iiita.ac.in',
  },
  {
    rank: 5,
    name: 'HBTU Kanpur',
    city: 'Kanpur',
    type: { en: 'State Technical Univ', hi: 'राज्य तकनीकी विवि' },
    exam: 'JEE Main / UPTAC',
    cutoff: {
      en: 'CSE: ~22,000–32,000 · Core: 45k–90k CRL',
      hi: 'CSE: ~22,000–32,000 · कोर: 45k–90k CRL',
    },
    portalUrl: 'https://hbtu.ac.in',
  },
  {
    rank: 6,
    name: 'MMMUT Gorakhpur',
    city: 'Gorakhpur',
    type: { en: 'State Univ', hi: 'राज्य विश्वविद्यालय' },
    exam: 'JEE Main / UPTAC',
    cutoff: {
      en: 'CSE: ~45,000–65,000 · Core: 80k–1.5L CRL',
      hi: 'CSE: ~45,000–65,000 · कोर: 80k–1.5L CRL',
    },
    portalUrl: 'https://www.mmmut.ac.in',
  },
  {
    rank: 7,
    name: 'IET Lucknow',
    city: 'Lucknow',
    type: { en: 'AKTU State Govt', hi: 'AKTU सरकारी संस्थान' },
    exam: 'JEE Main / UPTAC',
    cutoff: {
      en: 'CSE: ~32,000–48,000 · Core: 65k–1.1L CRL',
      hi: 'CSE: ~32,000–48,000 · कोर: 65k–1.1L CRL',
    },
    portalUrl: 'https://www.ietlucknow.ac.in',
  },
  {
    rank: 8,
    name: 'JSS Academy (JSSATE)',
    city: 'Noida',
    type: { en: 'AKTU Private (Top)', hi: 'AKTU शीर्ष निजी' },
    exam: 'JEE Main / UPTAC',
    cutoff: {
      en: 'CSE: ~55,000–85,000 · IT/ECE: 95k–1.6L CRL',
      hi: 'CSE: ~55,000–85,000 · IT/ECE: 95k–1.6L CRL',
    },
    portalUrl: 'https://jssaten.ac.in',
  },
  {
    rank: 9,
    name: 'KIET Group of Institutions',
    city: 'Ghaziabad',
    type: { en: 'AKTU Autonomous', hi: 'AKTU स्वायत्त' },
    exam: 'JEE Main / UPTAC',
    cutoff: {
      en: 'CSE: ~75,000–1.3L · Allied: 1.4L–2.2L CRL',
      hi: 'CSE: ~75,000–1.3L · संबद्ध: 1.4L–2.2L CRL',
    },
    portalUrl: 'https://www.kiet.edu',
  },
  {
    rank: 10,
    name: 'AKGEC Ghaziabad',
    city: 'Ghaziabad',
    type: { en: 'AKTU Private (Top)', hi: 'AKTU शीर्ष निजी' },
    exam: 'JEE Main / UPTAC',
    cutoff: {
      en: 'CSE: ~80,000–1.4L · IT/ECE: 1.5L–2.4L CRL',
      hi: 'CSE: ~80,000–1.4L · IT/ECE: 1.5L–2.4L CRL',
    },
    portalUrl: 'https://www.akgec.ac.in',
  },
];

const COUNTRY_COMPARISON = [
  {
    country: { en: 'Germany 🇩🇪', hi: 'जर्मनी (Germany) 🇩🇪' },
    fees: {
      en: '₹0 – ₹35k/sem (Public Univs); Blocked Account ~€11,904/yr',
      hi: '₹0 – ₹35k/सेम (सरकारी विवि); ब्लॉक्ड अकाउंट ~€11,904/वर्ष',
    },
    exams: {
      en: 'IELTS 6.5+ / German B1 + GRE (TU9) or GATE score + APS Certificate',
      hi: 'IELTS 6.5+ / जर्मन B1 + GRE (TU9) या GATE स्कोर + APS प्रमाणपत्र',
    },
    visa: {
      en: '18-month Post-Study Job Seeker Visa → EU Blue Card / PR in 21–33 mos',
      hi: '18 माह जॉब सीकर वीज़ा → 21–33 माह में EU ब्लू कार्ड / PR',
    },
  },
  {
    country: { en: 'UK 🇬🇧', hi: 'यूनाइटेड किंगडम (UK) 🇬🇧' },
    fees: {
      en: '£16,000 – £34,000/yr (1-Year Master saves living cost)',
      hi: '£16,000 – £34,000/वर्ष (1-वर्षीय मास्टर्स से समय व खर्च बचता है)',
    },
    exams: {
      en: 'IELTS 6.5 (6.0 each); GRE optional for most UK universities',
      hi: 'IELTS 6.5 (प्रत्येक 6.0); अधिकांश UK विवि में GRE वैकल्पिक',
    },
    visa: {
      en: '2-Year Graduate Route Post-Study Work Visa (Skilled Worker sponsorship later)',
      hi: '2-वर्षीय ग्रेजुएट रूट पोस्ट-स्टडी वर्क वीज़ा (आगे स्किल्ड वर्कर वीज़ा)',
    },
  },
  {
    country: { en: 'USA 🇺🇸', hi: 'अमेरिका (USA) 🇺🇸' },
    fees: {
      en: '$24,000 – $55,000/yr (TA/RA waivers & Assistantships possible)',
      hi: '$24,000 – $55,000/वर्ष (TA/RA व फेलोशिप से शुल्क माफी संभव)',
    },
    exams: {
      en: 'GRE (315–325+ for Top 30 CS) + TOEFL 95+ / IELTS 7.0',
      hi: 'GRE (टॉप-30 CS हेतु 315–325+) + TOEFL 95+ / IELTS 7.0',
    },
    visa: {
      en: '12-Month OPT + 24-Month STEM OPT Extension = 36 Months Work Permit',
      hi: '12 माह OPT + 24 माह STEM विस्तार = कुल 36 माह वर्क परमिट (F-1 → H-1B)',
    },
  },
  {
    country: { en: 'Canada 🇨🇦', hi: 'कनाडा (Canada) 🇨🇦' },
    fees: {
      en: 'CAD 20,000 – 38,000/yr + GIC living deposit',
      hi: 'CAD 20,000 – 38,000/वर्ष + GIC जीवन-व्यय जमा',
    },
    exams: {
      en: 'IELTS 6.5–7.0 + GRE recommended for thesis-based UofT / UBC / Waterloo',
      hi: 'IELTS 6.5–7.0 + थीसिस आधारित शीर्ष विवि (UofT/UBC) हेतु GRE उपयोगी',
    },
    visa: {
      en: 'Up to 3-Year PGWP (Post-Graduation Work Permit) + Express Entry PR path',
      hi: '3 वर्ष तक PGWP (पोस्ट-ग्रेजुएशन वर्क परमिट) + Express Entry PR मार्ग',
    },
  },
  {
    country: { en: 'Australia 🇦🇺', hi: 'ऑस्ट्रेलिया (Australia) 🇦🇺' },
    fees: {
      en: 'AUD 32,000 – 48,000/yr (Merit scholarships 20–30% available)',
      hi: 'AUD 32,000 – 48,000/वर्ष (मेरिट पर 20–30% छात्रवृत्ति उपलब्ध)',
    },
    exams: {
      en: 'IELTS 6.5 / PTE 58+ · GRE usually not required',
      hi: 'IELTS 6.5 / PTE 58+ · सामान्यतः GRE की आवश्यकता नहीं',
    },
    visa: {
      en: '2–3 Years Temporary Graduate Visa (Subclass 485) + extra year in regional cities',
      hi: '2–3 वर्ष अस्थायी ग्रेजुएट वीज़ा (Subclass 485) + रीजनल शहरों में अतिरिक्त वर्ष',
    },
  },
];

export function CollegesAbroadTab({ medium }: CollegesAbroadTabProps) {
  const [examFilter, setExamFilter] = useState<'ALL' | UpCollegeRow['exam']>('ALL');

  const visibleColleges =
    examFilter === 'ALL'
      ? UP_TOP_10_COLLEGES
      : UP_TOP_10_COLLEGES.filter((c) => c.exam === examFilter);

  const roadmapSteps =
    medium === 'hi'
      ? [
          '1. स्नातक आधार (CGPA 7.5+): सेमेस्टर के साथ 2 मजबूत प्रोजेक्ट, इंटर्नशिप या रिसर्च पेपर तैयार करें।',
          '2. परीक्षा तैयारी (जुलाई–दिसंबर): IELTS (6.5–7.5) / TOEFL तथा GRE (315+) या GATE (जर्मनी/सिंगापुर हेतु) दें।',
          '3. शॉर्टलिस्ट व दस्तावेज़: 6–8 Ambitious/Target/Safe विश्वविद्यालय चुनें; SOP (Statement of Purpose), 2–3 LOR व यूरोप के लिए APS सर्टिफिकेट बनवाएं।',
          '4. आवेदन व छात्रवृत्ति: Fall (सितंबर) इनटेक के लिए Oct–Jan में आवेदन करें; DAAD (जर्मनी), Chevening (UK), Fulbright या यूनिवर्सिटी मेरिट फंडिंग भरें।',
          '5. वित्त व वीज़ा: ऑफर लेटर (Admit) आने पर शिक्षा ऋण / ब्लॉक्ड अकाउंट (जर्मनी) तैयार कर स्टूडेंट वीज़ा (F-1 / Tier-4 / D-Visa) लगवाएं।',
          '6. पोस्ट-स्टडी वर्क व करियर: डिग्री के दौरान को-ऑप/इंटर्नशिप करके OPT / PSW / EU Blue Card के माध्यम से फुल-टाइम नौकरी पाएं।',
        ]
      : [
          '1. Build Undergraduate Base (CGPA 7.5+): Maintain strong academics with 2 solid projects, internships, or a research paper.',
          '2. Standardized Tests (Jul–Dec): Score IELTS (6.5–7.5) or TOEFL (95+) plus GRE (315+ for US) or GATE (accepted in Germany/Singapore).',
          '3. Shortlist & Documents: Pick 6–8 Ambitious/Match/Safe universities; craft a tailored SOP, collect 2–3 LORs, and get APS for Germany.',
          '4. Apply Early & Target Scholarships: Submit Fall intake forms (Oct–Jan); apply for DAAD, Chevening, Fulbright, or departmental scholarships.',
          '5. Funding & Student Visa: Finalize admit letter, arrange education loan or German Blocked Account, and complete visa biometrics.',
          '6. Internships & Post-Study Work: Convert summer co-ops into full-time offers using STEM OPT, UK Graduate Route, PGWP, or EU Blue Card.',
        ];

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#312e81] dark:text-white">
          🌍{' '}
          {medium === 'hi'
            ? 'कॉलेज और विदेश अध्ययन गाइड (Colleges & Abroad)'
            : 'Colleges, M.Tech CSE & Study Abroad Guide'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          {medium === 'hi'
            ? 'उत्तर प्रदेश के शीर्ष इंजीनियरिंग कॉलेज, GATE M.Tech CSE व ₹12,400/माह छात्रवृत्ति, तथा विदेश में मास्टर्स की संपूर्ण तुलना।'
            : 'Complete directory for UP Top 10 Engineering Colleges, M.Tech CSE via GATE/CUET PG, and global Masters roadmap.'}
        </p>
      </section>

      {/* CARD 1: UP Engineering Colleges */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#312e81] dark:bg-indigo-950 dark:text-emerald-400">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#312e81] dark:text-white">
                {medium === 'hi'
                  ? '1. उत्तर प्रदेश इंजीनियरिंग कॉलेज (UP Engineering Colleges)'
                  : '1. UP Engineering Colleges (~750+ Total Institutes)'}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {medium === 'hi'
                  ? 'UP में कुल ~750+ इंजीनियरिंग कॉलेज (AKTU संबद्ध, राज्य सरकारी, केंद्रीय IIT/NIT/IIIT और निजी संस्थान) हैं। नीचे टॉप 10 कॉलेज, प्रवेश परीक्षा और कटऑफ देखें:'
                  : 'Uttar Pradesh hosts ~750+ AKTU, State Govt, Central (IIT/NIT/IIIT), and Private engineering colleges. Top 10 institutes, entrance exams, and General cutoffs:'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {(
              [
                { id: 'ALL', label: medium === 'hi' ? 'सभी (Top 10)' : 'All (Top 10)' },
                { id: 'JEE Advanced', label: 'JEE Advanced' },
                { id: 'JEE Main / JoSAA', label: 'JEE Main / JoSAA' },
                { id: 'JEE Main / UPTAC', label: 'JEE Main / UPTAC' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setExamFilter(btn.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  examFilter === btn.id
                    ? 'bg-[#312e81] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Highlight Stats */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <p className="text-xs font-bold uppercase tracking-wide text-[#312e81] dark:text-indigo-300">
              {medium === 'hi' ? 'UP में कुल कॉलेज' : 'Total Colleges in UP'}
            </p>
            <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
              750+
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {medium === 'hi'
                ? 'AKTU + राज्य विश्वविद्यालय + केंद्रीय संस्थान'
                : 'AKTU + State Govt + Central IIT/NIT/IIIT'}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/30">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
              {medium === 'hi' ? 'मुख्य काउंसलिंग पोर्टल' : 'Primary Counselling'}
            </p>
            <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              JoSAA & UPTAC (AKTU)
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {medium === 'hi'
                ? 'HBTU व MMMUT की पृथक पोर्टल काउंसलिंग भी होती है'
                : 'HBTU & MMMUT also run dedicated JEE Main portals'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              {medium === 'hi' ? 'प्रमुख प्रवेश परीक्षाएं' : 'Entrance Exams'}
            </p>
            <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              JEE Advanced · JEE Main
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {medium === 'hi'
                ? '85% UP होम-स्टेट कोटा राज्य व निजी कॉलेजों में लागू'
                : 'UP Home-State quota applies in state & AKTU colleges'}
            </p>
          </div>
        </div>

        {/* Top 10 Colleges Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">{medium === 'hi' ? 'कॉलेज नाम' : 'College Name'}</th>
                <th className="px-4 py-3">{medium === 'hi' ? 'प्रकार' : 'Category'}</th>
                <th className="px-4 py-3">{medium === 'hi' ? 'प्रवेश परीक्षा' : 'Entrance Exam'}</th>
                <th className="px-4 py-3">{medium === 'hi' ? 'अपेक्षित कटऑफ (Gen)' : 'Expected Cutoff (Gen)'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {visibleColleges.map((col) => (
                <tr
                  key={col.rank}
                  className="bg-white hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 font-mono-tabular font-bold text-[#312e81] dark:text-emerald-400">
                    {col.rank}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={col.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-[#312e81] dark:text-white dark:hover:text-emerald-400"
                    >
                      <span>{col.name}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" />
                    </a>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{col.city}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                    {col.type[medium]}
                  </td>
                  <td className="px-4 py-3 font-semibold text-xs text-[#312e81] dark:text-indigo-300">
                    {col.exam}
                  </td>
                  <td className="px-4 py-3 font-mono-tabular text-xs text-slate-700 dark:text-slate-200">
                    {col.cutoff[medium]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CARD 2: M.Tech CSE Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#10b981] dark:bg-emerald-950 dark:text-emerald-400">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#312e81] dark:text-white">
              {medium === 'hi'
                ? '2. M.Tech CSE पूर्ण गाइड (GATE, कॉलेज व ₹12,400 स्टाइपेंड)'
                : '2. M.Tech CSE Complete Guide'}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {medium === 'hi'
                ? 'शीर्ष संस्थान, प्रवेश परीक्षाएं (GATE / CUET PG / PGEE), लक्ष्य अंक और AICTE मासिक छात्रवृत्ति विवरण।'
                : 'Best M.Tech CSE institutes in India, entrance routes, target marks/scores, and AICTE monthly stipend.'}
            </p>
          </div>
        </div>

        {/* Stipend Banner */}
        <div className="flex flex-col gap-3 rounded-xl border-2 border-[#10b981]/50 bg-emerald-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-800 dark:bg-emerald-950/30">
          <div className="flex items-start gap-3">
            <Banknote className="mt-0.5 h-6 w-6 shrink-0 text-[#10b981]" />
            <div>
              <h3 className="font-display text-base font-bold text-emerald-950 dark:text-emerald-200">
                {medium === 'hi'
                  ? '₹12,400 / माह GATE (AICTE / MoE) छात्रवृत्ति स्टाइपेंड'
                  : '₹12,400 / Month GATE Scholarship Stipend (AICTE / MoE)'}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-emerald-900 dark:text-emerald-300">
                {medium === 'hi'
                  ? 'वैध GATE स्कोर के साथ IIT, NIT, IIIT या AICTE-अनुमोदित संस्थान में M.Tech करने पर 24 महीनों तक ₹12,400/माह (कुल ₹2,97,600) टीचिंग असिस्टेंटशिप स्टाइपेंड मिलता है।'
                  : 'Valid GATE qualifiers admitted to IITs, NITs, IIITs, or AICTE-approved M.Tech programs receive ₹12,400/month for 24 months (₹2,97,600 total) against 8 hrs/week TA duty.'}
              </p>
            </div>
          </div>
          <span className="font-mono-tabular text-lg font-bold text-[#10b981] shrink-0">
            ₹12,400/mo
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Best Colleges */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="font-display text-sm font-bold text-[#312e81] dark:text-emerald-400">
              {medium === 'hi' ? 'सर्वश्रेष्ठ M.Tech CSE कॉलेज' : 'Best Colleges for M.Tech CSE'}
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                <strong>IISc Bangalore & Old IITs:</strong> IIT Bombay, IIT Madras, IIT Delhi, IIT
                Kanpur, IIT Kharagpur, IIT Roorkee
              </li>
              <li>
                <strong>IIIT Hyderabad:</strong>{' '}
                {medium === 'hi'
                  ? 'AI, सिस्टम व 40+ LPA प्लेसमेंट के लिए शीर्ष (PGEE से प्रवेश)'
                  : 'Top-tier CS research & placements (via PGEE, no GATE needed)'}
              </li>
              <li>
                <strong>Top NITs & Central:</strong> NIT Trichy, NIT Warangal, NIT Surathkal, IIT
                (BHU) Varanasi, MNNIT Allahabad, JNU Delhi
              </li>
            </ul>
          </div>

          {/* Required Exams */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="font-display text-sm font-bold text-[#312e81] dark:text-emerald-400">
              {medium === 'hi' ? 'प्रमुख प्रवेश परीक्षाएं' : 'Required Entrance Exams'}
            </h3>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                <strong>GATE (CS / DA):</strong>{' '}
                {medium === 'hi'
                  ? 'सभी IITs, IISc, NITs (CCMT) व PSU (IOCL, ONGC, BARC) के लिए अनिवार्य।'
                  : 'Mandatory for IITs (COAP), IISc, NITs (CCMT) & ₹12,400 stipend.'}
              </li>
              <li>
                <strong>IIIT-H PGEE:</strong>{' '}
                {medium === 'hi'
                  ? 'अप्रैल/मई में अलग परीक्षा (कोई GATE आवश्यक नहीं) — Gen Aptitude + CS।'
                  : 'Dedicated IIIT Hyderabad exam (General Aptitude + Subject CS) + interview.'}
              </li>
              <li>
                <strong>CUET PG (SCQP09):</strong>{' '}
                {medium === 'hi'
                  ? 'JNU, DU, BHU और केंद्रीय विश्वविद्यालयों में M.Tech / MCA / M.Sc CS हेतु।'
                  : 'Accepted by JNU, DU, Central Universities & State Technical Univs.'}
              </li>
            </ul>
          </div>

          {/* Target Marks & Score */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="font-display text-sm font-bold text-[#312e81] dark:text-emerald-400">
              {medium === 'hi' ? 'लक्ष्य अंक व GATE स्कोर (Target)' : 'Target Marks & Score (Gen)'}
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 font-mono-tabular">
              <li>
                <strong>IISc / IIT B, M, D, K:</strong> 68–82/100 marks · Score 780–890+ (Top 300 AIR)
              </li>
              <li>
                <strong>IIT Roorkee / Guwahati / BHU:</strong> 60–68 marks · Score 700–775
              </li>
              <li>
                <strong>NIT Trichy / Warangal / Surathkal:</strong> 52–60 marks · Score 620–700
              </li>
              <li>
                <strong>New IITs / Good NITs / JNU:</strong> 42–52 marks (or CUET PG 210+/300)
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CARD 3: Study Abroad & Masters Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#312e81] dark:bg-indigo-950 dark:text-emerald-400">
            <Globe2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#312e81] dark:text-white">
              {medium === 'hi'
                ? '3. विदेश में पढ़ाई और मास्टर्स गाइड (Study Abroad & Masters)'
                : '3. Study Abroad & Masters Complete Guide'}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {medium === 'hi'
                ? 'स्नातक (Graduation) के बाद विदेश जाने की 6-चरणीय योजना और शीर्ष 5 देशों की फीस, परीक्षा व वर्क वीज़ा तुलना।'
                : 'Step-by-step post-graduation roadmap plus fee, exam & post-study work visa comparison across top 5 countries.'}
            </p>
          </div>
        </div>

        {/* Step-by-Step Roadmap */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {roadmapSteps.map((step, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" />
              <span>{step}</span>
            </div>
          ))}
        </div>

        {/* Country Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                <th className="px-4 py-3">{medium === 'hi' ? 'देश' : 'Country'}</th>
                <th className="px-4 py-3">{medium === 'hi' ? 'ट्यूशन फीस व खर्च' : 'Tuition & Cost'}</th>
                <th className="px-4 py-3">{medium === 'hi' ? 'आवश्यक परीक्षाएं' : 'Exams Required'}</th>
                <th className="px-4 py-3">
                  {medium === 'hi' ? 'पोस्ट-स्टडी वर्क वीज़ा नियम' : 'Post-Study Work Visa Rules'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {COUNTRY_COMPARISON.map((row) => (
                <tr
                  key={row.country.en}
                  className="bg-white hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3.5 font-display font-bold text-[#312e81] dark:text-emerald-400 whitespace-nowrap">
                    {row.country[medium]}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {row.fees[medium]}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {row.exams[medium]}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium leading-relaxed text-emerald-800 dark:text-emerald-300">
                    {row.visa[medium]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
