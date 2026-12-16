import type { BazaarListing, LocalRanker } from '../types.ts';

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
      { name: 'Ayodhya', cities: ['Ayodhya Dham', 'Faizabad', 'Bikapur', 'Rudauli', 'Sohawal'] },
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
    { name: 'Ananya Verma', city: 'Nawabganj', exam: 'DSSSB PRT', points: 1680, dailyHours: 7.0 },
    { name: 'Rohit Yadav', city: 'Nawabganj', exam: 'UPSSSC PET', points: 1540, dailyHours: 6.5 },
    { name: 'Shalini Tiwari', city: 'Fatehpur', exam: 'SSC CGL', points: 1410, dailyHours: 6.0 },
    { name: 'Aman Kumar', city: 'Ramnagar', exam: 'NEET UG', points: 1290, dailyHours: 5.5 },
    { name: 'Priya Singh', city: 'Haidergarh', exam: 'Class 12 PCM', points: 1180, dailyHours: 5.0 },
    { name: 'Saurabh Maurya', city: 'Nawabganj', exam: 'BTech CSE', points: 1060, dailyHours: 4.5 },
    { name: 'Kajal Gautam', city: 'Zaidpur', exam: 'DSSSB MTS', points: 940, dailyHours: 4.0 },
    { name: 'Deepak Mishra', city: 'Nawabganj', exam: 'Railway NTPC', points: 830, dailyHours: 3.5 },
    { name: 'Nidhi Pandey', city: 'Fatehpur', exam: 'Class 10 Board', points: 720, dailyHours: 3.5 },
    { name: 'Harsh Verma', city: 'Ramnagar', exam: 'NDA', points: 610, dailyHours: 3.0 },
  ],
  Lucknow: [
    { name: 'Siddharth Mishra', city: 'Gomti Nagar', exam: 'UPSC CSE', points: 1840, dailyHours: 7.5 },
    { name: 'Neha Shukla', city: 'Aliganj', exam: 'SSC CGL', points: 1690, dailyHours: 6.5 },
    { name: 'Vivek Gupta', city: 'Alambagh', exam: 'BTech CSE', points: 1530, dailyHours: 6.0 },
    { name: 'Pooja Rawat', city: 'Hazratganj', exam: 'UPPCS', points: 1410, dailyHours: 5.5 },
    { name: 'Arjun Srivastava', city: 'Indira Nagar', exam: 'GATE', points: 1290, dailyHours: 5.0 },
    { name: 'Meenakshi Joshi', city: 'Gomti Nagar', exam: 'NEET UG', points: 1150, dailyHours: 5.0 },
    { name: 'Karan Chauhan', city: 'Alambagh', exam: 'DSSSB MTS', points: 1020, dailyHours: 4.5 },
    { name: 'Riya Tiwari', city: 'Aliganj', exam: 'CA Foundation', points: 890, dailyHours: 4.0 },
    { name: 'Ankit Yadav', city: 'Hazratganj', exam: 'UPSSSC PET', points: 760, dailyHours: 3.5 },
    { name: 'Tanya Verma', city: 'Indira Nagar', exam: 'Class 12 PCB', points: 640, dailyHours: 3.0 },
  ],
  Kanpur: [
    { name: 'Harshvardhan Tiwari', city: 'Kakadeo', exam: 'GATE', points: 1810, dailyHours: 7.0 },
    { name: 'Kriti Agarwal', city: 'Swaroop Nagar', exam: 'CA Foundation', points: 1660, dailyHours: 6.5 },
    { name: 'Devendra Patel', city: 'Kalyanpur', exam: 'SSC CGL', points: 1510, dailyHours: 6.0 },
    { name: 'Sneha Dixit', city: 'Govind Nagar', exam: 'NEET UG', points: 1380, dailyHours: 5.5 },
    { name: 'Abhishek Singh', city: 'Kakadeo', exam: 'BTech CSE', points: 1240, dailyHours: 5.0 },
    { name: 'Palak Mishra', city: 'Swaroop Nagar', exam: 'Class 12 PCM', points: 1100, dailyHours: 4.5 },
    { name: 'Mohit Awasthi', city: 'Kalyanpur', exam: 'Railway ALP', points: 960, dailyHours: 4.0 },
    { name: 'Swati Bajpai', city: 'Govind Nagar', exam: 'DSSSB PRT', points: 840, dailyHours: 3.5 },
    { name: 'Prashant Verma', city: 'Kakadeo', exam: 'NDA', points: 710, dailyHours: 3.5 },
    { name: 'Aditi Gupta', city: 'Swaroop Nagar', exam: 'Class 10 Board', points: 590, dailyHours: 3.0 },
  ],
  Ayodhya: [
    { name: 'Utkarsh Pandey', city: 'Ayodhya Dham', exam: 'UPSC CSE', points: 1730, dailyHours: 7.0 },
    { name: 'Shruti Dubey', city: 'Faizabad', exam: 'UPPCS', points: 1590, dailyHours: 6.5 },
    { name: 'Manish Tiwari', city: 'Bikapur', exam: 'SSC CGL', points: 1440, dailyHours: 6.0 },
    { name: 'Anjali Verma', city: 'Rudauli', exam: 'NEET UG', points: 1310, dailyHours: 5.5 },
    { name: 'Gaurav Yadav', city: 'Faizabad', exam: 'BTech ME', points: 1170, dailyHours: 5.0 },
    { name: 'Sakshi Shukla', city: 'Ayodhya Dham', exam: 'DSSSB TGT', points: 1030, dailyHours: 4.5 },
    { name: 'Nitin Maurya', city: 'Sohawal', exam: 'UPSSSC PET', points: 910, dailyHours: 4.0 },
    { name: 'Komal Singh', city: 'Faizabad', exam: 'Banking IBPS', points: 790, dailyHours: 3.5 },
    { name: 'Ashutosh Mishra', city: 'Bikapur', exam: 'Class 12 PCM', points: 680, dailyHours: 3.0 },
    { name: 'Divya Tripathi', city: 'Rudauli', exam: 'Class 10 Board', points: 570, dailyHours: 3.0 },
  ],
  Patna: [
    { name: 'Rishabh Kumar', city: 'Kankarbagh', exam: 'BPSC', points: 1790, dailyHours: 7.5 },
    { name: 'Soniya Kumari', city: 'Boring Road', exam: 'Railway NTPC', points: 1640, dailyHours: 6.5 },
    { name: 'Nitish Raj', city: 'Rajendra Nagar', exam: 'SSC CGL', points: 1490, dailyHours: 6.0 },
    { name: 'Anshu Priya', city: 'Musallahpur Hat', exam: 'UPSC CSE', points: 1350, dailyHours: 5.5 },
    { name: 'Vikash Yadav', city: 'Kankarbagh', exam: 'BTech CSE', points: 1210, dailyHours: 5.0 },
    { name: 'Pallavi Jha', city: 'Boring Road', exam: 'NEET UG', points: 1080, dailyHours: 4.5 },
    { name: 'Sumit Sinha', city: 'Rajendra Nagar', exam: 'GATE', points: 950, dailyHours: 4.0 },
    { name: 'Neha Bharti', city: 'Kankarbagh', exam: 'Banking SBI', points: 820, dailyHours: 3.5 },
    { name: 'Rakesh Thakur', city: 'Musallahpur Hat', exam: 'NDA', points: 700, dailyHours: 3.5 },
    { name: 'Komal Kumari', city: 'Boring Road', exam: 'Class 12 PCB', points: 580, dailyHours: 3.0 },
  ],
};

export function getDistrictToppers(district: string, defaultCities: string[]): LocalRanker[] {
  if (DISTRICT_LEADERBOARD_SEED[district]) {
    return DISTRICT_LEADERBOARD_SEED[district];
  }
  const c0 = defaultCities[0] || district;
  const c1 = defaultCities[1] || c0;
  const names = [
    'Aarav Sharma',
    'Neha Verma',
    'Rohan Patel',
    'Kavya Joshi',
    'Aditya Tiwari',
    'Pooja Singh',
    'Mohit Gupta',
    'Sneha Yadav',
    'Vikram Chauhan',
    'Ritu Mishra',
  ];
  const exams = [
    'UPSC CSE',
    'SSC CGL',
    'DSSSB PRT',
    'NEET UG',
    'BTech CSE',
    'GATE',
    'UPSSSC PET',
    'Class 12 PCM',
    'Banking PO',
    'NDA',
  ];
  return names.map((name, i) => ({
    name,
    city: i % 2 === 0 ? c0 : c1,
    exam: exams[i],
    points: 1650 - i * 115,
    dailyHours: Number((7.0 - i * 0.4).toFixed(1)),
  }));
}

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
      en: 'National Scholarship Portal (NSP)',
      hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)',
    },
    authority: {
      en: 'Government of India · scholarships.gov.in',
      hi: 'भारत सरकार · scholarships.gov.in',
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
      en: ['Aadhaar & OTR (One Time Registration)', 'Previous Marksheet', 'Income & Caste Certificate', 'Institute Bonafide & NPCI Bank Account'],
      hi: ['आधार व OTR पंजीकरण', 'पिछली अंकतालिका', 'आय एवं जाति प्रमाण पत्र', 'संस्थान बोनाफाइड व NPCI बैंक खाता'],
    },
    portalUrl: 'https://scholarships.gov.in',
    deadlineHint: { en: 'Usually Aug – Nov each cycle', hi: 'सामान्यतः अगस्त – नवंबर प्रत्येक सत्र' },
  },
  {
    id: 'up-scholarship',
    name: {
      en: 'UP Scholarship (Dashmottar & Pre-Matric)',
      hi: 'UP छात्रवृत्ति (दशमोत्तर एवं पूर्वदशम)',
    },
    authority: {
      en: 'Govt. of Uttar Pradesh · scholarship.up.gov.in',
      hi: 'उत्तर प्रदेश सरकार · scholarship.up.gov.in',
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
      en: ['UP Income Certificate (Tehsil verified)', 'Domicile & Caste Certificate', 'Fee Receipt & Enrollment No.', 'Aadhaar-seeded Bank Passbook'],
      hi: ['तहसील सत्यापित आय प्रमाण पत्र', 'निवास व जाति प्रमाण पत्र', 'शुल्क रसीद व पंजीकरण संख्या', 'आधार से लिंक बैंक खाता'],
    },
    portalUrl: 'https://scholarship.up.gov.in',
    deadlineHint: { en: 'July – December each cycle', hi: 'जुलाई – दिसंबर प्रत्येक सत्र' },
  },
  {
    id: 'aicte',
    name: {
      en: 'AICTE Schemes (Pragati, Saksham & Swanath)',
      hi: 'AICTE छात्रवृत्ति योजनाएं (प्रगति, सक्षम व स्वनाथ)',
    },
    authority: {
      en: 'AICTE India · aicte-india.org',
      hi: 'अखिल भारतीय तकनीकी शिक्षा परिषद · aicte-india.org',
    },
    eligibility: {
      en: 'For BTech & Technical Diploma students: Pragati (Girl students), Saksham (Differently-abled), Swanath (Orphan/Defence wards), family income ≤ ₹8 Lakh.',
      hi: 'बी.टेक व पॉलिटेक्निक छात्रों हेतु: प्रगति (छात्राएं), सक्षम (दिव्यांग छात्र), स्वनाथ (अनाथ/शहीद आश्रित), पारिवारिक आय ≤ ₹8 लाख।',
    },
    amount: {
      en: '₹50,000 per year directly to student account (up to 4 years)',
      hi: '₹50,000 प्रति वर्ष सीधे छात्र के बैंक खाते में (4 वर्षों तक)',
    },
    documents: {
      en: ['Class 10 & 12 Marksheets', 'BTech/Diploma Admission Letter', 'Income Certificate (< ₹8 Lakh)', 'Director/Principal Verification'],
      hi: ['कक्षा 10 व 12 अंकतालिका', 'बी.टेक/डिप्लोमा प्रवेश पत्र', 'आय प्रमाण पत्र (< ₹8 लाख)', 'संस्थान सत्यापन पत्र'],
    },
    portalUrl: 'https://www.aicte-india.org',
    deadlineHint: { en: 'September – December', hi: 'सितंबर – दिसंबर' },
  },
  {
    id: 'vidyalaxmi',
    name: {
      en: 'PM Vidyalaxmi (Education Loan & Interest Subsidy)',
      hi: 'PM विद्यालक्ष्मी पोर्टल (शिक्षा ऋण व ब्याज सब्सिडी)',
    },
    authority: {
      en: 'Dept. of Higher Education · pmvidyalaxmi.co.in',
      hi: 'उच्च शिक्षा विभाग · pmvidyalaxmi.co.in',
    },
    eligibility: {
      en: 'Merit-based collateral-free education loans & 3%–100% interest subvention for BTech, Medical, CA, and Higher Education students across QHEIs.',
      hi: 'बी.टेक, मेडिकल, CA व उच्च शिक्षा छात्रों के लिए बिना गारंटी शिक्षा ऋण एवं 3%–100% ब्याज सब्सिडी सहायता।',
    },
    amount: {
      en: 'Collateral-free loans up to ₹7.5L–₹10L+ with Govt Interest Subvention',
      hi: '₹7.5 लाख–₹10 लाख+ तक बिना गारंटी ऋण व सरकारी ब्याज छूट',
    },
    documents: {
      en: ['Admission Offer Letter & Fee Structure', 'Aadhaar, PAN & Academic Records', 'Family Income Certificate (for interest subsidy)', 'Co-applicant KYC'],
      hi: ['प्रवेश पत्र एवं शुल्क विवरण', 'आधार, पैन व अंकतालिका', 'आय प्रमाण पत्र (ब्याज छूट हेतु)', 'अभिभावक KYC'],
    },
    portalUrl: 'https://pmvidyalaxmi.co.in',
    deadlineHint: { en: 'Open all year round', hi: 'पूरे वर्ष खुला रहता है' },
  },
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
