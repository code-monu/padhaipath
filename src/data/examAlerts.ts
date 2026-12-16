import type { ExamAlert } from '../types.ts';

export const LATEST_EXAM_ALERTS: ExamAlert[] = [
  {
    id: 'alert-ssc',
    examName: {
      en: 'SSC (CGL / CHSL / MTS 2027)',
      hi: 'SSC (CGL / CHSL / MTS 2027)',
    },
    cycleTag: 'SSC Calendar',
    upcomingDate: {
      en: 'Forms: Jan–Feb 2027 · Tier-1: Apr–May 2027',
      hi: 'फॉर्म: जन–फर 2027 · परीक्षा: अप्र–मई 2027',
    },
    status: {
      en: 'Upcoming Notification',
      hi: 'आगामी नोटिफिकेशन',
    },
    applyUrl: 'https://ssc.gov.in',
    courseSearchKeyword: 'SSC',
  },
  {
    id: 'alert-dsssb',
    examName: {
      en: 'DSSSB (MTS / PRT / TGT 2027)',
      hi: 'DSSSB (MTS / PRT / TGT 2027)',
    },
    cycleTag: 'Delhi Govt',
    upcomingDate: {
      en: 'Apply Window: Jan 2027 · CBT: Mar–Apr 2027',
      hi: 'आवेदन: जन 2027 · CBT परीक्षा: मार्च–अप्र 2027',
    },
    status: {
      en: 'Apply Soon',
      hi: 'जल्द आवेदन',
    },
    applyUrl: 'https://dsssbonline.nic.in',
    courseSearchKeyword: 'DSSSB',
  },
  {
    id: 'alert-upsssc',
    examName: {
      en: 'UPSSSC (PET / Junior Asst / Lekhpal)',
      hi: 'UPSSSC (PET / कनिष्ठ सहायक / लेखपाल)',
    },
    cycleTag: 'UP Govt',
    upcomingDate: {
      en: 'Registration: Feb 2027 · Mains: May 2027',
      hi: 'पंजीकरण: फर 2027 · मुख्य परीक्षा: मई 2027',
    },
    status: {
      en: 'Calendar Active',
      hi: 'कैलेंडर सक्रिय',
    },
    applyUrl: 'https://upsssc.gov.in',
    courseSearchKeyword: 'UPSSSC',
  },
  {
    id: 'alert-airforce',
    examName: {
      en: 'Indian Airforce (Agniveer Vayu & AFCAT)',
      hi: 'भारतीय वायु सेना (अग्निवीर वायु व AFCAT)',
    },
    cycleTag: 'IAF / CASB',
    upcomingDate: {
      en: 'AFCAT-1 Exam: Feb 2027 · Intake Form: Jan 2027',
      hi: 'AFCAT-1 परीक्षा: फर 2027 · फॉर्म: जन 2027',
    },
    status: {
      en: 'Forms Opening',
      hi: 'फॉर्म खुलने वाले हैं',
    },
    applyUrl: 'https://afcat.cdac.in',
    courseSearchKeyword: 'Indian Airforce',
  },
  {
    id: 'alert-railway',
    examName: {
      en: 'Railway RRB (NTPC / ALP / Group D)',
      hi: 'रेलवे RRB (NTPC / ALP / ग्रुप D)',
    },
    cycleTag: 'Indian Railways',
    upcomingDate: {
      en: 'CEN Cycle: Jan–Mar 2027 · CBT-1: May 2027',
      hi: 'CEN चक्र: जन–मार्च 2027 · CBT-1: मई 2027',
    },
    status: {
      en: 'Apply Portal Live',
      hi: 'आवेदन पोर्टल लाइव',
    },
    applyUrl: 'https://www.rrbapply.gov.in',
    courseSearchKeyword: 'Railway',
  },
  {
    id: 'alert-gate',
    examName: {
      en: 'GATE 2027 (BTech / MTech / PSU)',
      hi: 'GATE 2027 (BTech / MTech / PSU)',
    },
    cycleTag: 'IITs / IISc',
    upcomingDate: {
      en: 'Admit Card: Jan 2027 · Exam: 6, 7, 13, 14 Feb 2027',
      hi: 'एडमिट कार्ड: जन 2027 · परीक्षा: 6, 7, 13, 14 फर 2027',
    },
    status: {
      en: 'Exam in Feb 2027',
      hi: 'परीक्षा फर 2027',
    },
    applyUrl: 'https://gate2027.iitk.ac.in',
    courseSearchKeyword: 'GATE',
  },
];
