import type { BazaarListing, ExamCountdown, LocalRanker } from '../types.ts';

export interface StateDistrictMap {
  state: string;
  districts: {
    name: string;
    cities: string[];
  }[];
}

export const INDIA_LOCATIONS: StateDistrictMap[] = [
  {
    state: 'Uttar Pradesh',
    districts: [
      { name: 'Barabanki', cities: ['Nawabganj', 'Ramnagar', 'Fatehpur', 'Haidergarh', 'Zaidpur'] },
      { name: 'Lucknow', cities: ['Gomti Nagar', 'Alambagh', 'Hazratganj', 'Indira Nagar', 'Aliganj'] },
      { name: 'Kanpur', cities: ['Swaroop Nagar', 'Kakadeo', 'Govind Nagar', 'Kalyanpur'] },
      { name: 'Prayagraj', cities: ['Civil Lines', 'Katra', 'Allahpur', 'Naini'] },
      { name: 'Varanasi', cities: ['Lanka', 'Sigra', 'Bhelupur', 'Shivpur'] },
    ],
  },
  {
    state: 'Bihar',
    districts: [
      { name: 'Patna', cities: ['Kankarbagh', 'Boring Road', 'Rajendra Nagar', 'Musallahpur Hat'] },
      { name: 'Gaya', cities: ['Civil Lines', 'Bodh Gaya', 'Rampur'] },
      { name: 'Muzaffarpur', cities: ['Mithanpura', 'Kalyani', 'Bhagwanpur'] },
    ],
  },
  {
    state: 'Delhi',
    districts: [
      { name: 'North Delhi', cities: ['Mukherjee Nagar', 'GTB Nagar', 'Kamla Nagar'] },
      { name: 'Central Delhi', cities: ['Old Rajendra Nagar', 'Karol Bagh', 'Patel Nagar'] },
      { name: 'East Delhi', cities: ['Laxmi Nagar', 'Mayur Vihar', 'Preet Vihar'] },
    ],
  },
  {
    state: 'Rajasthan',
    districts: [
      { name: 'Jaipur', cities: ['Gopalpura', 'Mansarovar', 'Vaishali Nagar'] },
      { name: 'Kota', cities: ['Talwandi', 'Vigyan Nagar', 'Mahaveer Nagar'] },
    ],
  },
  {
    state: 'Madhya Pradesh',
    districts: [
      { name: 'Indore', cities: ['Bhawarkua', 'Vijay Nagar', 'Palasia'] },
      { name: 'Bhopal', cities: ['MP Nagar', 'Kolar Road', 'Arera Colony'] },
    ],
  },
  {
    state: 'Maharashtra',
    districts: [
      { name: 'Pune', cities: ['Sadashiv Peth', 'Kothrud', 'Shivajinagar'] },
      { name: 'Mumbai', cities: ['Dadar', 'Andheri', 'Thane'] },
    ],
  },
];

export const DISTRICT_LEADERBOARD_SEED: Record<string, LocalRanker[]> = {
  Barabanki: [
    { name: 'Ananya Verma', city: 'Nawabganj', exam: 'DSSSB PRT', points: 1480, dailyHours: 6.5 },
    { name: 'Rohit Yadav', city: 'Nawabganj', exam: 'UPSSSC PET', points: 1310, dailyHours: 5.5 },
    { name: 'Shalini Tiwari', city: 'Fatehpur', exam: 'SSC CGL', points: 1140, dailyHours: 5.0 },
    { name: 'Aman Kumar', city: 'Ramnagar', exam: 'NEET UG', points: 920, dailyHours: 4.5 },
    { name: 'Priya Singh', city: 'Haidergarh', exam: 'Class 12 PCM', points: 760, dailyHours: 4.0 },
  ],
  Lucknow: [
    { name: 'Siddharth Mishra', city: 'Gomti Nagar', exam: 'UPSC CSE', points: 1740, dailyHours: 7.5 },
    { name: 'Neha Shukla', city: 'Aliganj', exam: 'SSC CGL', points: 1520, dailyHours: 6.0 },
    { name: 'Vivek Gupta', city: 'Alambagh', exam: 'BTech CSE', points: 1280, dailyHours: 5.0 },
    { name: 'Pooja Rawat', city: 'Hazratganj', exam: 'UPPCS', points: 1090, dailyHours: 4.5 },
  ],
  Kanpur: [
    { name: 'Harshvardhan Tiwari', city: 'Kakadeo', exam: 'GATE', points: 1810, dailyHours: 7.0 },
    { name: 'Kriti Agarwal', city: 'Swaroop Nagar', exam: 'CA Foundation', points: 1540, dailyHours: 6.0 },
    { name: 'Devendra Patel', city: 'Kalyanpur', exam: 'SSC CGL', points: 1210, dailyHours: 5.0 },
  ],
  Patna: [
    { name: 'Rishabh Kumar', city: 'Kankarbagh', exam: 'BPSC', points: 1690, dailyHours: 7.0 },
    { name: 'Soniya Kumari', city: 'Boring Road', exam: 'Railway NTPC', points: 1420, dailyHours: 5.5 },
    { name: 'Nitish Raj', city: 'Rajendra Nagar', exam: 'SSC CGL', points: 1180, dailyHours: 4.5 },
  ],
};

export interface ScholarshipItem {
  id: string;
  name: { en: string; hi: string };
  authority: { en: string; hi: string };
  eligibility: { en: string; hi: string };
  amount: { en: string; hi: string };
  documents: { en: string[]; hi: string[] };
  portalUrl: string;
  deadlineHint: { en: string; hi: string };
}

export const SCHOLARSHIP_GUIDES: ScholarshipItem[] = [
  {
    id: 'nsp',
    name: {
      en: 'NSP — National Scholarship Portal',
      hi: 'NSP — राष्ट्रीय छात्रवृत्ति पोर्टल',
    },
    authority: {
      en: 'Ministry of Electronics & IT, Govt. of India',
      hi: 'भारत सरकार (केंद्रीय छात्रवृत्ति योजना)',
    },
    eligibility: {
      en: 'Pre-Matric (Class 1–10), Post-Matric (Class 11–12, BTech, UG/PG) with ≥50% marks and family income within scheme limit.',
      hi: 'प्री-मैट्रिक (कक्षा 1–10) व पोस्ट-मैट्रिक (कक्षा 11–12, बी.टेक, स्नातक) में न्यूनतम 50% अंक एवं निर्धारित पारिवारिक आय सीमा।',
    },
    amount: {
      en: '₹3,000 to ₹50,000+ per year (Fee + Maintenance)',
      hi: '₹3,000 से ₹50,000+ प्रति वर्ष (शुल्क एवं भत्ता)',
    },
    documents: {
      en: ['Aadhaar & OTR (One Time Registration)', 'Previous Marksheet', 'Income & Caste Certificate', 'Institute Bonafide & Bank Passbook (NPCI seeded)'],
      hi: ['आधार व OTR पंजीकरण', 'पिछली अंकतालिका', 'आय एवं जाति प्रमाण पत्र', 'संस्थान बोनाफाइड व NPCI लिंक बैंक खाता'],
    },
    portalUrl: 'https://scholarships.gov.in/',
    deadlineHint: { en: 'Usually Aug – Nov each academic cycle', hi: 'सामान्यतः अगस्त – नवंबर प्रत्येक सत्र' },
  },
  {
    id: 'up-scholarship',
    name: {
      en: 'UP Scholarship (Dashmottar & Pre-Matric)',
      hi: 'UP छात्रवृत्ति (दशमोत्तर एवं पूर्वदशम)',
    },
    authority: {
      en: 'Social Welfare Dept, Govt. of Uttar Pradesh',
      hi: 'समाज कल्याण विभाग, उत्तर प्रदेश सरकार',
    },
    eligibility: {
      en: 'UP domicile students studying in Class 9–12, BTech, ITI, Diploma, BA/BSc/BCom with family income ≤ ₹2–2.5 Lakh.',
      hi: 'उत्तर प्रदेश के निवासी छात्र जो कक्षा 9–12, बी.टेक, पॉलिटेक्निक या स्नातक में अध्ययनरत हों (आय सीमा ₹2–2.5 लाख)।',
    },
    amount: {
      en: 'Full Tuition Reimbursement + Monthly Maintenance Allowance',
      hi: 'पूर्ण शिक्षण शुल्क प्रतिपूर्ति + मासिक छात्रवृत्ति',
    },
    documents: {
      en: ['UP Income Certificate (tehsil verified)', 'Domicile & Caste Certificate', 'Fee Receipt & Enrollment No.', 'Aadhaar-linked Bank Account'],
      hi: ['तहसील सत्यापित आय प्रमाण पत्र', 'निवास व जाति प्रमाण पत्र', 'शुल्क रसीद व पंजीकरण संख्या', 'आधार से लिंक बैंक खाता'],
    },
    portalUrl: 'https://scholarship.up.gov.in/',
    deadlineHint: { en: 'July – December (Check District Welfare notice)', hi: 'जुलाई – दिसंबर (जिला समाज कल्याण सूचना देखें)' },
  },
  {
    id: 'pm-yasasvi',
    name: {
      en: 'PM-YASASVI & AICTE Pragati / Saksham',
      hi: 'PM-यशस्वी एवं AICTE प्रगति / सक्षम छात्रवृत्ति',
    },
    authority: {
      en: 'MSJE & AICTE (For School & BTech Students)',
      hi: 'सामाजिक न्याय मंत्रालय एवं AICTE (स्कूल व बी.टेक हेतु)',
    },
    eligibility: {
      en: 'OBC/EBC/DNT Class 9 & 11 students (PM-YASASVI) and BTech girl students / differently-abled students (AICTE).',
      hi: 'कक्षा 9 व 11 के OBC/EBC छात्र (PM-यशस्वी) तथा बी.टेक छात्राएं व दिव्यांग छात्र (AICTE प्रगति/सक्षम)।',
    },
    amount: {
      en: '₹50,000/year (AICTE) · ₹75,000–₹1,25,000/year (PM-YASASVI)',
      hi: '₹50,000/वर्ष (AICTE) · ₹75,000–₹1,25,000/वर्ष (PM-यशस्वी)',
    },
    documents: {
      en: ['Class 10/12 Marksheet', 'College Admission Letter', 'Income Certificate (< ₹8 Lakh for AICTE)', 'Bank Mandate Form'],
      hi: ['कक्षा 10/12 अंकतालिका', 'कॉलेज प्रवेश पत्र', 'आय प्रमाण पत्र (AICTE हेतु < ₹8 लाख)', 'बैंक मैंडेट फॉर्म'],
    },
    portalUrl: 'https://scholarships.gov.in/',
    deadlineHint: { en: 'September – December', hi: 'सितंबर – दिसंबर' },
  },
];

export const DEFAULT_EXAM_COUNTDOWNS: ExamCountdown[] = [
  { id: 'ex-1', name: 'DSSSB MTS / PRT', date: '2027-02-15' },
  { id: 'ex-2', name: 'Class 12 Board / NEET UG', date: '2027-03-01' },
  { id: 'ex-3', name: 'SSC CGL Tier-1', date: '2027-04-10' },
];

export const DEFAULT_BAZAAR_LISTINGS: BazaarListing[] = [
  {
    id: 'bz-1',
    title: 'DSSSB Complete General Paper + PYQ Solved Book (Hindi & English)',
    itemType: 'book',
    examCategory: 'Govt Exams (DSSSB / SSC)',
    city: 'Nawabganj',
    price: 220,
    condition: 'Like New (No markings)',
    whatsapp: '919876543210',
    sellerName: 'Ananya Verma',
    description: 'Latest edition solved papers for DSSSB MTS, PRT & TGT with Reasoning and Hindi.',
    postedAt: '2 days ago',
  },
  {
    id: 'bz-2',
    title: 'Class 12 PCM Handwritten Copy Notes (Physics + Organic Chemistry)',
    itemType: 'notes',
    examCategory: 'Class 1–12 (PCM / PCB)',
    city: 'Barabanki',
    price: 150,
    condition: 'Spiral Bound Clean Copy',
    whatsapp: '919811223344',
    sellerName: 'Priya Singh',
    description: 'Complete NCERT derivations, named reactions, and board topper formula sheets.',
    postedAt: '1 day ago',
  },
  {
    id: 'bz-3',
    title: 'BTech CSE Gate & Placement Handwritten Notes (DSA, OS, DBMS, CN)',
    itemType: 'notes',
    examCategory: 'BTech (CSE / ECE / ME)',
    city: 'Lucknow',
    price: 350,
    condition: '4 Spiral Registers',
    whatsapp: '919900112233',
    sellerName: 'Vivek Gupta',
    description: 'Clean class copy notes with solved GATE numericals and SQL cheat sheets.',
    postedAt: '3 days ago',
  },
  {
    id: 'bz-4',
    title: 'M. Laxmikanth Indian Polity 7th Ed + Spectrum Modern History',
    itemType: 'book',
    examCategory: 'Govt Exams (UPSC / State PSC)',
    city: 'Patna',
    price: 480,
    condition: 'Good Condition',
    whatsapp: '919700998877',
    sellerName: 'Rishabh Kumar',
    description: 'Combo of both standard UPSC/BPSC books, underlined neatly with pencil.',
    postedAt: '5 days ago',
  },
  {
    id: 'bz-5',
    title: 'NEET UG Biology NCERT Highlighted + 36 Years PYQ MTG',
    itemType: 'book',
    examCategory: 'Careers (NEET / JEE / CA)',
    city: 'Kanpur',
    price: 290,
    condition: 'Very Good',
    whatsapp: '919655443322',
    sellerName: 'Aman Kumar',
    description: 'Full 11th & 12th Biology NCERT + chapterwise PYQs.',
    postedAt: '4 days ago',
  },
];
