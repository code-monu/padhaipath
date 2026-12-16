import type {
  CourseItem,
  CourseRoadmap,
  LectureItem,
  QuizQuestion,
  StreamCategoryId,
} from '../types.ts';

export const STREAM_CATEGORIES: {
  id: StreamCategoryId;
  label: { en: string; hi: string };
  countLabel: { en: string; hi: string };
}[] = [
  {
    id: 'school',
    label: { en: 'Class 1–12', hi: 'कक्षा 1–12' },
    countLabel: { en: 'PCM · PCB · Commerce · Arts', hi: 'PCM · PCB · कॉमर्स · कला' },
  },
  {
    id: 'btech',
    label: { en: 'BTech', hi: 'बी.टेक (BTech)' },
    countLabel: { en: '11 Branches · CSE to Automobile', hi: '11 शाखाएं · CSE से ऑटोमोबाइल' },
  },
  {
    id: 'govt',
    label: { en: 'Govt Exams', hi: 'सरकारी परीक्षाएं' },
    countLabel: { en: 'SSC · DSSSB · UPSSSC · UPSC · GATE', hi: 'SSC · DSSSB · UPSSSC · UPSC · GATE' },
  },
  {
    id: 'career',
    label: { en: 'Careers', hi: 'करियर पथ' },
    countLabel: { en: 'SWE · Data · AI/ML · NEET · CA', hi: 'सॉफ्टवेयर · डेटा · AI/ML · NEET · CA' },
  },
  {
    id: 'mba',
    label: { en: 'MBA', hi: 'MBA (प्रबंधन)' },
    countLabel: { en: 'CAT · CMAT · Finance · Marketing', hi: 'CAT · CMAT · फाइनेंस · मार्केटिंग' },
  },
  {
    id: 'bca',
    label: { en: 'BCA', hi: 'BCA (कंप्यूटर)' },
    countLabel: { en: 'C/Java · Web Dev · DBMS · DSA', hi: 'C/Java · वेब देव · DBMS · DSA' },
  },
  {
    id: 'mtech_cse',
    label: { en: 'M.Tech CSE', hi: 'M.Tech CSE' },
    countLabel: { en: 'GATE CS · AI · Distributed Systems', hi: 'GATE CS · AI · डिस्ट्रीब्यूटेड सिस्टम' },
  },
  {
    id: 'msc',
    label: { en: 'M.Sc', hi: 'M.Sc (स्नातकोत्तर)' },
    countLabel: { en: 'Physics · Maths · Chemistry · CS', hi: 'भौतिकी · गणित · रसायन · CS' },
  },
  {
    id: 'diploma',
    label: { en: 'Diploma (Polytechnic)', hi: 'डिप्लोमा (पॉलिटेक्निक)' },
    countLabel: { en: 'JEECUP · EE · ME · Civil · CSE', hi: 'JEECUP · इलेक्ट्रिकल · मैकेनिकल · सिविल' },
  },
  {
    id: 'iti',
    label: { en: 'ITI', hi: 'ITI (कौशल ट्रेड)' },
    countLabel: { en: 'Electrician · Fitter · COPA · NCVT', hi: 'इलेक्ट्रीशियन · फिटर · COPA · NCVT' },
  },
  {
    id: 'cuet_ug',
    label: { en: 'CUET UG', hi: 'CUET UG (स्नातक)' },
    countLabel: { en: 'DU/BHU/AU · General Test · Domain', hi: 'DU/BHU/AU · जनरल टेस्ट · डोमेन' },
  },
  {
    id: 'cuet_pg',
    label: { en: 'CUET PG', hi: 'CUET PG (परास्नातक)' },
    countLabel: { en: 'MCA/CS · COQP12 MBA · M.Sc', hi: 'MCA/CS · COQP12 MBA · M.Sc' },
  },
];

const VERIFIED_STREAM_VIDEOS = {
  class1_8: ['ybVl7JeIELY', 'mxYoUDEgOXA', 'tCSgVnCKXTI'],
  class9_10: ['bAgkFDvofTc', '1QomffH_B_w', 'pzvQQNs2qEk'],
  class12_pcm: ['GtN6qRR78A8', 'ip6sNvps2Ew', 'R4rzDKQazKU'],
  class12_pcb: ['9_bPLUwb5cw', 'GVGhQTpPn98', '6kFi9FaSqX8'],
  commerce: ['EjXKYuxFlyM', 'b6FR2nsCz1I', 'crYHPknRygk'],
  arts: ['N-GYrgjSQxA', 'uAvyX0qBGJU', 'oexfuaLWfkI'],
  btech_cse: ['RBSGKlAvoiM', '-Mq8Mm_NGxI', 'hlGoQC332VM', 'CBYHwZcbD-s', 'kBwtbccrtlk'],
  btech_it: ['_uQrJ0TkZlc', 'hlGoQC332VM', 'F2FmTdLtb_4'],
  btech_aids: ['k9V3DapHEDA', 'i_LwzRVP7bg', '7eh4d6sabA0'],
  btech_ece: ['pDELW2pIvWw', 'ViEnnOhp-Mc', 'rw3U87aVfhc'],
  btech_ee: ['Ih92AK1D-2M', 'eH0Arl8Jc5A', 'V7EPvBVam5E'],
  btech_me: ['iyKYcK0RC4A', 'onasOsX1h1o', 'aQf6Q8t1FQE'],
  btech_ce: ['_0aaRDAdPTY', 'f24qqj5pTuQ', '_G6LG3KK8l4'],
  btech_chem: ['dxBD0j2gzjo', 'IHRr34lcVlc'],
  btech_aero: ['E3i_XHlVCeU', 'X1gEXs_gna4', 'edLnZgF9mUg'],
  btech_bio: ['CDw4WPng2iE', 'qbXtN-AiThQ', 'SsozxmGX6cM'],
  btech_auto: ['q5vgBPb8gSc', 'Qq11xSe0qqU', 'zYMzE4xnjtc'],
  ssc: ['C70sLQtXuSA', 'F1COq_lmuEw', '1OuozWcMr6Q'],
  dsssb: ['iWq5IWX0vaE', 'ul5PddynOAA', 'Ktst8RYcox8', 'I9Yj0vHPctM', '7DWKeHx1OSM'],
  upsssc: ['BuRqN682XBs', 'wOvBGv5U4KI', '_ML61xU0iKA'],
  banking: ['E-zSnD9C1UM', '7TnpuvGclTA', 'aTLa0LsMnk8'],
  railway: ['_edtu2M0IlE', 'SjmDpJowAO0', 'fa84uRxlpbc'],
  upsc: ['oHCadgblSqg', 'tnCwZsVP68U', 'rSZ69uc6qjw'],
  state_psc: ['z3SyCwX5Riw', 'iSc23xf52U4', 'ws2xQAOZAHM'],
  nda: ['ZxoDbAF2OCA', 'iNP_R9CZNRM', 'LE7DcyIP6UE'],
  cds: ['cCc__lZZO40', '9ZPDsFbe59w', 'ADsPNWuhj6U'],
  gate: ['6bMJAOMTLm0', '9e4jaDIQ53Y', 'em1RGTjsh-c'],
  swe: ['F2FmTdLtb_4', 'soTfFFIQQ8U', 'Vnm-ycSfJx4'],
  data_analyst: ['K_1aVbAH98Y', 'G77a3yeagHU', 'hlGoQC332VM', 'mN7yjgFOqI8'],
  ai_ml: ['SIEaLBXr0rk', '7eh4d6sabA0', 'i_LwzRVP7bg'],
  cyber: ['2pOAzLVtSl8', 'cDY8V_ipO4I', 'fNzpcB7ODxQ'],
  airforce: ['gh2Uc6pkYmY', 'S4KtlQX_SUg', 'rSwFwlb2q54', '8olh3F-lb5g'],
  neet: ['DoUXVFfjJOs', '5ynORYQ0daQ', 'gg2EqtiMn44'],
  ca: ['YT2IYG77RT8', 'Qxb1JMmu62o', 'rP2w6_zHRYw'],
};

interface CourseSeed {
  id: string;
  category: StreamCategoryId;
  enTitle: string;
  hiTitle: string;
  enStream: string;
  hiStream: string;
  keywords: string[];
  playlistTopic: string;
  enTeacher: string;
  hiTeacher: string;
  videoIds: string[];
  roadmap: CourseRoadmap;
  modulePairs: [string, string][];
  trickEn: string;
  trickHi: string;
  quizSeeds?: {
    qEn: string;
    qHi: string;
    optsEn: string[];
    optsHi: string[];
    ans: number;
    expEn: string;
    expHi: string;
  }[];
}

function buildTopicSpecificNotes(
  seed: CourseSeed,
  enTopic: string,
  hiTopic: string,
  num: number
) {
  const lower = `${seed.id} ${enTopic}`.toLowerCase();

  // 1. Quantitative / Maths topics (Number System, Percentage, Ratio, Speed, Algebra/Trig)
  if (/number system|hcf|lcm|real numbers|simplification/.test(lower)) {
    return {
      introEn: `**${enTopic}** is the bedrock of Arithmetic in **${seed.enTitle}**. Questions on divisibility rules, unit digits, remainders, and HCF–LCM appear in almost every shift (typically 2–4 high-scoring marks).`,
      introHi: `**${hiTopic}** **${seed.hiTitle}** के अंकगणित की नींव है। विभाज्यता नियम, इकाई अंक, शेषफल प्रमेय और HCF–LCM से लगभग हर शिफ्ट में 2–4 पक्के प्रश्न पूछे जाते हैं।`,
      keyPointsEn: [
        `**Classification & Divisibility:** Natural, Whole, Integers, Rational & Prime numbers; quick checks for \`3\` (digit sum), \`4\` (last 2 digits), \`8\` (last 3 digits), \`9\` (digit sum), and \`11\` (alternating sum difference = 0 or 11k).`,
        `**Unit Digit Cyclicity:** Powers of \`2, 3, 7, 8\` repeat every **4 steps**; \`4, 9\` repeat every **2 steps**; \`0, 1, 5, 6\` always keep the same unit digit.`,
        `**HCF & LCM Relation:** For any two integers \`a\` and \`b\`, \`HCF(a, b) × LCM(a, b) = a × b\`. HCF always divides LCM completely.`,
        `**Remainder Theorem:** Split \`(a × b) mod n\` into \`((a mod n) × (b mod n)) mod n\`, and use negative remainders (e.g. \`19 ≡ -1 (mod 20)\`) to simplify large powers.`,
      ],
      keyPointsHi: [
        `**संख्या वर्गीकरण व विभाज्यता:** प्राकृतिक, पूर्ण, पूर्णांक, परिमेय और अभाज्य संख्याएं; \`3\` व \`9\` (अंकों का योग), \`4\` (अंतिम 2 अंक), \`8\` (अंतिम 3 अंक), और \`11\` (सम-विषम स्थान के अंकों का अंतर \`0\` या \`11k\`)।`,
        `**इकाई अंक चक्रीयता:** \`2, 3, 7, 8\` की घातें हर **4** चरण में दोहराती हैं; \`4, 9\` हर **2** में; और \`0, 1, 5, 6\` का इकाई अंक कभी नहीं बदलता।`,
        `**HCF व LCM संबंध:** किन्हीं दो संख्याओं के लिए \`HCF × LCM = पहली संख्या × दूसरी संख्या\`, तथा HCF हमेशा LCM को पूर्णतः विभाजित करता है।`,
        `**शेषफल प्रमेय:** बड़े गुणनफल में \`-1\` या \`+1\` शेषफल बनाकर घातों को तुरंत सरल करें।`,
      ],
      formulasEn: `\`\`\`text
• HCF(a, b) × LCM(a, b) = a × b
• HCF of Fractions = HCF(Numerators) / LCM(Denominators)
• LCM of Fractions = LCM(Numerators) / HCF(Denominators)
• Sum of first n natural nos = n(n + 1) / 2
• Number of factors of N = pᵃ · qᵇ  ⇒  (a + 1)(b + 1)
\`\`\``,
      formulasHi: `\`\`\`text
• HCF(a, b) × LCM(a, b) = a × b
• भिन्नों का HCF = अंशों का HCF / हरों का LCM
• भिन्नों का LCM = अंशों का LCM / हरों का HCF
• प्रथम n प्राकृतिक संख्याओं का योग = n(n + 1) / 2
• N = pᵃ · qᵇ के कुल गुणनखंड = (a + 1)(b + 1)
\`\`\``,
      exampleEn: `**Solved Example:** Find the unit digit of \`7²⁰²⁵\` and the LCM of \`(2/3, 4/9)\`.\n1. Divide exponent \`2025\` by \`4\` ⇒ Remainder = \`1\` ⇒ Unit digit = \`7¹ = 7\`.\n2. \`LCM(2/3, 4/9) = LCM(2, 4) / HCF(3, 9) = 4 / 3\`.`,
      exampleHi: `**हल उदाहरण:** \`7²⁰²⁵\` का इकाई अंक और \`(2/3, 4/9)\` का LCM ज्ञात करें।\n1. घात \`2025\` को \`4\` से भाग दें ⇒ शेषफल = \`1\` ⇒ इकाई अंक = \`7¹ = 7\`।\n2. \`LCM(2/3, 4/9) = LCM(2, 4) / HCF(3, 9) = 4 / 3\`।`,
      tricksEn: [
        `**Option Divisibility Filter:** Before full calculation, check whether the asked value must be divisible by \`9\`, \`11\`, or \`8\`—eliminate 2–3 wrong options in 5 seconds.`,
        `**Remainder Shortcut:** When exponent \`n\` is divisible by \`4\`, replace \`n\` by \`4\` (never \`0\`) while finding unit digits.`,
        seed.trickEn,
      ],
      tricksHi: [
        `**विकल्प विभाज्यता ट्रिक:** पूरा हल करने से पहले देखें कि उत्तर \`9\`, \`11\` या \`8\` से कटता है या नहीं—5 सेकंड में गलत विकल्प हट जाते हैं।`,
        `**घात 4 नियम:** जब घात \`4\` से पूरी तरह कट जाए, तो इकाई अंक निकालते समय घात को \`0\` नहीं बल्कि \`4\` मानें।`,
        seed.trickHi,
      ],
      practiceEn: [
        `**Q1.** If HCF of two numbers is \`12\` and their LCM is \`360\`, and one number is \`60\`, find the other. **Ans:** \`(12 × 360) / 60 = 72\`.`,
        `**Q2.** Find the smallest 4-digit number divisible by \`12, 15, 18\`. **Ans:** \`LCM = 180\` ⇒ \`180 × 6 = 1080\`.`,
        `**Q3 (PYQ):** What is the remainder when \`17²⁰⁰\` is divided by \`18\`? **Ans:** \`(-1)²⁰⁰ = +1\`.`,
      ],
      practiceHi: [
        `**प्रश्न 1.** दो संख्याओं का HCF \`12\` व LCM \`360\` है। यदि एक संख्या \`60\` है, तो दूसरी संख्या क्या होगी? **उत्तर:** \`(12 × 360) / 60 = 72\`।`,
        `**प्रश्न 2.** \`12, 15, 18\` से विभाज्य सबसे छोटी 4-अंकीय संख्या बताएं। **उत्तर:** \`LCM = 180\` ⇒ \`180 × 6 = 1080\`।`,
        `**प्रश्न 3 (PYQ):** \`17²⁰⁰\` को \`18\` से भाग देने पर शेषफल क्या बचेगा? **उत्तर:** \`(-1)²⁰⁰ = 1\`।`,
      ],
    };
  }

  if (/percentage|profit|discount|si\/ci|interest/.test(lower)) {
    return {
      introEn: `**${enTopic}** converts real-world price, tax, markup, and interest problems into fast fraction ratios in **${seed.enTitle}**. Mastering fraction equivalents saves 40% of calculation time across Quant and DI.`,
      introHi: `**${hiTopic}** **${seed.hiTitle}** में मूल्य, लाभ-हानि, छूट और ब्याज के प्रश्नों को तेज़ भिन्न अनुपात में बदल देता है। भिन्न मान याद होने से अंकगणित व DI में 40% समय बचता है।`,
      keyPointsEn: [
        `**Fraction Equivalents:** Memorize \`1/2 = 50%\`, \`1/3 = 33.33%\`, \`1/4 = 25%\`, \`1/5 = 20%\`, \`1/6 = 16.66%\`, \`1/7 = 14.28%\`, \`1/8 = 12.5%\`, \`1/9 = 11.11%\`, \`1/12 = 8.33%\`.`,
        `**Base Value Clarity:** Profit/Loss % is always calculated on **Cost Price (CP)** unless stated otherwise; Discount % is always calculated on **Marked Price (MP)**.`,
        `**Successive Change:** Two consecutive changes \`x%\` and \`y%\` combine into a single net percentage change \`x + y + (xy)/100\`.`,
        `**CP–MP Direct Ratio:** Connects Cost Price and Marked Price directly when both Discount % (\`D\`) and Profit % (\`P\`) are given.`,
      ],
      keyPointsHi: [
        `**प्रमुख भिन्न मान:** \`1/3 = 33.33%\`, \`1/6 = 16.66%\`, \`1/7 = 14.28%\`, \`1/8 = 12.5%\`, \`1/9 = 11.11%\`, \`1/12 = 8.33%\` सीधे याद रखें।`,
        `**आधार मूल्य नियम:** लाभ/हानि % हमेशा **क्रय मूल्य (CP)** पर और छूट % हमेशा **अंकित मूल्य (MP)** पर निकाली जाती है।`,
        `**क्रमिक परिवर्तन:** दो लगातार परिवर्तन \`x%\` और \`y%\` का कुल प्रभाव \`x + y + (xy)/100\` होता है।`,
        `**CP व MP का सीधा अनुपात:** जब छूट % (\`D\`) और लाभ % (\`P\`) दोनों दिए हों, तो बिना \`SP\` निकाले सीधा अनुपात लगाएं।`,
      ],
      formulasEn: `\`\`\`text
• Profit % = [(SP − CP) / CP] × 100
• Successive % Change = x + y + (x · y) / 100
• CP : MP = (100 − Discount%) : (100 + Profit%)
• Simple Interest (SI) = (P × R × T) / 100
• 2-Year (CI − SI) Difference = P × (R / 100)²
\`\`\``,
      formulasHi: `\`\`\`text
• लाभ % = [(विक्रय मूल्य − क्रय मूल्य) / क्रय मूल्य] × 100
• क्रमिक % परिवर्तन = x + y + (x · y) / 100
• CP : MP = (100 − छूट%) : (100 + लाभ%)
• साधारण ब्याज (SI) = (मूलधन × दर × समय) / 100
• 2 वर्ष (CI − SI) अंतर = मूलधन × (दर / 100)²
\`\`\``,
      exampleEn: `**Solved Example:** A trader marks an item \`25%\` above CP and allows \`12%\` discount. Find net profit %.\n1. Apply successive change: \`+25 + (-12) + (25 × -12)/100 = 13 - 3 = +10%\` profit.\n2. Ratio check: \`CP = 100 ⇒ MP = 125 ⇒ SP = 125 × 0.88 = 110\` (**10% profit**).`,
      exampleHi: `**हल उदाहरण:** एक दुकानदार लागत से \`25%\` अधिक अंकित करता है और \`12%\` छूट देता है। शुद्ध लाभ % बताएं।\n1. क्रमिक सूत्र: \`+25 - 12 - (25 × 12)/100 = 13 - 3 = 10%\` लाभ।\n2. मान जांच: \`CP = 100 ⇒ MP = 125 ⇒ SP = 125 × 0.88 = 110\` (**10% लाभ**)।`,
      tricksEn: [
        `**100-Unit Base Method:** Assume \`CP = 100\` whenever exact rupee values are not needed—all percentage steps turn into simple addition/subtraction.`,
        `**Equal % Up & Down:** Increasing by \`x%\` and decreasing by \`x%\` ALWAYS gives a net loss of \`(x² / 100)%\`.`,
        seed.trickEn,
      ],
      tricksHi: [
        `**100 मानकर हल:** जहाँ वास्तविक राशि न पूछी हो, वहाँ \`CP = 100\` मानें—सारे प्रतिशत सीधे जुड़ते-घटते हैं।`,
        `**समान % वृद्धि व कमी:** \`x%\` बढ़ाकर \`x%\` घटाने पर हमेशा \`(x² / 100)%\` की हानि होती है।`,
        seed.trickHi,
      ],
      practiceEn: [
        `**Q1.** If \`A\`'s salary is \`25%\` more than \`B\`, by what % is \`B\`'s salary less than \`A\`? **Ans:** \`(25 / 125) × 100 = 20%\`.`,
        `**Q2.** Find the single discount equivalent to \`20%\` and \`10%\`. **Ans:** \`20 + 10 - (200/100) = 28%\`.`,
        `**Q3 (PYQ):** On selling an article for \`₹720\`, a seller loses \`10%\`. At what price should he sell for \`20%\` profit? **Ans:** \`720 × (120 / 90) = ₹960\`.`,
      ],
      practiceHi: [
        `**प्रश्न 1.** यदि \`A\` की आय \`B\` से \`25%\` अधिक है, तो \`B\` की आय \`A\` से कितने % कम है? **उत्तर:** \`(25 / 125) × 100 = 20%\`।`,
        `**प्रश्न 2.** \`20%\` और \`10%\` की दो क्रमिक छूट के बराबर एकल छूट कितनी होगी? **उत्तर:** \`20 + 10 - 2 = 28%\`।`,
        `**प्रश्न 3 (PYQ):** \`₹720\` में बेचने पर \`10%\` हानि होती है। \`20%\` लाभ के लिए विक्रय मूल्य क्या हो? **उत्तर:** \`720 × (120 / 90) = ₹960\`।`,
      ],
    };
  }

  // 2. Computer Science / Coding / AI / Data / BCA / M.Tech CSE topics
  if (
    /btech-cse|btech-it|btech-aids|swe|data-analyst|ai-ml|cyber|gate|bca|mtech|cuet-pg-cs|diploma-ce-cse|iti-copa|msc-cs/.test(
      seed.id
    ) ||
    /arrays|trees|graphs|dynamic programming|sql|dbms|operating system|python|machine learning|neural|networks|oop|docker|rest api|security|distributed|compiler|html|javascript|java|c programming/.test(
      lower
    )
  ) {
    const isSql = /sql|dbms|normalization/.test(lower);
    const isOs = /operating system|deadlock|scheduling|virtual memory/.test(lower);
    const isAi = /python|numpy|pandas|regression|machine learning|neural|clustering|ai/.test(lower);

    const codeSnippet = isSql
      ? `\`\`\`sql
-- Example: Top salaried employees per department
SELECT d.dept_name, e.name, e.salary
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id
WHERE e.salary > (
  SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id
)
ORDER BY e.salary DESC;
\`\`\``
      : isOs
      ? `\`\`\`text
• Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT)
• Waiting Time (WT)     = Turnaround Time (TAT) − Burst Time (BT)
• Deadlock 4 Coffman Conditions:
  1. Mutual Exclusion   2. Hold & Wait
  3. No Preemption      4. Circular Wait
• Effective Access Time (TLB): h·(t_tlb + t_mem) + (1−h)·(t_tlb + 2·t_mem)
\`\`\``
      : isAi
      ? `\`\`\`python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
print("Accuracy:", accuracy_score(y_test, model.predict(X_test)))
\`\`\``
      : `\`\`\`python
# Binary Search / Optimal Subproblem Pattern — O(log n) Time, O(1) Space
def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
\`\`\``;

    return {
      introEn: `**${enTopic}** is a core engineering & technical interview pillar in **${seed.enTitle}**. Both university semester exams and coding rounds test how clearly you connect theory, complexity trade-offs, and practical implementation.`,
      introHi: `**${hiTopic}** **${seed.hiTitle}** का एक मुख्य तकनीकी व प्लेसमेंट विषय है। सेमेस्टर परीक्षा और कोडिंग इंटरव्यू दोनों में सिद्धांत, टाइम-कॉम्प्लेक्सिटी और व्यावहारिक कोड समझ की जांच की जाती है।`,
      keyPointsEn: [
        `**Core Architecture & Invariant:** Identify the fundamental data flow, state transitions, and constraints governing **${enTopic}** before writing code or solving numericals.`,
        `**Time vs. Space Trade-off:** Always evaluate Big-O best, average, and worst cases (\`O(1)\`, \`O(log n)\`, \`O(n)\`, \`O(n log n)\`) and auxiliary memory overhead.`,
        `**Edge Cases & Failure Modes:** Check empty inputs, null pointers, duplicate keys, concurrency race conditions, or boundary limits before finalizing.`,
        `**Real-World System Link:** Connect **${enTopic}** to production usage (indexing, caching, scheduling, API reliability, or model generalization).`,
      ],
      keyPointsHi: [
        `**मूल संरचना व नियम:** कोड लिखने या प्रश्न हल करने से पहले **${hiTopic}** के डेटा प्रवाह, स्टेट परिवर्तन और सीमा शर्तों को समझें।`,
        `**समय बनाम मेमोरी जटिलता:** हर एल्गोरिदम या क्वेरी की \`O(1)\`, \`O(log n)\`, \`O(n)\` और \`O(n log n)\` जटिलता का विश्लेषण करें।`,
        `**एज केस व त्रुटि जांच:** खाली इनपुट, डुप्लिकेट मान, कॉन्करेंसी और सीमा मानों की जांच अवश्य करें।`,
        `**वास्तविक सिस्टम उपयोग:** इंडेक्सिंग, कैशिंग, शेड्यूलिंग या मॉडल सटीकता से इसे जोड़कर याद रखें।`,
      ],
      formulasEn: codeSnippet,
      formulasHi: codeSnippet,
      exampleEn: `**Walkthrough (${enTopic}):** Trace a small 4-element or 3-row sample input step-by-step on paper first, verify loop invariants or query output at each step, and then generalize.`,
      exampleHi: `**उदाहरण अभ्यास (${hiTopic}):** पहले 4 तत्वों या 3 पंक्तियों के छोटे इनपुट पर कॉपी में ड्राई-रन करें, प्रत्येक चरण का आउटपुट जांचें और फिर नियम सामान्यीकृत करें।`,
      tricksEn: [
        `**Interview Dry-Run Rule:** Speak constraints aloud (\`n ≤ 10⁵\` ⇒ aim for \`O(n log n)\` or \`O(n)\`, never \`O(n²)\`) before coding.`,
        `**GATE / MCQ Check:** Verify boundary values (\`n = 0, 1, 2\`) directly against options to rule out off-by-one formulas.`,
        seed.trickEn,
      ],
      tricksHi: [
        `**इंटरव्यू ड्राई-रन नियम:** कोड लिखने से पहले इनपुट सीमा (\`n ≤ 10⁵\` ⇒ \`O(n log n)\` या \`O(n)\`) स्पष्ट करें।`,
        `**MCQ सीमा जांच:** \`n = 0, 1, 2\` रखकर सूत्र विकल्पों को सेकंडों में सत्यापित करें।`,
        seed.trickHi,
      ],
      practiceEn: [
        `**Q1.** What is the worst-case time complexity difference between linear scan and optimized indexing/hashing in **${enTopic}**? **Ans:** \`O(n)\` vs \`O(1)\` / \`O(log n)\`.`,
        `**Q2.** Name two edge cases you must test when implementing **${enTopic}**. **Ans:** Empty/single-element input and duplicate/boundary values.`,
        `**Q3 (PYQ):** In **${seed.enTitle}**, why do interviewers ask about trade-offs in **${enTopic}**? **Ans:** To test memory vs latency optimization under scale.`,
      ],
      practiceHi: [
        `**प्रश्न 1.** **${hiTopic}** में लीनियर स्कैन और ऑप्टिमाइज़्ड इंडेक्सिंग/हैशिंग की वर्स्ट-केस जटिलता में क्या अंतर है? **उत्तर:** \`O(n)\` बनाम \`O(1)\` या \`O(log n)\`।`,
        `**प्रश्न 2.** इसे लागू करते समय किन दो एज केस की जांच अनिवार्य है? **उत्तर:** खाली/एकल इनपुट और डुप्लिकेट/सीमा मान।`,
        `**प्रश्न 3 (PYQ):** बड़े सिस्टम में टाइम बनाम मेमोरी ट्रेड-ऑफ क्यों महत्वपूर्ण है? **उत्तर:** कम लेटेंसी और सीमित RAM के संतुलन के लिए।`,
      ],
    };
  }

  // 3. Physics / Chemistry / Engineering / Polytechnic / ITI Trade Core
  if (/pcm|ece|ee|me|ce|chem|aero|auto|physics|chemistry|diploma|iti-elec|msc-phy|msc-chem/.test(lower)) {
    return {
      introEn: `**${enTopic}** forms a high-yield conceptual and numerical module in **${seed.enTitle}**. Clear mastery of governing laws, SI units, vector directions, and sign conventions turns multi-step numericals into easy marks.`,
      introHi: `**${hiTopic}** **${seed.hiTitle}** का एक अत्यंत महत्वपूर्ण सैद्धांतिक व आंकिक अध्याय है। नियम, SI मात्रक, दिशा और चिह्न परिपाटी स्पष्ट होने पर कठिन न्यूमेरिकल भी आसानी से हल हो जाते हैं।`,
      keyPointsEn: [
        `**Physical Law & Assumptions:** State the exact governing law for **${enTopic}** along with ideal assumptions (steady state, frictionless, linear, or point-charge limit).`,
        `**Sign Convention & Vector Direction:** Always fix a coordinate axis before substituting magnitudes so negative signs never get flipped.`,
        `**Dimensional Consistency:** Every valid derived formula must match **MLT** dimensions on both LHS and RHS.`,
        `**Graph & Slope Interpretation:** Know what the **slope** (\`dy/dx\`) and **area under the curve** (\`∫y dx\`) represent physically.`,
      ],
      keyPointsHi: [
        `**मुख्य नियम व शर्तें:** **${hiTopic}** का सिद्धांत और उसकी आदर्श शर्तें (स्थिर अवस्था, घर्षणरहित, रैखिक सीमा) स्पष्ट समझें।`,
        `**चिह्न व दिशा परिपाटी:** मान रखने से पहले अक्ष की दिशा तय करें ताकि धनात्मक/ऋणात्मक चिह्न की गलती न हो।`,
        `**विमीय शुद्धता (MLT):** हर सही सूत्र के दोनों पक्षों की विमाएं समान होनी चाहिए।`,
        `**ग्राफ की ढाल व क्षेत्रफल:** वक्र की ढाल (\`dy/dx\`) और नीचे का क्षेत्रफल (\`∫y dx\`) किस भौतिक राशि को दर्शाता है, यह याद रखें।`,
      ],
      formulasEn: `\`\`\`text
• Step 1: Convert all given values to standard SI units (m, kg, s, A, K, mol)
• Step 2: Check Dimensional Formula [Mᵃ Lᵇ Tᶜ] before selecting an MCQ option
• Step 3: Apply Conservation Law (Energy / Momentum / Charge / Mass)
• Proportionality Check: Notice direct (∝ x) vs inverse-square (∝ 1/r²) scaling
\`\`\``,
      formulasHi: `\`\`\`text
• चरण 1: सभी मानों को मानक SI इकाइयों (m, kg, s, A, K, mol) में बदलें
• चरण 2: MCQ विकल्प चुनने से पहले विमीय सूत्र [Mᵃ Lᵇ Tᶜ] की जांच करें
• चरण 3: संरक्षण नियम (ऊर्जा / संवेग / आवेश / द्रव्यमान) लागू करें
• आनुपातिकता जांच: सीधा (∝ x) बनाम व्युत्क्रम-वर्ग (∝ 1/r²) संबंध देखें
\`\`\``,
      exampleEn: `**Solved Numerical Strategy (${enTopic}):** Write given data with SI units → draw a free-body or circuit diagram → apply the primary conservation equation → verify limiting case (\`x → 0\` or \`∞\`).`,
      exampleHi: `**आंकिक हल विधि (${hiTopic}):** दिए गए मान SI इकाई में लिखें → सरल आरेख बनाएं → मुख्य संरक्षण समीकरण लगाएं → सीमा मान (\`x → 0\` या \`∞\`) से उत्तर की पुष्टि करें।`,
      tricksEn: [
        `**Dimensional Elimination:** Test units of every MCQ option—usually 2 options fail dimensional analysis immediately.`,
        `**Limiting Case Check:** Plug \`θ = 0°\` or \`90°\` or \`r → ∞\` into symbolic formulas to pick the true expression without full derivation.`,
        seed.trickEn,
      ],
      tricksHi: [
        `**विमा परीक्षण ट्रिक:** विकल्पों के मात्रक जांचें—प्रायः 2 गलत विकल्प तुरंत बाहर हो जाते हैं।`,
        `**सीमा मान विधि:** \`θ = 0°\`, \`90°\` या \`r → ∞\` रखकर सही सूत्र विकल्प चुनें।`,
        seed.trickHi,
      ],
      practiceEn: [
        `**Q1.** If a governing distance \`r\` is doubled in an inverse-square law within **${enTopic}**, by what factor does intensity change? **Ans:** Becomes \`1/4\` times.`,
        `**Q2.** Why must all quantities be converted to SI units before substitution? **Ans:** To prevent \`10³\` or \`10⁻²\` scaling errors in constants.`,
        `**Q3 (PYQ):** What does dimensional analysis confirm even without knowing dimensionless constants? **Ans:** Correct power dependence of variables.`,
      ],
      practiceHi: [
        `**प्रश्न 1.** व्युत्क्रम-वर्ग नियम में दूरी \`r\` दोगुनी करने पर तीव्रता कितनी हो जाएगी? **उत्तर:** \`1/4\` गुना।`,
        `**प्रश्न 2.** सूत्र में मान रखने से पहले SI इकाई में बदलना क्यों आवश्यक है? **उत्तर:** ताकि स्थिरांकों के साथ \`10³\` या \`10⁻²\` की त्रुटि न हो।`,
        `**प्रश्न 3 (PYQ):** विमीय विश्लेषण से क्या सत्यापित होता है? **उत्तर:** राशियों की सही घात निर्भरता।`,
      ],
    };
  }

  // 4. General Studies, Biology, Commerce, Arts, Govt Theory, Defence & Career Non-Code
  return {
    introEn: `**${enTopic}** is an essential scoring chapter in **${seed.enTitle}**. Questions from this module test conceptual accuracy, factual timelines/classifications, and practical application rather than rote memorization.`,
    introHi: `**${hiTopic}** **${seed.hiTitle}** का एक उच्च-अंकदायी अध्याय है। इस भाग से अवधारणा की स्पष्टता, प्रमुख तथ्यों/वर्गीकरण और व्यावहारिक समझ पर आधारित प्रश्न पूछे जाते हैं।`,
    keyPointsEn: [
      `**Core Framework:** Understand the primary definition, scope, and exam weightage of **${enTopic}** in ${seed.enTitle}.`,
      `**Key Classifications & Rules:** Break **${enTopic}** into structured sub-types, standard exceptions, and cause-effect links for rapid recall.`,
      `**High-Frequency Comparisons:** Distinguish commonly confused terms, pairs, or articles that examiners use as distractor options.`,
      `**Applied Exam Focus:** Pair every rule in **${enTopic}** with at least one solved PYQ so you recognize question phrasing instantly.`,
    ],
    keyPointsHi: [
      `**मुख्य आधार:** ${seed.hiTitle} में **${hiTopic}** की परिभाषा, संरचना और परीक्षा में आने वाले प्रश्नों के पैटर्न को समझें।`,
      `**प्रमुख वर्गीकरण व नियम:** इस विषय को छोटे उप-भागों, अपवादों और कारण-परिणाम संबंधों में बांटकर याद करें।`,
      `**तुलनात्मक अंतर:** समान दिखने वाले शब्दों, धाराओं या नियमों के बीच का अंतर स्पष्ट रखें—परीक्षा में यही विकल्प भ्रमित करते हैं।`,
      `**PYQ जुड़ाव:** प्रत्येक नियम के साथ कम से कम एक पिछले वर्ष का प्रश्न हल करें ताकि परीक्षा की भाषा तुरंत समझ आए।`,
    ],
    formulasEn: `\`\`\`text
• 4-Step Revision Loop for ${enTopic}:
  1. Core Definition & Scope
  2. Top 3 Rules + Key Exceptions
  3. Comparison Table (Avoid Confusion Pairs)
  4. 5 Timed Previous Year Questions (PYQs)
\`\`\``,
    formulasHi: `\`\`\`text
• ${hiTopic} के लिए 4-चरणीय रिवीजन सूत्र:
  1. मुख्य परिभाषा व कार्यक्षेत्र
  2. 3 प्रमुख नियम + महत्वपूर्ण अपवाद
  3. भ्रम वाले शब्दों का तुलनात्मक चार्ट
  4. समयबद्ध 5 पिछले वर्ष के प्रश्न (PYQ)
\`\`\``,
    exampleEn: `**Worked Application (${enTopic}):** Read the question stem carefully for qualifier words (**always, only, except, not**), match with the core rule of **${enTopic}**, and verify against the remaining options.`,
    exampleHi: `**हल उदाहरण (${hiTopic}):** प्रश्न में **केवल, हमेशा, नहीं, सिवाय** जैसे मुख्य शब्दों को रेखांकित करें, **${hiTopic}** के मूल नियम से मिलान करें और सही विकल्प चुनें।`,
    tricksEn: [
      `**Extreme Word Alert:** In statement-based MCQs, statements with **"only / always / never"** are often exceptions—verify them carefully before marking.`,
      `**Pair Elimination:** Eliminate two clearly incorrect pairs first, then decide between the closest two using exact definitions.`,
      seed.trickEn,
    ],
    tricksHi: [
        `**कथन-आधारित ट्रिक:** प्रश्न में **"केवल / हमेशा / कभी नहीं"** जैसे शब्दों वाले कथनों को अपवाद की दृष्टि से विशेष जांचें।`,
      `**विकल्प उन्मूलन:** पहले 2 स्पष्ट गलत विकल्प हटाएं, फिर शेष 2 में सटीक परिभाषा लगाएं।`,
      seed.trickHi,
    ],
    practiceEn: [
      `**Q1.** Which element of **${enTopic}** is most frequently tested in **${seed.enTitle}**? **Ans:** Core rules, exceptions, and comparative distinctions.`,
      `**Q2.** What should you inspect first in an assertion-reason or statement MCQ on **${enTopic}**? **Ans:** Check whether both statements are independently true before checking causal link.`,
      `**Q3 (PYQ):** How can you improve accuracy above \`85%\` in **${enTopic}**? **Ans:** Revise highlighted exceptions and log wrong MCQs in the Mistake Notebook.`,
    ],
    practiceHi: [
      `**प्रश्न 1.** **${seed.hiTitle}** में **${hiTopic}** से सबसे अधिक क्या पूछा जाता है? **उत्तर:** मुख्य नियम, अपवाद और तुलनात्मक अंतर।`,
      `**प्रश्न 2.** कथन-कारण वाले प्रश्न में सबसे पहले क्या जांचें? **उत्तर:** पहले दोनों कथनों की स्वतंत्र सत्यता जांचें, फिर कारण संबंध देखें।`,
      `**प्रश्न 3 (PYQ):** इस अध्याय में \`85%+\` सटीकता कैसे प्राप्त करें? **उत्तर:** मुख्य अपवाद दोहराएं और गलत हुए प्रश्नों को मिस्टेक नोटबुक में दर्ज करें।`,
    ],
  };
}

function buildTenLectures(seed: CourseSeed): LectureItem[] {
  const pool =
    seed.videoIds.length > 0 ? seed.videoIds : VERIFIED_STREAM_VIDEOS.dsssb;

  return seed.modulePairs.slice(0, 10).map(([enTopic, hiTopic], idx) => {
    const num = idx + 1;
    const vid = pool[idx % pool.length];
    const rich = buildTopicSpecificNotes(seed, enTopic, hiTopic, num);

    return {
      id: `${seed.id}-lec-${num}`,
      number: num,
      title: {
        en: `Lecture ${num}: ${enTopic}`,
        hi: `लेक्चर ${num}: ${hiTopic}`,
      },
      duration: `${32 + (idx % 5) * 6} min`,
      videoId: vid,
      playlistTopic: `${seed.playlistTopic} ${enTopic}`,
      introduction: {
        en: rich.introEn,
        hi: rich.introHi,
      },
      keyPoints: {
        en: rich.keyPointsEn,
        hi: rich.keyPointsHi,
      },
      formulasOrCode: {
        en: rich.formulasEn,
        hi: rich.formulasHi,
      },
      simpleExample: {
        en: rich.exampleEn,
        hi: rich.exampleHi,
      },
      examTricks: {
        en: rich.tricksEn,
        hi: rich.tricksHi,
      },
      practiceQuestions: {
        en: rich.practiceEn,
        hi: rich.practiceHi,
      },
      pyq: {
        en: rich.practiceEn[2] || rich.practiceEn[0],
        hi: rich.practiceHi[2] || rich.practiceHi[0],
      },
      handwrittenPoints: {
        en: [
          `**Intro:** ${enTopic} — high-yield module #${num} for ${seed.enTitle}.`,
          ...rich.keyPointsEn.slice(0, 3),
          `**Revision Habit:** Re-solve 5 PYQs after 24 hrs for permanent memory.`,
        ],
        hi: [
          `**परिचय:** ${hiTopic} — ${seed.hiTitle} का महत्वपूर्ण मॉड्यूल #${num}।`,
          ...rich.keyPointsHi.slice(0, 3),
          `**रिवीजन नियम:** पक्की याददाश्त के लिए 24 घंटे बाद 5 PYQ पुनः हल करें।`,
        ],
      },
      formulaOrTrick: {
        en: seed.trickEn,
        hi: seed.trickHi,
      },
    };
  });
}

function buildDefaultQuiz(seed: CourseSeed): QuizQuestion[] {
  if (seed.quizSeeds && seed.quizSeeds.length > 0) {
    return seed.quizSeeds.map((q, idx) => ({
      id: `${seed.id}-q-${idx + 1}`,
      question: { en: q.qEn, hi: q.qHi },
      options: { en: q.optsEn, hi: q.optsHi },
      correctIndex: q.ans,
      explanation: { en: q.expEn, hi: q.expHi },
    }));
  }
  const m1 = seed.modulePairs[0];
  const m2 = seed.modulePairs[1];
  const m5 = seed.modulePairs[4];
  const m9 = seed.modulePairs[8];
  return [
    {
      id: `${seed.id}-q-1`,
      question: {
        en: `In ${seed.enTitle}, which foundational topic is taught in Lecture 1?`,
        hi: `${seed.hiTitle} में लेक्चर 1 में कौन-सा आधारभूत विषय पढ़ाया जाता है?`,
      },
      options: {
        en: [m1[0], 'Unrelated Appendix', 'Final Mock Only', 'Optional Lab Safety'],
        hi: [m1[1], 'असंबद्ध परिशिष्ट', 'केवल अंतिम मॉक पेपर', 'वैकल्पिक सुरक्षा नियम'],
      },
      correctIndex: 0,
      explanation: {
        en: `Lecture 1 begins with "${m1[0]}" to build the foundation for all 10 lectures.`,
        hi: `लेक्चर 1 की शुरुआत "${m1[1]}" से होती है ताकि सभी 10 लेक्चर की मजबूत नींव बने।`,
      },
    },
    {
      id: `${seed.id}-q-2`,
      question: {
        en: `Which topic immediately follows Lecture 1 in Lecture 2 of ${seed.enTitle}?`,
        hi: `${seed.hiTitle} के लेक्चर 2 में लेक्चर 1 के बाद कौन-सा विषय पढ़ाया जाता है?`,
      },
      options: {
        en: [m9[0], m2[0], 'Exam Day Guidelines', 'None of these'],
        hi: [m9[1], m2[1], 'परीक्षा केंद्र निर्देश', 'इनमें से कोई नहीं'],
      },
      correctIndex: 1,
      explanation: {
        en: `Lecture 2 covers "${m2[0]}" right after Lecture 1.`,
        hi: `लेक्चर 2 में "${m2[1]}" का अध्ययन किया जाता है।`,
      },
    },
    {
      id: `${seed.id}-q-3`,
      question: {
        en: `Which memory rule / formula applies directly to ${seed.enTitle}?`,
        hi: `${seed.hiTitle} पर कौन-सा मुख्य सूत्र या शॉर्ट ट्रिक सीधे लागू होती है?`,
      },
      options: {
        en: [
          seed.trickEn,
          'Guessing without reading options',
          'Skipping unit checks',
          'Studying only once without revision',
        ],
        hi: [
          seed.trickHi,
          'बिना विकल्प पढ़े अनुमान लगाना',
          'इकाई जांच छोड़ देना',
          'बिना रिवीजन केवल एक बार पढ़ना',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: `Key Rule: ${seed.trickEn}`,
        hi: `मुख्य नियम: ${seed.trickHi}`,
      },
    },
    {
      id: `${seed.id}-q-4`,
      question: {
        en: `Mid-course module Lecture 5 in ${seed.enTitle} focuses on which core area?`,
        hi: `${seed.hiTitle} के मध्य मॉड्यूल (लेक्चर 5) का मुख्य विषय क्या है?`,
      },
      options: {
        en: ['Blank Module', m5[0], 'Introduction Only', 'Course Feedback'],
        hi: ['रिक्त मॉड्यूल', m5[1], 'केवल परिचय', 'कोर्स फीडबैक'],
      },
      correctIndex: 1,
      explanation: {
        en: `Lecture 5 covers "${m5[0]}", bridging core theory to advanced PYQs.`,
        hi: `लेक्चर 5 में "${m5[1]}" पढ़ाया जाता है।`,
      },
    },
    {
      id: `${seed.id}-q-5`,
      question: {
        en: `What target accuracy with Mistake Notebook revision ensures qualifying performance in ${seed.enTitle}?`,
        hi: `${seed.hiTitle} में उत्तीर्ण होने के लिए मिस्टेक नोटबुक के साथ कितनी सटीकता रखनी चाहिए?`,
      },
      options: {
        en: ['25%', '40%', '75%–85%+ with PYQ review', '15%'],
        hi: ['25%', '40%', 'PYQ अभ्यास सहित 75%–85%+', '15%'],
      },
      correctIndex: 2,
      explanation: {
        en: `Consistent 75%–85%+ accuracy paired with reviewing wrong answers in the Mistake Notebook maximizes exam selection.`,
        hi: `मिस्टेक नोटबुक में गलत प्रश्नों को सुधारते हुए 75%–85%+ सटीकता बनाए रखना सफलता सुनिश्चित करता है।`,
      },
    },
  ];
}

function schoolRoadmap(stream: string, url = 'https://ncert.nic.in'): CourseRoadmap {
  return {
    ladder: {
      en: [
        '1. Master NCERT textbooks & school term exams',
        `2. Clear Class 10 / Class 12 Board Exams (${stream})`,
        '3. Target CUET / JEE / NEET / CA / NDA entrance exams',
      ],
      hi: [
        '1. NCERT पाठ्यपुस्तकें व स्कूल परीक्षाएं मजबूत करें',
        `2. कक्षा 10 / 12 बोर्ड परीक्षा अच्छे अंकों से पास करें (${stream})`,
        '3. आगे CUET / JEE / NEET / CA / NDA प्रवेश परीक्षा दें',
      ],
    },
    eligibility: {
      en: 'Age 6–19 yrs · Enrolled in Class 1–12 (CBSE / UP Board / State Board / ICSE).',
      hi: 'आयु 6–19 वर्ष · कक्षा 1–12 (CBSE / UP बोर्ड / राज्य बोर्ड) में अध्ययनरत छात्र।',
    },
    syllabusSummary: {
      en: `Full NCERT syllabus for ${stream} with solved examples, chapter PYQs & sample papers.`,
      hi: `${stream} का संपूर्ण NCERT पाठ्यक्रम, हल उदाहरण, PYQ व मॉडल पेपर।`,
    },
    officialUrl: url,
    officialLabel: 'ncert.nic.in',
  };
}

function btechRoadmap(branch: string): CourseRoadmap {
  return {
    ladder: {
      en: [
        `1. Complete Class 12 PCM → JEE Main / State Counselling → BTech ${branch}`,
        '2. Build CGPA (7.5+) + Internships + Core Projects (Sem 1–8)',
        '3. Crack Campus Placements, GATE, PSU, or IES exams',
      ],
      hi: [
        `1. कक्षा 12 PCM → JEE Main / राज्य काउंसलिंग → BTech ${branch}`,
        '2. सेमेस्टर 1–8 में 7.5+ CGPA, इंटर्नशिप व प्रोजेक्ट पूरे करें',
        '3. कैंपस प्लेसमेंट, GATE, PSU या IES परीक्षा निकालें',
      ],
    },
    eligibility: {
      en: 'Age 17+ yrs · Class 12 passed with Physics, Chemistry & Maths (min 45%–75% as per college/NIT/IIT).',
      hi: 'आयु 17+ वर्ष · कक्षा 12 PCM के साथ उत्तीर्ण (कॉलेज/NIT/IIT के अनुसार 45%–75% अंक)।',
    },
    syllabusSummary: {
      en: `AICTE-aligned 8-semester core curriculum for BTech ${branch} + GATE & placement prep.`,
      hi: `AICTE मानक BTech ${branch} के 8 सेमेस्टर कोर विषय + GATE व प्लेसमेंट तैयारी।`,
    },
    officialUrl: 'https://www.aicte-india.org',
    officialLabel: 'aicte-india.org',
  };
}

const COURSE_SEEDS: CourseSeed[] = [
  // ================= CLASS 1-12 =================
  {
    id: 'class-1-8',
    category: 'school',
    enTitle: 'Class 1–8 NCERT Foundation',
    hiTitle: 'कक्षा 1–8 NCERT आधारभूत पाठ्यक्रम',
    enStream: 'School Foundation · Maths, Science, English, Hindi',
    hiStream: 'स्कूल आधार · गणित, विज्ञान, अंग्रेजी, हिंदी',
    keywords: ['class 1', 'class 2', 'class 3', 'class 4', 'class 5', 'class 6', 'class 7', 'class 8', 'ncert', 'school'],
    playlistTopic: 'NCERT Class 6 7 8 Maths Science',
    enTeacher: 'NCERT Foundation Series',
    hiTeacher: 'NCERT हिंदी माध्यम सीरीज',
    videoIds: VERIFIED_STREAM_VIDEOS.class1_8,
    roadmap: schoolRoadmap('Class 1–8'),
    modulePairs: [
      ['Number System, Factors & Fractions', 'संख्या पद्धति, गुणनखंड एवं भिन्न'],
      ['Decimals, Percentages & Ratio', 'दशमलव, प्रतिशत एवं अनुपात'],
      ['Basic Algebra & Linear Equations', 'प्रारंभिक बीजगणित एवं रैखिक समीकरण'],
      ['Lines, Angles, Triangles & Perimeter', 'रेखाएं, कोण, त्रिभुज एवं परिमाप'],
      ['Nutrition in Plants & Animals', 'पादपों एवं जंतुओं में पोषण'],
      ['Heat, Light, Shadows & Reflection', 'ऊष्मा, प्रकाश, छाया एवं परावर्तन'],
      ['Electric Circuits, Magnets & Motion', 'विद्युत परिपथ, चुंबक एवं गति'],
      ['Our Constitution, History & Maps', 'हमारा संविधान, इतिहास एवं मानचित्र'],
      ['Hindi & English Grammar Essentials', 'हिंदी एवं अंग्रेजी व्याकरण के मूल नियम'],
      ['Complete NCERT Revision & Olympiad Quiz', 'संपूर्ण NCERT रिवीजन एवं ओलंपियाड प्रश्न'],
    ],
    trickEn: 'BODMAS Order: Brackets → Orders → Division → Multiplication → Addition → Subtraction.',
    trickHi: 'BODMAS नियम: कोष्ठक → का → भाग → गुणा → जोड़ → घटाव क्रम से हल करें।',
  },
  {
    id: 'class-9-10',
    category: 'school',
    enTitle: 'Class 9–10 Board Mastery',
    hiTitle: 'कक्षा 9–10 बोर्ड परीक्षा तैयारी',
    enStream: 'Class 10 Boards · Maths, Science, SST',
    hiStream: 'कक्षा 10 बोर्ड · गणित, विज्ञान, सामाजिक विज्ञान',
    keywords: ['class 9', 'class 10', 'board', 'cbse', 'up board', 'matric'],
    playlistTopic: 'Class 10 Maths Science NCERT One Shot',
    enTeacher: 'Board Toppers Batch',
    hiTeacher: 'बोर्ड टॉपर्स हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.class9_10,
    roadmap: schoolRoadmap('Class 9–10 Boards', 'https://www.cbse.gov.in'),
    modulePairs: [
      ['Real Numbers, Polynomials & Quadratics', 'वास्तविक संख्याएं, बहुपद एवं द्विघात समीकरण'],
      ['Triangles, Coordinate Geometry & Circles', 'त्रिभुज, निर्देशांक ज्यामिति एवं वृत्त'],
      ['Trigonometry & Heights and Distances', 'त्रिकोणमिति एवं ऊँचाई-दूरी'],
      ['Surface Areas, Volumes & Statistics', 'पृष्ठीय क्षेत्रफल, आयतन एवं सांख्यिकी'],
      ['Chemical Reactions, Acids, Bases & Salts', 'रासायनिक अभिक्रियाएं, अम्ल, क्षार एवं लवण'],
      ['Metals, Non-Metals & Carbon Compounds', 'धातु, अधातु एवं कार्बनिक यौगिक'],
      ['Life Processes, Control & Heredity', 'जैव प्रक्रम, नियंत्रण एवं आनुवंशिकता'],
      ['Light Reflection/Refraction & Human Eye', 'प्रकाश परावर्तन/अपवर्तन एवं मानव नेत्र'],
      ['Electricity, Magnetic Effects & Power', 'विद्युत धारा एवं चुंबकीय प्रभाव'],
      ['SST History, Civics & Board Sample Paper', 'सामाजिक विज्ञान एवं बोर्ड मॉडल पेपर'],
    ],
    trickEn: 'Trigonometry Ratios: SOH-CAH-TOA (Sin=Opp/Hyp, Cos=Adj/Hyp, Tan=Opp/Adj).',
    trickHi: 'त्रिकोणमिति सूत्र: लाल / कक्का (LAL / KKA) — लंब, आधार और कर्ण अनुपात।',
  },
  {
    id: 'class-12-pcm',
    category: 'school',
    enTitle: 'Class 11–12 PCM (Physics, Chemistry, Maths)',
    hiTitle: 'कक्षा 11–12 PCM (भौतिक, रसायन, गणित)',
    enStream: 'Senior Secondary Science · JEE & Boards',
    hiStream: 'उच्च माध्यमिक विज्ञान · बोर्ड व JEE',
    keywords: ['class 11', 'class 12', 'pcm', 'physics', 'chemistry', 'maths', 'jee'],
    playlistTopic: 'Class 12 Physics Chemistry Maths NCERT',
    enTeacher: 'PCM Concept Masters',
    hiTeacher: 'PCM हिंदी माध्यम आचार्य',
    videoIds: VERIFIED_STREAM_VIDEOS.class12_pcm,
    roadmap: schoolRoadmap('PCM · Boards & JEE', 'https://jeemain.nta.nic.in'),
    modulePairs: [
      ['Electrostatics, Electric Field & Gauss Law', 'स्थिरवैद्युतिकी, विद्युत क्षेत्र एवं गॉस नियम'],
      ['Capacitors, Current Electricity & Kirchhoff', 'संधारित्र, विद्युत धारा एवं किरचॉफ नियम'],
      ['Magnetism, EMI & Alternating Current', 'चुंबकत्व, विद्युतचुंबकीय प्रेरण एवं प्रत्यावर्ती धारा'],
      ['Ray Optics, Wave Optics & Modern Physics', 'किरण प्रकाशिकी, तरंग प्रकाशिकी एवं आधुनिक भौतिकी'],
      ['Matrices, Determinants & Inverse Trig', 'आव्यूह, सारणिक एवं प्रतिलोम त्रिकोणमिति'],
      ['Limits, Continuity & Differentiation', 'सीमा, सांतत्य एवं अवकलन'],
      ['Indefinite & Definite Integration', 'अनिश्चित एवं निश्चित समाकलन'],
      ['Differential Equations, Vectors & 3D', 'अवकल समीकरण, सदिश एवं त्रिविमीय ज्यामिति'],
      ['Solutions, Electrochemistry & Kinetics', 'विलयन, वैद्युत रसायन एवं रासायनिक बलगतिकी'],
      ['Organic Chemistry Named Reactions & PYQs', 'कार्बनिक रसायन की प्रमुख अभिक्रियाएं एवं PYQ'],
    ],
    trickEn: 'LOAN for Galvanic Cells: Left = Oxidation = Anode = Negative; King’s Property: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx.',
    trickHi: 'LOAN ट्रिक: बायाँ = ऑक्सीकरण = एनोड = ऋणात्मक; समाकलन प्रगुण: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx।',
  },
  {
    id: 'class-12-pcb',
    category: 'school',
    enTitle: 'Class 11–12 PCB (Biology, Physics, Chemistry)',
    hiTitle: 'कक्षा 11–12 PCB (जीव, भौतिक, रसायन विज्ञान)',
    enStream: 'Senior Secondary Medical · Boards & NEET',
    hiStream: 'उच्च माध्यमिक मेडिकल · बोर्ड व NEET',
    keywords: ['pcb', 'biology', 'botany', 'zoology', 'class 12 bio'],
    playlistTopic: 'Class 12 Biology Physics Chemistry NCERT',
    enTeacher: 'NCERT Bio-Med Academy',
    hiTeacher: 'NCERT जीवविज्ञान हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.class12_pcb,
    roadmap: schoolRoadmap('PCB · Boards & NEET', 'https://neet.nta.nic.in'),
    modulePairs: [
      ['Biological Classification & Cell Cycle', 'जीव जगत का वर्गीकरण एवं कोशिका चक्र'],
      ['Biomolecules, Enzymes & Cell Division', 'जैव-अणु, एंजाइम एवं कोशिका विभाजन'],
      ['Plant Physiology: Photosynthesis & Respiration', 'पादप कार्यिकी: प्रकाश संश्लेषण एवं श्वसन'],
      ['Human Physiology: Digestion & Circulation', 'मानव कार्यिकी: पाचन एवं परिसंचरण'],
      ['Reproduction in Organisms & Flowering Plants', 'जीवों एवं पुष्पी पादपों में जनन'],
      ['Human Reproduction & Embryo Development', 'मानव जनन एवं भ्रूण विकास'],
      ['Principles of Inheritance & Genetics', 'वंशागति के सिद्धांत एवं आनुवंशिकी'],
      ['Molecular Basis: DNA, RNA & Lac Operon', 'वंशागति का आण्विक आधार एवं लैक ओपेरॉन'],
      ['Biotechnology Principles & Applications', 'जैव प्रौद्योगिकी सिद्धांत एवं अनुप्रयोग'],
      ['Ecology, Biodiversity & NCERT Mock Drill', 'पारिस्थितिकी, जैव विविधता एवं NCERT मॉक अभ्यास'],
    ],
    trickEn: 'Central Dogma: DNA → (Transcription) → mRNA → (Translation) → Protein.',
    trickHi: 'केंद्रीय सिद्धांत: DNA → (अनुलेखन) → mRNA → (अनुवादन) → प्रोटीन।',
  },
  {
    id: 'class-12-commerce',
    category: 'school',
    enTitle: 'Class 11–12 Commerce (Accounts, BST, Eco)',
    hiTitle: 'कक्षा 11–12 कॉमर्स (लेखाशास्त्र, व्यवसाय, अर्थशास्त्र)',
    enStream: 'Commerce · Accountancy, Business Studies, Economics',
    hiStream: 'कॉमर्स · अकाउंटेंसी, बिजनेस स्टडीज, अर्थशास्त्र',
    keywords: ['commerce', 'accountancy', 'accounts', 'economics', 'business studies'],
    playlistTopic: 'Class 12 Accountancy Economics Business Studies',
    enTeacher: 'Commerce Gurukul',
    hiTeacher: 'कॉमर्स गुरुकुल हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.commerce,
    roadmap: schoolRoadmap('Commerce · CUET & CA', 'https://cuet.nta.nic.in'),
    modulePairs: [
      ['Accounting Principles & Journal Entries', 'लेखांकन सिद्धांत एवं रोजनामचा प्रविष्टियाँ'],
      ['Partnership Fundamentals & Goodwill', 'साझेदारी के मूल सिद्धांत एवं ख्याति'],
      ['Admission, Retirement & Dissolution', 'साझेदार का प्रवेश, अवकाश एवं विघटन'],
      ['Issue of Shares & Debentures (Company Accounts)', 'अंशों एवं ऋणपत्रों का निर्गमन'],
      ['Financial Statements & Ratio Analysis', 'वित्तीय विवरण एवं अनुपात विश्लेषण'],
      ['Cash Flow Statement (AS-3 Revised)', 'रोकड़ प्रवाह विवरण (AS-3)'],
      ['Microeconomics: Demand, Supply & Elasticity', 'व्यष्टि अर्थशास्त्र: मांग, पूर्ति एवं लोच'],
      ['Macroeconomics: National Income & GDP', 'समष्टि अर्थशास्त्र: राष्ट्रीय आय एवं GDP'],
      ['Money, Banking & Government Budget', 'मुद्रा, बैंकिंग एवं सरकारी बजट'],
      ['Business Management, Marketing & Case Studies', 'व्यवसाय प्रबंधन, विपणन एवं केस स्टडी'],
    ],
    trickEn: 'Golden Rules: Real (Debit what comes in), Personal (Debit receiver), Nominal (Debit expenses/losses).',
    trickHi: 'लेखांकन नियम: वास्तविक (आने वाली संपत्ति डेबिट), व्यक्तिगत (प्राप्तकर्ता डेबिट), नाममात्र (व्यय/हानि डेबिट)।',
  },
  {
    id: 'class-12-arts',
    category: 'school',
    enTitle: 'Class 11–12 Arts (History, Polity, Geography)',
    hiTitle: 'कक्षा 11–12 कला (इतिहास, राजनीति विज्ञान, भूगोल)',
    enStream: 'Humanities · CUET & UPSC Foundation',
    hiStream: 'मानविकी · CUET एवं UPSC आधार',
    keywords: ['arts', 'humanities', 'history', 'polity', 'geography', 'civics'],
    playlistTopic: 'Class 12 History Political Science Geography NCERT',
    enTeacher: 'Humanities Scholars',
    hiTeacher: 'मानविकी हिंदी क्लासेस',
    videoIds: VERIFIED_STREAM_VIDEOS.arts,
    roadmap: schoolRoadmap('Humanities · CUET & UPSC', 'https://cuet.nta.nic.in'),
    modulePairs: [
      ['Harappan Civilization to Mauryan Empire', 'हड़प्पा सभ्यता से मौर्य साम्राज्य'],
      ['Bhakti-Sufi Traditions & Vijayanagara', 'भक्ति-सूफी परंपराएं एवं विजयनगर'],
      ['1857 Revolt & Nationalist Movement', '1857 की क्रांति एवं राष्ट्रीय आंदोलन'],
      ['Making of the Indian Constitution', 'भारतीय संविधान का निर्माण एवं प्रस्तावना'],
      ['Fundamental Rights, Parliament & Judiciary', 'मौलिक अधिकार, संसद एवं न्यायपालिका'],
      ['Challenges of Nation Building & Era of Dominance', 'राष्ट्र निर्माण की चुनौतियाँ एवं लोकतांत्रिक व्यवस्था'],
      ['Cold War Era & Contemporary World Politics', 'शीत युद्ध एवं समकालीन विश्व राजनीति'],
      ['Human Geography: Population & Settlements', 'मानव भूगोल: जनसंख्या एवं बस्तियाँ'],
      ['Indian Resources, Agriculture & Minerals', 'भारत के संसाधन, कृषि एवं खनिज'],
      ['Map Work & CUET Humanities Practice Set', 'मानचित्र अभ्यास एवं CUET टेस्ट सीरीज'],
    ],
    trickEn: 'Freedom Timeline: 1857 → 1905 Swadeshi → 1920 NCM → 1930 Dandi → 1942 Quit India.',
    trickHi: 'स्वतंत्रता क्रम: 1857 → 1905 स्वदेशी → 1920 असहयोग → 1930 दांडी → 1942 भारत छोड़ो।',
  },

  // ================= BTECH (11 BRANCHES) =================
  {
    id: 'btech-cse',
    category: 'btech',
    enTitle: 'BTech CSE (DSA, OS, DBMS, CN)',
    hiTitle: 'बी.टेक CSE (DSA, OS, DBMS, कंप्यूटर नेटवर्क)',
    enStream: 'BTech Computer Science & Engineering',
    hiStream: 'बी.टेक कंप्यूटर साइंस इंजीनियरिंग',
    keywords: ['btech cse', 'cse', 'computer science', 'dsa', 'dbms', 'os'],
    playlistTopic: 'BTech CSE Data Structures DBMS Operating System',
    enTeacher: 'CS Placement & GATE Series',
    hiTeacher: 'CSE हिंदी प्लेसमेंट सीरीज',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_cse,
    roadmap: btechRoadmap('CSE'),
    modulePairs: [
      ['Time Complexity, Arrays & Recursion', 'समय जटिलता, ऐरे एवं रिकर्शन'],
      ['Linked Lists, Stacks & Queues', 'लिंक्ड लिस्ट, स्टैक एवं क्यू'],
      ['Binary Trees, BST & Heaps', 'बाइनरी ट्री, BST एवं हीप'],
      ['Graphs: BFS, DFS, Dijkstra & MST', 'ग्राफ: BFS, DFS, डिजक्स्ट्रा एवं MST'],
      ['Dynamic Programming & Greedy Algorithms', 'डायनामिक प्रोग्रामिंग एवं ग्रीडी एल्गोरिदम'],
      ['OS: Processes, Threads & CPU Scheduling', 'ऑपरेटिंग सिस्टम: प्रोसेस एवं CPU शेड्यूलिंग'],
      ['OS: Deadlocks, Paging & Virtual Memory', 'डेडलॉक, पेजिंग एवं वर्चुअल मेमोरी'],
      ['DBMS: ER Model, Normalization & B+ Trees', 'DBMS: ER मॉडल, नॉर्मलाइजेशन एवं B+ ट्री'],
      ['SQL Queries, Joins & ACID Transactions', 'SQL क्वेरी, जॉइन एवं ACID ट्रांजेक्शन'],
      ['Computer Networks: TCP/IP, DNS & HTTP', 'कंप्यूटर नेटवर्क: TCP/IP, DNS एवं HTTP'],
    ],
    trickEn: 'ACID Properties: Atomicity, Consistency, Isolation, Durability.',
    trickHi: 'ACID गुणधर्म: परमाणुता (Atomicity), संगतता, पृथक्करण, स्थायित्व।',
  },
  {
    id: 'btech-it',
    category: 'btech',
    enTitle: 'BTech IT (Software, Web, Cloud, Security)',
    hiTitle: 'बी.टेक IT (सॉफ्टवेयर, वेब, क्लाउड, सुरक्षा)',
    enStream: 'BTech Information Technology',
    hiStream: 'बी.टेक सूचना प्रौद्योगिकी',
    keywords: ['btech it', 'information technology', 'web engineering', 'cloud'],
    playlistTopic: 'BTech IT Software Engineering Web Cloud',
    enTeacher: 'TechStack University',
    hiTeacher: 'IT हिंदी लेक्चर सीरीज',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_it,
    roadmap: btechRoadmap('IT'),
    modulePairs: [
      ['Object-Oriented Programming (Java/C++)', 'ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग (OOP)'],
      ['SDLC Models: Waterfall, Spiral & Agile', 'SDLC मॉडल: वाटरफॉल, स्पाइरल एवं एजाइल'],
      ['Software Testing & Quality Assurance', 'सॉफ्टवेयर टेस्टिंग एवं गुणवत्ता आश्वासन'],
      ['Relational Databases & SQL Mastery', 'रिलेशनल डेटाबेस एवं SQL अभ्यास'],
      ['REST APIs, JSON & Backend Architecture', 'REST API, JSON एवं बैकएंड आर्किटेक्चर'],
      ['OSI 7-Layer Model & Routing Protocols', 'OSI 7-लेयर मॉडल एवं राउटिंग प्रोटोकॉल'],
      ['Cloud Computing: IaaS, PaaS & SaaS', 'क्लाउड कंप्यूटिंग: IaaS, PaaS एवं SaaS'],
      ['Docker Containers & CI/CD Pipelines', 'डॉकर कंटेनर एवं CI/CD पाइपलाइन'],
      ['Information Security & Cryptography', 'सूचना सुरक्षा एवं क्रिप्टोग्राफी'],
      ['System Design & Placement Mock Viva', 'सिस्टम डिज़ाइन एवं प्लेसमेंट वाइवा'],
    ],
    trickEn: 'OSI 7 Layers: Physical → Data Link → Network → Transport → Session → Presentation → Application.',
    trickHi: 'OSI की 7 परतें: फिजिकल → डेटा लिंक → नेटवर्क → ट्रांसपोर्ट → सेशन → प्रेजेंटेशन → एप्लीकेशन।',
  },
  {
    id: 'btech-aids',
    category: 'btech',
    enTitle: 'BTech AI & DS (ML, Stats, Deep Learning)',
    hiTitle: 'बी.टेक AI एवं डेटा साइंस',
    enStream: 'BTech Artificial Intelligence & Data Science',
    hiStream: 'बी.टेक आर्टिफिशियल इंटेलिजेंस एवं डेटा साइंस',
    keywords: ['btech ai', 'ai ds', 'artificial intelligence', 'data science'],
    playlistTopic: 'BTech AI Data Science Machine Learning',
    enTeacher: 'Applied AI Faculty',
    hiTeacher: 'AI एवं डेटा साइंस हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_aids,
    roadmap: btechRoadmap('AI & Data Science'),
    modulePairs: [
      ['Python, NumPy & Pandas Foundations', 'पायथन, NumPy एवं Pandas आधार'],
      ['Linear Algebra: Vectors, Matrices & Eigenvalues', 'लीनियर अलजेब्रा: सदिश, आव्यूह एवं आइगेन मान'],
      ['Probability, Bayes Theorem & Distributions', 'प्रायिकता, बेज़ प्रमेय एवं बंटन'],
      ['Exploratory Data Analysis & Visualization', 'डेटा विश्लेषण एवं विज़ुअलाइजेशन'],
      ['Linear & Logistic Regression', 'लीनियर एवं लॉजिस्टिक रिग्रेशन'],
      ['Decision Trees, Random Forests & SVM', 'डिसीजन ट्री, रैंडम फॉरेस्ट एवं SVM'],
      ['Clustering (K-Means) & PCA', 'क्लस्टरिंग (K-Means) एवं PCA'],
      ['Artificial Neural Networks & Backprop', 'न्यूरल नेटवर्क एवं बैकप्रोपैगेशन'],
      ['CNN, RNN & Natural Language Processing', 'CNN, RNN एवं प्राकृतिक भाषा प्रसंस्करण'],
      ['Generative AI, LLMs & Capstone Pipeline', 'जेनरेटिव AI, LLM एवं प्रोजेक्ट पाइपलाइन'],
    ],
    trickEn: 'Bayes Rule: P(A|B) = P(B|A)·P(A) / P(B).',
    trickHi: 'बेज़ प्रमेय: P(A|B) = P(B|A)·P(A) / P(B)।',
  },
  {
    id: 'btech-ece',
    category: 'btech',
    enTitle: 'BTech ECE (Analog, Digital, Signals, VLSI)',
    hiTitle: 'बी.टेक ECE (एनालॉग, डिजिटल, सिग्नल, VLSI)',
    enStream: 'BTech Electronics & Communication',
    hiStream: 'बी.टेक इलेक्ट्रॉनिक्स एवं संचार',
    keywords: ['ece', 'electronics', 'vlsi', 'signals', 'digital electronics'],
    playlistTopic: 'BTech ECE Digital Electronics Signals Systems',
    enTeacher: 'Core ECE Academy',
    hiTeacher: 'ECE हिंदी कोर क्लासेस',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_ece,
    roadmap: btechRoadmap('ECE'),
    modulePairs: [
      ['Network Theorems: Thevenin, Norton & KVL/KCL', 'नेटवर्क प्रमेय: थेवेनिन, नॉर्टन एवं KVL/KCL'],
      ['Semiconductor Diodes & Rectifiers', 'अर्धचालक डायोड एवं दिष्टकारी'],
      ['BJT, MOSFET & Small Signal Amplifiers', 'BJT, MOSFET एवं प्रवर्धक परिपथ'],
      ['Op-Amps, Filters & Oscillators', 'ऑप-एम्प, फिल्टर एवं दोलित्र'],
      ['Boolean Algebra, Logic Gates & K-Maps', 'बूलियन बीजगणित, लॉजिक गेट एवं K-मैप'],
      ['Combinational & Sequential Circuits (Flip-Flops)', 'फ्लिप-फ्लॉप, काउंटर एवं रजिस्टर'],
      ['Signals & Systems: Laplace & Fourier', 'सिग्नल एवं सिस्टम: लाप्लास व फूरियर रूपांतरण'],
      ['Analog & Digital Communication (AM/FM/PCM)', 'एनालॉग एवं डिजिटल संचार प्रणाली'],
      ['Electromagnetic Fields & Waveguides', 'विद्युतचुंबकीय तरंगें एवं वेवगाइड'],
      ['VLSI CMOS Design & Microprocessors (8085/8086)', 'VLSI CMOS डिज़ाइन एवं माइक्रोप्रोसेसर'],
    ],
    trickEn: 'Nyquist Sampling Theorem: fs ≥ 2·fmax prevents aliasing.',
    trickHi: 'नाइक्विस्ट दर: fs ≥ 2·fmax रखने से सिग्नल एलियसिंग नहीं होती।',
  },
  {
    id: 'btech-ee',
    category: 'btech',
    enTitle: 'BTech Electrical Engineering (EE)',
    hiTitle: 'बी.टेक इलेक्ट्रिकल इंजीनियरिंग (EE)',
    enStream: 'Machines, Power Systems, Control, Power Electronics',
    hiStream: 'इलेक्ट्रिकल मशीन, पावर सिस्टम, कंट्रोल, पावर इलेक्ट्रॉनिक्स',
    keywords: ['ee', 'electrical', 'power systems', 'transformers', 'control systems'],
    playlistTopic: 'BTech Electrical Engineering Machines Power Systems',
    enTeacher: 'PowerGrid Mentors',
    hiTeacher: 'इलेक्ट्रिकल हिंदी गुरु',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_ee,
    roadmap: btechRoadmap('Electrical'),
    modulePairs: [
      ['DC & AC Circuit Analysis + Phasors', 'DC व AC परिपथ विश्लेषण एवं फेज़र'],
      ['Three-Phase Circuits & Resonance', 'त्रि-कला परिपथ एवं अनुनाद'],
      ['Single & Three-Phase Transformers', 'एकल एवं त्रि-कला ट्रांसफॉर्मर'],
      ['DC Generators & DC Motors', 'DC जनित्र एवं DC मोटर'],
      ['Induction & Synchronous Machines', 'प्रेरण एवं तुल्यकालिक मशीनें'],
      ['Power Generation, Transmission & Cables', 'विद्युत उत्पादन, संचरण एवं केबल'],
      ['Fault Analysis, Switchgear & Protection', 'दोष विश्लेषण, स्विचगियर एवं सुरक्षा'],
      ['Control Systems: Transfer Function & Stability', 'कंट्रोल सिस्टम: ट्रांसफर फंक्शन व स्थिरता'],
      ['Power Electronics: SCR, Rectifiers & Inverters', 'पावर इलेक्ट्रॉनिक्स: SCR एवं इन्वर्टर'],
      ['Electrical Measurements & GATE PYQs', 'वैद्युत मापन एवं GATE प्रश्न अभ्यास'],
    ],
    trickEn: 'Routh-Hurwitz: Zero sign changes in first column = Stable system.',
    trickHi: 'राउथ-हर्विट्ज़ नियम: पहले कॉलम में चिह्न परिवर्तन न हो तो सिस्टम स्थिर होता है।',
  },
  {
    id: 'btech-me',
    category: 'btech',
    enTitle: 'BTech Mechanical Engineering (ME)',
    hiTitle: 'बी.टेक मैकेनिकल इंजीनियरिंग (ME)',
    enStream: 'Thermodynamics, SOM, Fluid, TOM, Manufacturing',
    hiStream: 'ऊष्मागतिकी, SOM, फ्लूइड, मशीन सिद्धांत, विनिर्माण',
    keywords: ['me', 'mechanical', 'thermodynamics', 'som', 'fluid mechanics'],
    playlistTopic: 'BTech Mechanical Engineering Thermodynamics SOM',
    enTeacher: 'MechCore Institute',
    hiTeacher: 'मैकेनिकल हिंदी क्लासेस',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_me,
    roadmap: btechRoadmap('Mechanical'),
    modulePairs: [
      ['Engineering Mechanics: Forces, Friction & Trusses', 'यांत्रिकी: बल, घर्षण एवं ट्रस'],
      ['Strength of Materials: Stress, Strain & Mohr Circle', 'पदार्थों की सामर्थ्य: प्रतिबल, विकृति एवं मोहर वृत्त'],
      ['SFD, BMD, Bending & Torsion Equations', 'SFD, BMD, बंकन एवं मरोड़ समीकरण'],
      ['Thermodynamics: Zeroth, First & Second Laws', 'ऊष्मागतिकी के शून्यवाँ, प्रथम व द्वितीय नियम'],
      ['Entropy, Availability & Power Cycles (Carnot/Rankine)', 'एन्ट्रॉपी एवं कार्नो/रैंकिन चक्र'],
      ['Fluid Mechanics: Viscosity, Manometry & Bernoulli', 'द्रव यांत्रिकी: श्यानता एवं बरनौली प्रमेय'],
      ['Heat Transfer: Conduction, Convection & Radiation', 'ऊष्मा अंतरण: चालन, संवहन एवं विकिरण'],
      ['Theory of Machines: Mechanisms, Gears & Flywheels', 'मशीन सिद्धांत: गियर एवं फ्लाईव्हील'],
      ['Machine Design: Shafts, Bearings & Fatigue', 'मशीन डिज़ाइन: शाफ्ट एवं बेयरिंग'],
      ['Manufacturing: Casting, Welding & CNC Machining', 'विनिर्माण: कास्टिंग, वेल्डिंग एवं CNC'],
    ],
    trickEn: 'Carnot Efficiency: η = 1 − T_cold / T_hot (Temperatures strictly in Kelvin).',
    trickHi: 'कार्नो दक्षता: η = 1 − T_cold / T_hot (तापमान सदैव केल्विन में रखें)।',
  },
  {
    id: 'btech-ce',
    category: 'btech',
    enTitle: 'BTech Civil Engineering (CE)',
    hiTitle: 'बी.टेक सिविल इंजीनियरिंग (CE)',
    enStream: 'Structures, Geotech, RCC, Survey, Environmental',
    hiStream: 'स्ट्रक्चर, जियोटेक, RCC, सर्वेक्षण, पर्यावरण',
    keywords: ['ce', 'civil', 'rcc', 'geotech', 'soil mechanics', 'surveying'],
    playlistTopic: 'BTech Civil Engineering Structural Soil Mechanics',
    enTeacher: 'Civil Infra Academy',
    hiTeacher: 'सिविल इंजीनियरिंग हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_ce,
    roadmap: btechRoadmap('Civil'),
    modulePairs: [
      ['Building Materials: Cement, Concrete & Bricks', 'निर्माण सामग्री: सीमेंट, कंक्रीट एवं ईंट'],
      ['Surveying: Chain, Compass, Theodolite & Leveling', 'सर्वेक्षण: जरीब, कम्पास एवं लेवलिंग'],
      ['Strength of Materials & Indeterminate Structures', 'संरचना विश्लेषण एवं बल आघूर्ण'],
      ['RCC Limit State Design (IS 456:2000)', 'RCC सीमा अवस्था डिज़ाइन (IS 456)'],
      ['Steel Structures: Connections, Tension & Columns', 'इस्पात संरचनाएं: जोड़ एवं स्तंभ'],
      ['Soil Mechanics: Index Properties & Permeability', 'मृदा यांत्रिकी: सूचकांक गुण एवं पारगम्यता'],
      ['Consolidation, Shear Strength & Foundations', 'मृदा संपीडन, अपरूपण सामर्थ्य एवं नींव'],
      ['Hydraulics, Open Channel Flow & Hydrology', 'द्रव गतिकी, खुला चैनल प्रवाह एवं जल विज्ञान'],
      ['Environmental Engineering: Water & Sewage Treatment', 'पर्यावरण इंजीनियरिंग: जल एवं सीवेज शोधन'],
      ['Highway Geometry, Traffic & Estimation/Costing', 'राजमार्ग डिज़ाइन एवं प्राक्कलन (Estimation)'],
    ],
    trickEn: 'IS 456 Partial Safety Factors: Concrete = 1.5, Steel = 1.15.',
    trickHi: 'IS 456 आंशिक सुरक्षा गुणांक: कंक्रीट = 1.5, स्टील = 1.15।',
  },
  {
    id: 'btech-chem',
    category: 'btech',
    enTitle: 'BTech Chemical Engineering',
    hiTitle: 'बी.टेक केमिकल इंजीनियरिंग',
    enStream: 'Mass Transfer, CRE, Thermodynamics, Process Control',
    hiStream: 'मास ट्रांसफर, CRE, ऊष्मागतिकी, प्रोसेस कंट्रोल',
    keywords: ['chemical', 'btech chemical', 'mass transfer', 'heat transfer'],
    playlistTopic: 'Chemical Engineering Mass Transfer CRE',
    enTeacher: 'ProcessEngg Studio',
    hiTeacher: 'केमिकल इंजीनियरिंग हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_chem,
    roadmap: btechRoadmap('Chemical'),
    modulePairs: [
      ['Process Calculations: Material & Energy Balance', 'द्रव्यमान एवं ऊर्जा संतुलन गणनाएं'],
      ['Fluid Flow Operations & Packed Beds', 'द्रव प्रवाह संक्रियाएं एवं पैक्ड बेड'],
      ['Heat Exchangers, Evaporators & Condensers', 'हीट एक्सचेंजर एवं वाष्पक'],
      ['Chemical Engineering Thermodynamics & VLE', 'रासायनिक ऊष्मागतिकी एवं VLE'],
      ['Mass Transfer: Fick’s Law & Diffusion', 'द्रव्यमान अंतरण: फिक का नियम एवं विसरण'],
      ['Distillation, Absorption & Extraction', 'आसवन, अवशोषण एवं निष्कर्षण'],
      ['Chemical Reaction Engineering: Batch, CSTR & PFR', 'अभिक्रिया इंजीनियरिंग: बैच, CSTR व PFR'],
      ['Catalysis & Non-Ideal Reactors', 'उत्प्रेरण एवं गैर-आदर्श रिएक्टर'],
      ['Process Dynamics & PID Control Loops', 'प्रोसेस डायनामिक्स एवं PID कंट्रोल'],
      ['Plant Design, Economics & Safety Engineering', 'प्लांट डिज़ाइन, अर्थशास्त्र एवं सुरक्षा'],
    ],
    trickEn: 'Reynolds Number Re = ρvD/μ (<2100 Laminar, >4000 Turbulent).',
    trickHi: 'रेनॉल्ड्स संख्या Re = ρvD/μ (<2100 स्तरीय, >4000 प्रक्षुब्ध प्रवाह)।',
  },
  {
    id: 'btech-aero',
    category: 'btech',
    enTitle: 'BTech Aerospace Engineering',
    hiTitle: 'बी.टेक एयरोस्पेस इंजीनियरिंग',
    enStream: 'Aerodynamics, Propulsion, Flight Mechanics, Structures',
    hiStream: 'एरोडायनामिक्स, प्रोपल्शन, उड़ान यांत्रिकी, संरचनाएं',
    keywords: ['aerospace', 'aeronautical', 'aerodynamics', 'propulsion'],
    playlistTopic: 'Aerospace Engineering Aerodynamics Propulsion',
    enTeacher: 'AeroDynamics Lab',
    hiTeacher: 'एयरोस्पेस हिंदी सीरीज',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_aero,
    roadmap: btechRoadmap('Aerospace'),
    modulePairs: [
      ['Standard Atmosphere & Flight Fundamentals', 'मानक वायुमंडल एवं उड़ान के मूल सिद्धांत'],
      ['Incompressible Aerodynamics & Potential Flow', 'असंपीड्य वायुगतिकी एवं विभव प्रवाह'],
      ['Airfoil Theory, Kutta-Joukowski & Finite Wings', 'एयरफॉइल सिद्धांत एवं लिफ्ट बल'],
      ['Compressible Flow, Isentropic & Shock Waves', 'संपीड्य प्रवाह एवं शॉक तरंगें'],
      ['Aircraft Performance: Climb, Range & Endurance', 'विमान प्रदर्शन: चढ़ाव, परास एवं सहनशक्ति'],
      ['Static & Dynamic Flight Stability', 'स्थैतिक एवं गतिक उड़ान स्थिरता'],
      ['Aircraft Structures & Thin-Walled Beams', 'विमान संरचनाएं एवं पतली दीवार वाले बीम'],
      ['Air-Breathing Propulsion: Turbojet & Turbofan', 'टर्बोजेट एवं टर्बोफैन इंजन चक्र'],
      ['Rocket Propulsion, Specific Impulse & Orbits', 'रॉकेट प्रणोदन, विशिष्ट आवेग एवं कक्षाएं'],
      ['Avionics, Navigation & Flight Test Review', 'एवियोनिक्स, नेविगेशन एवं रिवीजन'],
    ],
    trickEn: 'Mach Number M = V / a: Subsonic (<1), Transonic (~1), Supersonic (>1), Hypersonic (>5).',
    trickHi: 'मैक संख्या M = V / a: सबसोनिक (<1), सुपरसोनिक (>1), हाइपरसोनिक (>5)।',
  },
  {
    id: 'btech-biotech',
    category: 'btech',
    enTitle: 'BTech Biotechnology',
    hiTitle: 'बी.टेक बायोटेक्नोलॉजी',
    enStream: 'Bioprocess, Genetics, Bioreactors, Bioinformatics',
    hiStream: 'बायोप्रोसेस, जेनेटिक्स, बायोरिएक्टर, बायोइन्फॉर्मेटिक्स',
    keywords: ['biotech', 'biotechnology', 'bioprocess', 'pcr'],
    playlistTopic: 'BTech Biotechnology Bioprocess Genetics',
    enTeacher: 'BioTech Campus',
    hiTeacher: 'बायोटेक्नोलॉजी हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_bio,
    roadmap: btechRoadmap('Biotechnology'),
    modulePairs: [
      ['Cell Biology & Microbial Growth Kinetics', 'कोशिका जीवविज्ञान एवं सूक्ष्मजीव वृद्धि'],
      ['Biochemistry: Proteins, Lipids & Metabolism', 'जैव रसायन: प्रोटीन, लिपिड एवं उपापचय'],
      ['Molecular Genetics, Replication & Transcription', 'आण्विक आनुवंशिकी एवं प्रतिलिपिकरण'],
      ['Recombinant DNA Technology & PCR', 'रिकॉम्बिनेंट DNA तकनीक एवं PCR'],
      ['Enzyme Engineering & Michaelis-Menten', 'एंजाइम इंजीनियरिंग एवं माइकेलिस-मेंटेन'],
      ['Bioprocess Engineering & Stoichiometry', 'बायोप्रोसेस इंजीनियरिंग एवं रससमीकरणमिति'],
      ['Bioreactor Design, Aeration & Agitation', 'बायोरिएक्टर डिज़ाइन एवं वातन'],
      ['Downstream Processing: Filtration & Chromatography', 'डाउनस्ट्रीम प्रोसेसिंग एवं क्रोमैटोग्राफी'],
      ['Immunology, Vaccines & Monoclonal Antibodies', 'प्रतिरक्षा विज्ञान एवं टीके'],
      ['Bioinformatics, Genomics & Sequence Alignment', 'बायोइन्फॉर्मेटिक्स एवं जीनोमिक्स'],
    ],
    trickEn: 'Michaelis-Menten: V = Vmax·[S]/(Km+[S]); when [S] = Km, V = Vmax/2.',
    trickHi: 'माइकेलिस-मेंटेन: जब [S] = Km हो, तब वेग V = Vmax/2 होता है।',
  },
  {
    id: 'btech-auto',
    category: 'btech',
    enTitle: 'BTech Automobile Engineering',
    hiTitle: 'बी.टेक ऑटोमोबाइल इंजीनियरिंग',
    enStream: 'IC Engines, Vehicle Dynamics, EVs, Transmission',
    hiStream: 'IC इंजन, वाहन गतिकी, इलेक्ट्रिक वाहन, ट्रांसमिशन',
    keywords: ['automobile', 'btech automobile', 'automotive', 'ic engine', 'ev'],
    playlistTopic: 'Automobile Engineering IC Engines Vehicle Dynamics EV',
    enTeacher: 'AutoTech Engineering',
    hiTeacher: 'ऑटोमोबाइल इंजीनियरिंग हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_auto,
    roadmap: btechRoadmap('Automobile'),
    modulePairs: [
      ['Automobile Chassis, Frame & Aerodynamics', 'ऑटोमोबाइल चेसिस, फ्रेम एवं वायुगतिकी'],
      ['IC Engines: 2-Stroke, 4-Stroke, Otto & Diesel', 'IC इंजन: ऑटो एवं डीजल चक्र'],
      ['Fuel Injection, Carburetion & Turbocharging', 'ईंधन अंतःक्षेपण एवं टर्बोचार्जिंग'],
      ['Cooling, Lubrication & Emission Control (BS-VI)', 'शीतलन, स्नेहन एवं उत्सर्जन नियंत्रण (BS-VI)'],
      ['Clutches, Gearboxes & Automatic Transmissions', 'क्लच, गियरबॉक्स एवं ऑटोमैटिक ट्रांसमिशन'],
      ['Differential, Axles & Drive Line Layout', 'डिफरेंशियल, एक्सल एवं ड्राइव सिस्टम'],
      ['Steering Geometry (Ackermann) & Wheel Alignment', 'स्टीयरिंग ज्यामिति (एकरमैन) एवं व्हील एलाइनमेंट'],
      ['Suspension Systems, Springs & Shock Absorbers', 'सस्पेंशन सिस्टम एवं शॉक एब्जॉर्बर'],
      ['Hydraulic, Disc & ABS Braking Systems', 'हाइड्रोलिक, डिस्क एवं ABS ब्रेक सिस्टम'],
      ['Electric Vehicles (EV), Battery Packs & BMS', 'इलेक्ट्रिक वाहन (EV), बैटरी एवं BMS'],
    ],
    trickEn: 'Otto Cycle Efficiency: η = 1 − 1 / r^(γ−1); higher compression ratio gives higher thermal efficiency.',
    trickHi: 'ऑटो चक्र दक्षता: η = 1 − 1 / r^(γ−1); संपीडन अनुपात बढ़ने से तापीय दक्षता बढ़ती है।',
  },

  // ================= GOVT EXAMS =================
  {
    id: 'ssc',
    category: 'govt',
    enTitle: 'SSC (CGL · CHSL · MTS)',
    hiTitle: 'SSC (CGL · CHSL · MTS)',
    enStream: 'Staff Selection · Quant, Reasoning, GS, English',
    hiStream: 'कर्मचारी चयन आयोग · गणित, रीजनिंग, सामान्य ज्ञान, अंग्रेजी',
    keywords: ['ssc', 'ssc cgl', 'ssc chsl', 'ssc mts', 'staff selection'],
    playlistTopic: 'SSC CGL CHSL MTS Full Course',
    enTeacher: 'SSC Selection Batch',
    hiTeacher: 'SSC सिलेक्शन हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.ssc,
    roadmap: {
      ladder: {
        en: [
          '1. Tier-1 CBT (Quant, Reasoning, GS, English)',
          '2. Tier-2 CBT / Skill Test (Computer + Typing)',
          '3. Document Verification & Central Govt Posting',
        ],
        hi: [
          '1. टियर-1 CBT (गणित, रीजनिंग, सामान्य ज्ञान, अंग्रेजी)',
          '2. टियर-2 CBT / कंप्यूटर व टाइपिंग टेस्ट',
          '3. दस्तावेज़ सत्यापन एवं केंद्रीय सरकारी नौकरी',
        ],
      },
      eligibility: {
        en: 'Age 18–30 yrs (relaxation as per rules) · 10th (MTS), 12th (CHSL), Graduation (CGL).',
        hi: 'आयु 18–30 वर्ष · 10वीं पास (MTS), 12वीं पास (CHSL), स्नातक (CGL)।',
      },
      syllabusSummary: {
        en: 'Arithmetic & Advance Maths, Reasoning, General Awareness & English Grammar.',
        hi: 'अंकगणित व एडवांस मैथ्स, रीजनिंग, सामान्य अध्ययन एवं अंग्रेजी ग्रामर।',
      },
      officialUrl: 'https://ssc.gov.in',
      officialLabel: 'ssc.gov.in',
    },
    modulePairs: [
      ['Number System, HCF/LCM & Simplification', 'संख्या पद्धति, HCF/LCM एवं सरलीकरण'],
      ['Percentage, Profit-Loss & Discount', 'प्रतिशत, लाभ-हानि एवं बट्टा'],
      ['Ratio, Mixture, Time-Work & Pipes', 'अनुपात, मिश्रण, समय-कार्य एवं नल-टंकी'],
      ['Speed-Time-Distance, Boat & SI/CI', 'चाल-समय-दूरी, नाव एवं साधारण/चक्रवृद्धि ब्याज'],
      ['Advance Maths: Algebra, Trigonometry & Geometry', 'एडवांस मैथ्स: बीजगणित, त्रिकोणमिति एवं ज्यामिति'],
      ['Reasoning: Series, Coding, Analogy & Syllogism', 'रीजनिंग: श्रृंखला, कोडिंग, सादृश्य एवं न्याय निगमन'],
      ['Indian Polity, Articles & Amendments', 'भारतीय राजव्यवस्था, अनुच्छेद एवं संशोधन'],
      ['History, Geography & Static GK Marathon', 'इतिहास, भूगोल एवं स्टैटिक GK मैराथन'],
      ['English Grammar: Error Spotting, Voice & Narration', 'अंग्रेजी ग्रामर: त्रुटि, वाच्य एवं कथन'],
      ['Vocabulary, Idioms, Cloze Test & Tier-1 Mock', 'शब्दावली, मुहावरे, क्लोज़ टेस्ट एवं मॉक पेपर'],
    ],
    trickEn: 'Successive % Change = x + y + (x·y)/100.',
    trickHi: 'क्रमिक प्रतिशत परिवर्तन = x + y + (x·y)/100।',
  },
  {
    id: 'dsssb',
    category: 'govt',
    enTitle: 'DSSSB MTS / PRT / TGT',
    hiTitle: 'DSSSB MTS / PRT / TGT भर्ती',
    enStream: 'Delhi Subordinate Services · Paper A & Pedagogy',
    hiStream: 'दिल्ली अधीनस्थ सेवा · सामान्य पेपर एवं शिक्षण अभिरुचि',
    keywords: ['dsssb', 'dsssb mts', 'dsssb prt', 'dsssb tgt', 'delhi govt'],
    playlistTopic: 'DSSSB MTS PRT TGT Full Course',
    enTeacher: 'DSSSB Target Batch',
    hiTeacher: 'DSSSB टारगेट हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.dsssb,
    roadmap: {
      ladder: {
        en: [
          '1. One-Tier CBT Exam (Part A General + Part B Subject for PRT/TGT)',
          '2. E-Dossier Verification (Merit List)',
          '3. Delhi Govt / MCD / Secretariat Appointment',
        ],
        hi: [
          '1. वन-टियर CBT परीक्षा (पार्ट A सामान्य + पार्ट B विषय)',
          '2. ई-डोज़ियर सत्यापन एवं मेरिट सूची',
          '3. दिल्ली सरकार / MCD / सचिवालय में नियुक्ति',
        ],
      },
      eligibility: {
        en: 'Age 18–27/32 yrs · 10th (MTS), 12th + D.El.Ed + CTET (PRT), Graduation + B.Ed + CTET (TGT).',
        hi: 'आयु 18–27/32 वर्ष · 10वीं (MTS), 12वीं+D.El.Ed+CTET (PRT), स्नातक+B.Ed+CTET (TGT)।',
      },
      syllabusSummary: {
        en: 'GA, Reasoning, Arithmetic, Hindi, English (20 marks each) + Pedagogy/NIOS.',
        hi: 'सामान्य ज्ञान, रीजनिंग, गणित, हिंदी, अंग्रेजी (प्रत्येक 20 अंक) + शिक्षण शास्त्र।',
      },
      officialUrl: 'https://dsssb.delhi.gov.in',
      officialLabel: 'dsssb.delhi.gov.in',
    },
    modulePairs: [
      ['DSSSB Exam Pattern, Section Lock & Strategy', 'DSSSB परीक्षा पैटर्न, सेक्शन लॉक एवं रणनीति'],
      ['General Awareness: Indian Polity & Constitution', 'सामान्य जागरूकता: भारतीय राजव्यवस्था एवं संविधान'],
      ['Modern History, Delhi GK & Current Affairs', 'आधुनिक इतिहास, दिल्ली GK एवं करंट अफेयर्स'],
      ['Reasoning: Non-Verbal, Venn & Blood Relations', 'रीजनिंग: आकृतियाँ, वेन आरेख एवं रक्त संबंध'],
      ['Arithmetic: Percentage, Ratio & Time-Work', 'अंकगणित: प्रतिशत, अनुपात एवं समय-कार्य'],
      ['Arithmetic: Mensuration, DI & Average', 'अंकगणित: क्षेत्रमिति, डेटा व्याख्या एवं औसत'],
      ['Samanya Hindi: समास, संधि, मुहावरे व गद्यांश', 'सामान्य हिंदी: समास, संधि, मुहावरे एवं गद्यांश'],
      ['English: Cloze Test, Synonyms & Error Detection', 'अंग्रेजी: क्लोज़ टेस्ट, पर्यायवाची एवं ग्रामर'],
      ['PRT/TGT Pedagogy: Piaget, Vygotsky & Kohlberg', 'शिक्षण शास्त्र: पियाजे, वाइगोत्स्की एवं कोहलबर्ग'],
      ['NEP 2020, RTE 2009, NIOS & Full Mock Test', 'NEP 2020, RTE 2009, NIOS एवं पूर्ण मॉक टेस्ट'],
    ],
    trickEn: 'DSSSB Rule: 0.25 negative marking + section lock (cannot return once a section is submitted).',
    trickHi: 'DSSSB नियम: 0.25 नेगेटिव मार्किंग + सेक्शन लॉक (एक बार सबमिट करने पर वापस नहीं जा सकते)।',
  },
  {
    id: 'upsssc',
    category: 'govt',
    enTitle: 'UPSSSC (PET · Lekhpal · VDO)',
    hiTitle: 'UPSSSC (PET · लेखपाल · VDO)',
    enStream: 'UP Subordinate Services · UP GK, Hindi, DI',
    hiStream: 'उत्तर प्रदेश अधीनस्थ सेवा · UP GK, हिंदी, ग्राफ व तालिका',
    keywords: ['upsssc', 'pet', 'lekhpal', 'vdo', 'uttar pradesh'],
    playlistTopic: 'UPSSSC PET Lekhpal UP GK Hindi DI',
    enTeacher: 'UP Exams Marathon',
    hiTeacher: 'UPSSSC हिंदी स्पेशल',
    videoIds: VERIFIED_STREAM_VIDEOS.upsssc,
    roadmap: {
      ladder: {
        en: [
          '1. Qualify UPSSSC PET (Preliminary Eligibility Test)',
          '2. Shortlisting for Mains (Lekhpal, VDO, Junior Assistant)',
          '3. Document Verification & UP State Posting',
        ],
        hi: [
          '1. UPSSSC PET प्रारंभिक अर्हता परीक्षा पास करें',
          '2. मुख्य परीक्षा (लेखपाल, VDO, कनिष्ठ सहायक) हेतु शॉर्टलिस्टिंग',
          '3. अभिलेख सत्यापन एवं उत्तर प्रदेश सरकारी पद',
        ],
      },
      eligibility: {
        en: 'Age 18–40 yrs · 10th pass (PET) / 12th + CCC for Lekhpal, VDO & Clerical posts.',
        hi: 'आयु 18–40 वर्ष · 10वीं (PET) / 12वीं + CCC (लेखपाल, VDO व लिपिक पदों हेतु)।',
      },
      syllabusSummary: {
        en: 'Graphs & Tables (20 marks), Hindi, UP Special GK, History, Polity & Rural Development.',
        hi: 'ग्राफ एवं तालिका (20 अंक), हिंदी, UP विशेष GK, इतिहास, संविधान एवं ग्राम विकास।',
      },
      officialUrl: 'https://upsssc.gov.in',
      officialLabel: 'upsssc.gov.in',
    },
    modulePairs: [
      ['Data Interpretation: Line & Bar Graphs (10 Marks)', 'ग्राफ की व्याख्या एवं विश्लेषण (10 अंक)'],
      ['Data Interpretation: Tables & Pie Charts (10 Marks)', 'तालिका की व्याख्या एवं विश्लेषण (10 अंक)'],
      ['UP Special GK: Districts, Rivers & Heritage', 'उत्तर प्रदेश विशेष GK: 75 जिले, नदियाँ एवं संस्कृति'],
      ['UP Rural Development & Panchayati Raj (Lekhpal)', 'ग्राम समाज एवं विकास व पंचायती राज'],
      ['Samanya Hindi: अलंकार, रस, छंद व पर्यायवाची', 'सामान्य हिंदी: अलंकार, समास, विलोम व तद्भव-तत्सम'],
      ['Indian History & National Movement', 'भारतीय इतिहास एवं राष्ट्रीय आंदोलन'],
      ['Indian Geography & Constitution', 'भारतीय भूगोल एवं संविधान'],
      ['General Science & Elementary Arithmetic', 'सामान्य विज्ञान एवं प्रारंभिक अंकगणित'],
      ['Reasoning & Current Affairs Marathon', 'तर्कशक्ति एवं समसामयिकी मैराथन'],
      ['UPSSSC Full 100-Question Solved PYQ Set', 'UPSSSC संपूर्ण 100-प्रश्न हल पेपर'],
    ],
    trickEn: '20 full marks in UPSSSC PET come directly from 4 Graph & Table DI sets—master percentage & average first.',
    trickHi: 'UPSSSC PET में सीधे 20 अंक ग्राफ और तालिका से आते हैं—प्रतिशत व औसत पर मजबूत पकड़ बनाएं।',
  },
  {
    id: 'banking',
    category: 'govt',
    enTitle: 'Banking (IBPS PO · SBI Clerk · RRB)',
    hiTitle: 'बैंकिंग (IBPS PO · SBI क्लर्क · RRB)',
    enStream: 'Speed Maths, Puzzles, Banking Awareness',
    hiStream: 'स्पीड मैथ्स, पज़ल्स, बैंकिंग जागरूकता',
    keywords: ['banking', 'ibps', 'sbi', 'po', 'clerk', 'rbi'],
    playlistTopic: 'IBPS PO SBI Clerk Quant Reasoning Banking',
    enTeacher: 'Bankers Point',
    hiTeacher: 'बैंकिंग हिंदी क्लासेस',
    videoIds: VERIFIED_STREAM_VIDEOS.banking,
    roadmap: {
      ladder: {
        en: [
          '1. Prelims Exam (Speed Quant, Reasoning, English)',
          '2. Mains Exam + Descriptive Writing (PO)',
          '3. Interview (PO) / Local Language Test (Clerk)',
        ],
        hi: [
          '1. प्रारंभिक परीक्षा (स्पीड गणित, रीजनिंग, अंग्रेजी)',
          '2. मुख्य परीक्षा + वर्णनात्मक लेखन (PO)',
          '3. साक्षात्कार (PO) / स्थानीय भाषा परीक्षा (क्लर्क)',
        ],
      },
      eligibility: {
        en: 'Age 20–30 yrs (PO) / 20–28 yrs (Clerk) · Any Graduate from recognized university.',
        hi: 'आयु 20–30 वर्ष (PO) / 20–28 वर्ष (क्लर्क) · किसी भी विषय में स्नातक।',
      },
      syllabusSummary: {
        en: 'Simplification, DI, Seating Puzzles, English RC & RBI Banking Awareness.',
        hi: 'सरलीकरण, DI, बैठक पज़ल, अंग्रेजी कॉम्प्रिहेंशन व RBI बैंकिंग जागरूकता।',
      },
      officialUrl: 'https://www.ibps.in',
      officialLabel: 'ibps.in',
    },
    modulePairs: [
      ['Speed Maths: Simplification & Approximation', 'स्पीड मैथ्स: सरलीकरण एवं सन्निकटन'],
      ['Number Series & Quadratic Comparisons', 'संख्या श्रृंखला एवं द्विघात समीकरण तुलना'],
      ['Data Interpretation: Caselets & Missing DI', 'डेटा व्याख्या: केसलेट एवं मिसिंग DI'],
      ['Syllogism, Inequality & Coding-Decoding', 'न्याय निगमन, असमानता एवं कोडिंग'],
      ['Linear & Circular Seating Arrangement', 'रेखीय एवं वृत्ताकार बैठक व्यवस्था'],
      ['Floor, Box & Scheduling Puzzles', 'फ्लोर, बॉक्स एवं शेड्यूलिंग पज़ल'],
      ['English Reading Comprehension & Para Jumbles', 'अंग्रेजी रीडिंग कॉम्प्रिहेंशन एवं पैरा जम्बल'],
      ['RBI Monetary Policy, Repo & Inflation', 'RBI मौद्रिक नीति, रेपो दर एवं मुद्रास्फीति'],
      ['Banking Terms: NPAs, Basel Norms & UPI', 'बैंकिंग शब्दावली: NPA, बेसल नियम एवं UPI'],
      ['Prelims 20-Min Sectional Speed Mock', 'प्रारंभिक 20-मिनट सेक्शनल स्पीड मॉक'],
    ],
    trickEn: 'Repo = RBI lends to banks; Reverse Repo = RBI absorbs excess liquidity from banks.',
    trickHi: 'रेपो दर = RBI बैंकों को ऋण देता है; रिवर्स रेपो = RBI बैंकों से अतिरिक्त नकदी लेता है।',
  },
  {
    id: 'railway',
    category: 'govt',
    enTitle: 'Railway (RRB NTPC · ALP · Group D)',
    hiTitle: 'रेलवे (RRB NTPC · ALP · ग्रुप D)',
    enStream: 'General Science, Arithmetic, Reasoning',
    hiStream: 'सामान्य विज्ञान, अंकगणित, तर्कशक्ति',
    keywords: ['railway', 'rrb', 'ntpc', 'group d', 'alp'],
    playlistTopic: 'RRB NTPC Group D Science Maths Reasoning',
    enTeacher: 'Railway Express Batch',
    hiTeacher: 'रेलवे एक्सप्रेस हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.railway,
    roadmap: {
      ladder: {
        en: [
          '1. CBT-1 Screening Exam (Maths, Reasoning, GS)',
          '2. CBT-2 + CBAT / Skill / PET Test',
          '3. Document Verification & Medical Fitness',
        ],
        hi: [
          '1. CBT-1 स्क्रीनिंग परीक्षा (गणित, रीजनिंग, विज्ञान/GK)',
          '2. CBT-2 + साइको/टाइपिंग/शारीरिक दक्षता परीक्षा',
          '3. दस्तावेज़ सत्यापन एवं मेडिकल परीक्षण',
        ],
      },
      eligibility: {
        en: 'Age 18–33/36 yrs · 10th + ITI (ALP/Group D), 12th / Graduate (NTPC).',
        hi: 'आयु 18–33/36 वर्ष · 10वीं + ITI (ALP/ग्रुप D), 12वीं / स्नातक (NTPC)।',
      },
      syllabusSummary: {
        en: 'NCERT Class 9–10 Science, Arithmetic, Reasoning & Indian Railways Static GK.',
        hi: 'NCERT कक्षा 9–10 विज्ञान, अंकगणित, तर्कशक्ति एवं रेलवे स्टैटिक GK।',
      },
      officialUrl: 'https://www.rrbcdg.gov.in',
      officialLabel: 'rrbcdg.gov.in',
    },
    modulePairs: [
      ['NCERT Physics: Motion, Force, Work & Energy', 'NCERT भौतिकी: गति, बल, कार्य एवं ऊर्जा'],
      ['NCERT Physics: Electricity, Optics & Sound', 'NCERT भौतिकी: विद्युत, प्रकाश एवं ध्वनि'],
      ['NCERT Chemistry: Periodic Table, Acids & Alloys', 'NCERT रसायन: आवर्त सारणी, अम्ल एवं मिश्रधातु'],
      ['NCERT Biology: Diseases, Vitamins & Human Body', 'NCERT जीवविज्ञान: रोग, विटामिन एवं मानव तंत्र'],
      ['Maths: Number System, LCM & Mensuration', 'गणित: संख्या पद्धति, LCM एवं क्षेत्रमिति'],
      ['Maths: Trains, Speed-Distance & Time-Work', 'गणित: रेलगाड़ी, चाल-दूरी एवं समय-कार्य'],
      ['Reasoning: Statement-Conclusion & Puzzles', 'रीजनिंग: कथन-निष्कर्ष एवं पहेलियाँ'],
      ['Indian Railways Zones, History & GK', 'भारतीय रेलवे ज़ोन, इतिहास एवं स्टैटिक GK'],
      ['Current Affairs & Science Numericals', 'समसामयिकी एवं विज्ञान के आंकिक प्रश्न'],
      ['RRB CBT-1 Complete 100-Question Practice', 'RRB CBT-1 संपूर्ण 100-प्रश्न अभ्यास सेट'],
    ],
    trickEn: 'Speed Conversion: Multiply km/h by 5/18 to get m/s; multiply m/s by 18/5 to get km/h.',
    trickHi: 'चाल रूपांतरण: km/h को m/s में बदलने हेतु 5/18 से गुणा करें।',
  },
  {
    id: 'upsc',
    category: 'govt',
    enTitle: 'UPSC CSE (Prelims & Mains)',
    hiTitle: 'UPSC CSE (प्रारंभिक एवं मुख्य परीक्षा)',
    enStream: 'Civil Services · GS I–IV, CSAT, Polity, Economy',
    hiStream: 'सिविल सेवा · सामान्य अध्ययन, CSAT, राजव्यवस्था, अर्थव्यवस्था',
    keywords: ['upsc', 'ias', 'ips', 'cse', 'prelims', 'mains'],
    playlistTopic: 'UPSC CSE Polity Economy Geography CSAT',
    enTeacher: 'Civil Services Foundation',
    hiTeacher: 'UPSC हिंदी माध्यम दृष्टि',
    videoIds: VERIFIED_STREAM_VIDEOS.upsc,
    roadmap: {
      ladder: {
        en: [
          '1. Prelims (GS Paper-I + Qualifying CSAT Paper-II)',
          '2. Mains Written (Essay + GS I–IV + Optional)',
          '3. Personality Test / Interview (IAS, IPS, IFS)',
        ],
        hi: [
          '1. प्रारंभिक परीक्षा (GS पेपर-I + CSAT पेपर-II)',
          '2. मुख्य परीक्षा (निबंध + GS I–IV + वैकल्पिक विषय)',
          '3. व्यक्तित्व परीक्षण / साक्षात्कार (IAS, IPS, IFS)',
        ],
      },
      eligibility: {
        en: 'Age 21–32 yrs (General, 6 attempts) · Bachelor’s Degree in any stream.',
        hi: 'आयु 21–32 वर्ष (सामान्य, 6 अवसर) · किसी भी विषय में स्नातक डिग्री।',
      },
      syllabusSummary: {
        en: 'Polity, History, Geography, Economy, Environment, Science & Ethics.',
        hi: 'राजव्यवस्था, इतिहास, भूगोल, अर्थव्यवस्था, पर्यावरण, विज्ञान एवं नीतिशास्त्र।',
      },
      officialUrl: 'https://upsc.gov.in',
      officialLabel: 'upsc.gov.in',
    },
    modulePairs: [
      ['Indian Polity: Preamble, FR, DPSP & Duties', 'भारतीय राजव्यवस्था: प्रस्तावना, मौलिक अधिकार व DPSP'],
      ['Parliament, President, Governor & Judiciary', 'संसद, राष्ट्रपति, राज्यपाल एवं न्यायपालिका'],
      ['Modern History: 1857 to Independence (Spectrum)', 'आधुनिक इतिहास: 1857 से स्वतंत्रता तक'],
      ['Ancient, Medieval & Art-Culture Highlights', 'प्राचीन, मध्यकालीन इतिहास एवं कला-संस्कृति'],
      ['Physical & Indian Geography: Monsoon & Rivers', 'भौतिक एवं भारतीय भूगोल: मानसून व नदियाँ'],
      ['Indian Economy: GDP, Monetary Policy & Budget', 'भारतीय अर्थव्यवस्था: GDP, मौद्रिक नीति व बजट'],
      ['Environment, Biodiversity, Acts & COP Summits', 'पर्यावरण, जैव विविधता एवं जलवायु सम्मेलन'],
      ['Science & Tech: Space, AI, Biotech & Defence', 'विज्ञान एवं तकनीक: अंतरिक्ष, AI एवं रक्षा'],
      ['CSAT: Comprehension, Numeracy & Reasoning', 'CSAT: अपठित गद्यांश, गणित एवं तर्कशक्ति'],
      ['Mains Answer Writing & Ethics (GS-IV) Framework', 'मुख्य परीक्षा उत्तर लेखन एवं नीतिशास्त्र (GS-IV)'],
    ],
    trickEn: 'Mains Answer Rule: Intro (Fact/Article) → Multi-dimensional Body (PESTEL) → Balanced Way Forward.',
    trickHi: 'मुख्य उत्तर ढांचा: परिचय (तथ्य/अनुच्छेद) → बहुआयामी विश्लेषण → संतुलित निष्कर्ष।',
  },
  {
    id: 'state-psc',
    category: 'govt',
    enTitle: 'State PSC (UPPCS · BPSC · RAS · MPPSC)',
    hiTitle: 'राज्य PSC (UPPCS · BPSC · RAS · MPPSC)',
    enStream: 'State Civil Services · GS + State Special',
    hiStream: 'राज्य सिविल सेवा · सामान्य अध्ययन + राज्य विशेष',
    keywords: ['state psc', 'uppcs', 'bpsc', 'ras', 'mppsc', 'pcs'],
    playlistTopic: 'UPPCS BPSC State PCS Complete GS',
    enTeacher: 'State PCS Officers Academy',
    hiTeacher: 'UPPCS / BPSC हिंदी माध्यम',
    videoIds: VERIFIED_STREAM_VIDEOS.state_psc,
    roadmap: {
      ladder: {
        en: [
          '1. State PSC Prelims (GS + CSAT)',
          '2. Mains Written (Essay + State Special GS Papers)',
          '3. Interview → SDM, DSP, BDO, Tehsildar',
        ],
        hi: [
          '1. राज्य PSC प्रारंभिक परीक्षा (GS + CSAT)',
          '2. मुख्य परीक्षा (निबंध + राज्य विशेष GS पेपर)',
          '3. साक्षात्कार → SDM, DSP, BDO, तहसीलदार',
        ],
      },
      eligibility: {
        en: 'Age 21–40 yrs · Graduation from any recognized university.',
        hi: 'आयु 21–40 वर्ष · मान्यता प्राप्त विश्वविद्यालय से स्नातक।',
      },
      syllabusSummary: {
        en: 'General Studies + State History, Geography, Budget, Census & Samanya Hindi.',
        hi: 'सामान्य अध्ययन + राज्य विशेष इतिहास, भूगोल, बजट, जनगणना एवं सामान्य हिंदी।',
      },
      officialUrl: 'https://uppsc.up.nic.in',
      officialLabel: 'uppsc.up.nic.in',
    },
    modulePairs: [
      ['Modern History & Socio-Religious Reforms', 'आधुनिक इतिहास एवं सामाजिक सुधार आंदोलन'],
      ['Indian Constitution & Local Self-Government', 'भारतीय संविधान एवं पंचायती राज'],
      ['State Special History, Rivers & Districts', 'राज्य विशेष इतिहास, नदियाँ एवं जिले'],
      ['State Budget, Census 2011 & Schemes', 'राज्य बजट, जनगणना 2011 एवं योजनाएं'],
      ['Indian & World Geography Mapping', 'भारत एवं विश्व भूगोल मानचित्रण'],
      ['General Science: Biology, Physics & Chemistry', 'सामान्य विज्ञान: जीव, भौतिक व रसायन'],
      ['Environment, National Parks & Ramsar Sites', 'पर्यावरण, राष्ट्रीय उद्यान एवं रामसर स्थल'],
      ['Current Affairs: National, State & Indices', 'समसामयिकी: राष्ट्रीय, राज्य एवं सूचकांक'],
      ['CSAT & Samanya Hindi (Qualifying + Mains)', 'CSAT एवं सामान्य हिंदी निबंध लेखन'],
      ['State PCS PYQ Marathon & Elimination Tricks', 'राज्य PCS पिछले वर्ष के प्रश्न मैराथन'],
    ],
    trickEn: 'Pair Central & State Articles together: President Art 72 ↔ Governor Art 161.',
    trickHi: 'केंद्र व राज्य के अनुच्छेद साथ पढ़ें: राष्ट्रपति अनु. 72 ↔ राज्यपाल अनु. 161।',
  },
  {
    id: 'nda',
    category: 'govt',
    enTitle: 'NDA (Maths & GAT)',
    hiTitle: 'NDA (गणित एवं सामान्य योग्यता परीक्षा)',
    enStream: 'UPSC Defence Entry · Maths 300 + GAT 600',
    hiStream: 'UPSC रक्षा प्रवेश · गणित 300 + GAT 600',
    keywords: ['nda', 'defence', 'gat', 'upsc nda'],
    playlistTopic: 'NDA Maths GAT Physics English',
    enTeacher: 'Defence Officers Prep',
    hiTeacher: 'NDA रक्षा अकादमी हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.nda,
    roadmap: {
      ladder: {
        en: [
          '1. UPSC NDA Written Exam (Maths 300 + GAT 600)',
          '2. 5-Day SSB Interview + Medical Board',
          '3. NDA Khadakwasla Training → Commissioned Officer',
        ],
        hi: [
          '1. UPSC NDA लिखित परीक्षा (गणित 300 + GAT 600)',
          '2. 5-दिवसीय SSB साक्षात्कार + मेडिकल परीक्षण',
          '3. NDA खड़कवासला प्रशिक्षण → सैन्य अधिकारी',
        ],
      },
      eligibility: {
        en: 'Age 16.5–19.5 yrs (Unmarried) · Class 12 passed/appearing (PCM for Airforce/Navy).',
        hi: 'आयु 16.5–19.5 वर्ष (अविवाहित) · 12वीं पास/अध्ययनरत (वायुसेना/नौसेना हेतु PCM)।',
      },
      syllabusSummary: {
        en: 'Class 11–12 Maths, Physics, Chemistry, General Science, History, Polity & English.',
        hi: 'कक्षा 11–12 गणित, भौतिकी, रसायन, सामान्य विज्ञान, इतिहास, राजव्यवस्था व अंग्रेजी।',
      },
      officialUrl: 'https://upsc.gov.in',
      officialLabel: 'upsc.gov.in',
    },
    modulePairs: [
      ['Sets, Relations, Functions & Complex Numbers', 'समुच्चय, संबंध, फलन एवं सम्मिश्र संख्याएं'],
      ['Quadratic Equations, Sequences & Binomial', 'द्विघात समीकरण, श्रेणी एवं द्विपद प्रमेय'],
      ['Matrices, Determinants & Permutations', 'आव्यूह, सारणिक एवं क्रमचय-संचय'],
      ['Trigonometry & Heights/Distances', 'त्रिकोणमिति एवं ऊँचाई-दूरी'],
      ['2D Coordinate Geometry, Vectors & 3D', 'निर्देशांक ज्यामिति, सदिश एवं 3D'],
      ['Differential & Integral Calculus + Probability', 'अवकलन, समाकलन एवं प्रायिकता'],
      ['GAT Physics: Mechanics, Optics & Electricity', 'GAT भौतिकी: यांत्रिकी, प्रकाशिकी व विद्युत'],
      ['GAT Chemistry & General Science', 'GAT रसायन विज्ञान एवं सामान्य विज्ञान'],
      ['GAT History, Geography & Polity', 'GAT इतिहास, भूगोल एवं राजव्यवस्था'],
      ['GAT English & SSB OIR/PPDT Orientation', 'GAT अंग्रेजी एवं SSB साक्षात्कार परिचय'],
    ],
    trickEn: 'Vector Orthogonality: If a ⟂ b, then dot product a·b = 0.',
    trickHi: 'सदिश लंबवत नियम: यदि a ⟂ b, तो डॉट गुणनफल a·b = 0 होता है।',
  },
  {
    id: 'cds',
    category: 'govt',
    enTitle: 'CDS (IMA · INA · AFA · OTA)',
    hiTitle: 'CDS (IMA · INA · AFA · OTA)',
    enStream: 'Combined Defence Services · English, GK, Elem. Maths',
    hiStream: 'संयुक्त रक्षा सेवा · अंग्रेजी, सामान्य ज्ञान, प्रारंभिक गणित',
    keywords: ['cds', 'ima', 'ota', 'afa', 'combined defence'],
    playlistTopic: 'CDS English GS Elementary Maths',
    enTeacher: 'CDS Officers Batch',
    hiTeacher: 'CDS हिंदी तैयारी',
    videoIds: VERIFIED_STREAM_VIDEOS.cds,
    roadmap: {
      ladder: {
        en: [
          '1. UPSC CDS Written (English, GK, Maths; OTA skips Maths)',
          '2. 5-Day SSB Interview & Medical Examination',
          '3. IMA / INA / AFA / OTA Academy Training',
        ],
        hi: [
          '1. UPSC CDS लिखित (अंग्रेजी, GK, गणित; OTA में गणित नहीं)',
          '2. 5-दिवसीय SSB साक्षात्कार एवं मेडिकल परीक्षा',
          '3. IMA / INA / AFA / OTA अकादमी प्रशिक्षण',
        ],
      },
      eligibility: {
        en: 'Age 19–25 yrs · Graduate (BTech/BSc with Maths & Physics for AFA/INA).',
        hi: 'आयु 19–25 वर्ष · स्नातक (AFA/INA हेतु भौतिकी व गणित सहित स्नातक/BTech)।',
      },
      syllabusSummary: {
        en: 'English Comprehension, General Knowledge & Class 10 level Elementary Mathematics.',
        hi: 'अंग्रेजी, सामान्य ज्ञान एवं कक्षा 10 स्तर का प्रारंभिक गणित।',
      },
      officialUrl: 'https://upsc.gov.in',
      officialLabel: 'upsc.gov.in',
    },
    modulePairs: [
      ['English: Parts of Speech & Spotting Errors', 'अंग्रेजी: Parts of Speech एवं त्रुटि पहचान'],
      ['English: Cloze Test, Ordering & Idioms', 'अंग्रेजी: क्लोज़ टेस्ट, वाक्य क्रम व मुहावरे'],
      ['GS Polity: Fundamental Rights & Parliament', 'GS राजव्यवस्था: मौलिक अधिकार व संसद'],
      ['GS History: Ancient, Medieval & Freedom Struggle', 'GS इतिहास: प्राचीन, मध्यकालीन व स्वतंत्रता संग्राम'],
      ['GS Geography & Defence Exercises', 'GS भूगोल एवं संयुक्त सैन्य अभ्यास'],
      ['GS Science: NCERT Class 9–10 Complete', 'GS विज्ञान: संपूर्ण NCERT कक्षा 9–10'],
      ['Maths: Number System, HCF/LCM & Surds', 'गणित: संख्या पद्धति, करणी व घातांक'],
      ['Maths: Algebra, Percentage & Profit-Loss', 'गणित: बीजगणित, प्रतिशत एवं लाभ-हानि'],
      ['Maths: Triangles, Circles & Trigonometry', 'गणित: त्रिभुज, वृत्त एवं त्रिकोणमिति'],
      ['Maths: Mensuration 2D/3D & Full CDS Mock', 'गणित: क्षेत्रमिति एवं पूर्ण CDS मॉक टेस्ट'],
    ],
    trickEn: 'CDS Sectional Cut-off Rule: You must score at least 20% in EVERY individual paper to qualify.',
    trickHi: 'CDS न्यूनतम अर्हता: प्रत्येक पेपर में कम से कम 20% अंक लाना अनिवार्य है।',
  },
  {
    id: 'gate',
    category: 'govt',
    enTitle: 'GATE (Engg. Maths, Aptitude & Core)',
    hiTitle: 'GATE (इंजीनियरिंग गणित, एप्टीट्यूड एवं कोर)',
    enStream: 'Graduate Aptitude Test · M.Tech & PSUs',
    hiStream: 'GATE परीक्षा · M.Tech एवं PSU भर्ती',
    keywords: ['gate', 'psu', 'mtech', 'engineering mathematics'],
    playlistTopic: 'GATE Engineering Mathematics General Aptitude',
    enTeacher: 'GATE Rankers Guild',
    hiTeacher: 'GATE रैंकर्स हिंदी',
    videoIds: VERIFIED_STREAM_VIDEOS.gate,
    roadmap: {
      ladder: {
        en: [
          '1. Appear in GATE (3rd/4th Year BTech or Graduate)',
          '2. Secure Top 1000 AIR via General Aptitude + Core Subjects',
          '3. Join IIT/NIT M.Tech or Maharatna PSUs (IOCL, NTPC, ONGC)',
        ],
        hi: [
          '1. BTech 3rd/4th वर्ष या स्नातक के बाद GATE परीक्षा दें',
          '2. एप्टीट्यूड + कोर विषयों से शीर्ष रैंक प्राप्त करें',
          '3. IIT/NIT M.Tech या महारत्न PSU (IOCL, NTPC, ONGC) में चयन पाएं',
        ],
      },
      eligibility: {
        en: 'No Age Limit · 3rd year or higher undergraduate students in Engineering/Science.',
        hi: 'कोई आयु सीमा नहीं · इंजीनियरिंग/विज्ञान के तृतीय वर्ष या स्नातक छात्र।',
      },
      syllabusSummary: {
        en: 'General Aptitude (15%), Engineering Maths (13%) & Core Technical Paper (72%).',
        hi: 'सामान्य अभिरुचि (15%), इंजीनियरिंग गणित (13%) एवं कोर विषय (72%)।',
      },
      officialUrl: 'https://gate2025.iitr.ac.in',
      officialLabel: 'gate.iit.ac.in',
    },
    modulePairs: [
      ['General Aptitude: Quantitative & Verbal (15 Marks)', 'सामान्य अभिरुचि: गणित व भाषा (15 अंक पक्के)'],
      ['Linear Algebra: Rank, Eigenvalues & Systems', 'लीनियर अलजेब्रा: रैंक व आइगेन मान'],
      ['Calculus: Maxima/Minima & Vector Calculus', 'कैलकुलस: उच्चिष्ठ/निम्निष्ठ व सदिश समाकलन'],
      ['Differential Equations & Complex Variables', 'अवकल समीकरण एवं सम्मिश्र चर'],
      ['Probability, Bayes & Random Variables', 'प्रायिकता एवं यादृच्छिक चर'],
      ['Discrete Maths / Core Subject Module 1', 'डिस्क्रीट मैथ्स / कोर विषय मॉड्यूल 1'],
      ['Core Algorithms & System Modeling', 'कोर एल्गोरिदम एवं सिस्टम मॉडलिंग'],
      ['Core Hardware / Thermal / Circuit Analysis', 'कोर विश्लेषण एवं आंकिक अभ्यास'],
      ['NAT (Numerical Answer Type) Accuracy Drills', 'NAT प्रश्नों की सटीकता का अभ्यास'],
      ['3-Hour Virtual Calculator Mock & Rank Analysis', '3-घंटे वर्चुअल कैलकुलेटर मॉक टेस्ट'],
    ],
    trickEn: 'Matrix Check: Sum of Eigenvalues = Trace(A); Product of Eigenvalues = Determinant(A).',
    trickHi: 'आव्यूह सूत्र: आइगेन मानों का योग = Trace(A); गुणनफल = Det(A)।',
  },

  // ================= CAREERS =================
  {
    id: 'career-swe',
    category: 'career',
    enTitle: 'Software Engineer',
    hiTitle: 'सॉफ्टवेयर इंजीनियर करियर पथ',
    enStream: 'Full-Stack, DSA, Git, System Design',
    hiStream: 'फुल-स्टैक, DSA, Git, सिस्टम डिज़ाइन',
    keywords: ['software engineer', 'developer', 'sde', 'react', 'coding'],
    playlistTopic: 'Software Engineer Full Stack DSA System Design',
    enTeacher: 'Engineering Career Path',
    hiTeacher: 'सॉफ्टवेयर इंजीनियर हिंदी रोडमैप',
    videoIds: VERIFIED_STREAM_VIDEOS.swe,
    roadmap: {
      ladder: {
        en: [
          '1. Master 1 Language (C++/Java/Python/JS) + Git',
          '2. Solve 250+ DSA Problems & Build 3 Full-Stack Projects',
          '3. Clear Coding Rounds & System Design Interviews',
        ],
        hi: [
          '1. एक भाषा (C++/Java/Python/JS) व Git सीखें',
          '2. 250+ DSA प्रश्न हल करें व 3 फुल-स्टैक प्रोजेक्ट बनाएं',
          '3. कोडिंग टेस्ट व सिस्टम डिज़ाइन इंटरव्यू निकालें',
        ],
      },
      eligibility: {
        en: 'Age 18+ · BTech / BCA / BSc CS / MCA or strong portfolio with projects.',
        hi: 'आयु 18+ · BTech / BCA / BSc CS / MCA या मजबूत प्रोजेक्ट पोर्टफोलियो।',
      },
      syllabusSummary: {
        en: 'DSA, React/TypeScript, Node.js/APIs, SQL/NoSQL & Scalable System Design.',
        hi: 'DSA, React/TypeScript, Node.js/API, SQL/NoSQL एवं सिस्टम डिज़ाइन।',
      },
      officialUrl: 'https://roadmap.sh',
      officialLabel: 'roadmap.sh',
    },
    modulePairs: [
      ['Programming Logic, Git & GitHub Workflow', 'प्रोग्रामिंग लॉजिक, Git एवं GitHub'],
      ['DSA: Arrays, Hashing & Two Pointers', 'DSA: ऐरे, हैशिंग एवं टू-पॉइंटर'],
      ['DSA: Trees, Graphs & Recursion Patterns', 'DSA: ट्री, ग्राफ एवं रिकर्शन पैटर्न'],
      ['Modern HTML, CSS, Tailwind & TypeScript', 'आधुनिक HTML, CSS, Tailwind एवं TypeScript'],
      ['React Hooks, State Management & Routing', 'React हुक्स, स्टेट प्रबंधन एवं राउटिंग'],
      ['Node.js, Express REST APIs & Auth', 'Node.js, Express REST API एवं सुरक्षा'],
      ['SQL (PostgreSQL) & NoSQL Database Design', 'SQL व NoSQL डेटाबेस डिज़ाइन'],
      ['Testing, Deployment & Cloud Hosting', 'टेस्टिंग, डिप्लॉयमेंट एवं क्लाउड होस्टिंग'],
      ['System Design: Caching, Load Balancing & Queues', 'सिस्टम डिज़ाइन: कैशिंग व लोड बैलेंसिंग'],
      ['Resume, Portfolio & SDE Mock Interview', 'रिज्यूमे, पोर्टफोलियो एवं SDE मॉक इंटरव्यू'],
    ],
    trickEn: 'Complexity Order: O(1) < O(log n) < O(n) < O(n log n) < O(n²).',
    trickHi: 'समय जटिलता क्रम: O(1) < O(log n) < O(n) < O(n log n) < O(n²)।',
  },
  {
    id: 'career-data',
    category: 'career',
    enTitle: 'Data Analyst',
    hiTitle: 'डेटा एनालिस्ट करियर पथ',
    enStream: 'Excel, SQL, Python, Power BI',
    hiStream: 'एक्सेल, SQL, पायथन, Power BI',
    keywords: ['data analyst', 'sql', 'power bi', 'excel', 'analytics'],
    playlistTopic: 'Data Analyst SQL Excel Python Power BI',
    enTeacher: 'Data Career Studio',
    hiTeacher: 'डेटा एनालिस्ट हिंदी कोर्स',
    videoIds: VERIFIED_STREAM_VIDEOS.data_analyst,
    roadmap: {
      ladder: {
        en: [
          '1. Master Excel, Statistics & SQL Queries',
          '2. Learn Python (Pandas) + Power BI Dashboards',
          '3. Publish 3 Case Studies → Apply for Analyst Roles',
        ],
        hi: [
          '1. एक्सेल, सांख्यिकी एवं SQL क्वेरी सीखें',
          '2. पायथन (Pandas) + Power BI डैशबोर्ड बनाएं',
          '3. 3 केस स्टडी पोर्टफोलियो के साथ जॉब के लिए आवेदन करें',
        ],
      },
      eligibility: {
        en: 'Age 18+ · Any Graduate (BCom, BSc, BBA, BA, BTech) with strong analytical skills.',
        hi: 'आयु 18+ · किसी भी विषय में स्नातक (BCom, BSc, BBA, BTech)।',
      },
      syllabusSummary: {
        en: 'Excel, SQL Window Functions, Statistics, Python Pandas & Power BI DAX.',
        hi: 'एक्सेल, SQL विंडो फ़ंक्शंस, सांख्यिकी, पायथन Pandas व Power BI।',
      },
      officialUrl: 'https://roadmap.sh/data-analyst',
      officialLabel: 'roadmap.sh/data-analyst',
    },
    modulePairs: [
      ['Excel Mastery: VLOOKUP, XLOOKUP & Pivot Tables', 'एक्सेल: XLOOKUP एवं पिवट टेबल'],
      ['Descriptive Statistics & Hypothesis Testing', 'सांख्यिकी एवं परिकल्पना परीक्षण'],
      ['SQL Basics: SELECT, WHERE, GROUP BY', 'SQL आधार: SELECT, WHERE, GROUP BY'],
      ['SQL Joins, Subqueries & Window Functions', 'SQL जॉइन, सबक्वेरी एवं विंडो फ़ंक्शंस'],
      ['Python for Data: Pandas & Data Cleaning', 'पायथन डेटा क्लीनिंग (Pandas)'],
      ['Exploratory Data Analysis & Charts', 'डेटा अन्वेषण एवं चार्ट विश्लेषण'],
      ['Power BI: Data Modeling & DAX Formulas', 'Power BI: डेटा मॉडलिंग एवं DAX सूत्र'],
      ['Interactive Executive Dashboard Project', 'इंटरैक्टिव डैशबोर्ड प्रोजेक्ट निर्माण'],
      ['Business Metrics: Churn, CAC, LTV & Funnel', 'बिज़नेस मेट्रिक्स: चर्न, CAC एवं फनल'],
      ['Data Analyst Portfolio & SQL Interview Prep', 'पोर्टफोलियो एवं SQL इंटरव्यू तैयारी'],
    ],
    trickEn: 'SQL Execution Order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.',
    trickHi: 'SQL निष्पादन क्रम: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY।',
  },
  {
    id: 'career-aiml',
    category: 'career',
    enTitle: 'AI / ML Engineer',
    hiTitle: 'AI / ML इंजीनियर करियर पथ',
    enStream: 'Python, Scikit-Learn, PyTorch, LLMs',
    hiStream: 'पायथन, Scikit-Learn, PyTorch, LLM',
    keywords: ['ai ml', 'machine learning', 'deep learning', 'llm'],
    playlistTopic: 'AI ML Engineer Python PyTorch Deep Learning',
    enTeacher: 'ML Engineering Guild',
    hiTeacher: 'AI/ML हिंदी मास्टरक्लास',
    videoIds: VERIFIED_STREAM_VIDEOS.ai_ml,
    roadmap: {
      ladder: {
        en: [
          '1. Python + Linear Algebra + Probability',
          '2. Classical ML (Scikit-Learn) → Deep Learning (PyTorch)',
          '3. Build RAG / LLM Apps & Deploy ML APIs',
        ],
        hi: [
          '1. पायथन + लीनियर अलजेब्रा + प्रायिकता सीखें',
          '2. क्लासिकल ML (Scikit-Learn) → डीप लर्निंग (PyTorch)',
          '3. RAG / LLM ऐप्स बनाएं व ML API डिप्लॉय करें',
        ],
      },
      eligibility: {
        en: 'Age 18+ · BTech / BSc / MSc / MCA (Maths & Programming background helpful).',
        hi: 'आयु 18+ · BTech / BSc / MSc / MCA (गणित व प्रोग्रामिंग का आधार उपयोगी)।',
      },
      syllabusSummary: {
        en: 'Python, Feature Engineering, Regression/XGBoost, Neural Nets, Transformers & MLOps.',
        hi: 'पायथन, फीचर इंजीनियरिंग, रिग्रेशन/XGBoost, न्यूरल नेटवर्क व MLOps।',
      },
      officialUrl: 'https://roadmap.sh/ai-data-scientist',
      officialLabel: 'roadmap.sh/ai',
    },
    modulePairs: [
      ['Python & Vectorized Math (NumPy/SciPy)', 'पायथन एवं सदिश गणित (NumPy)'],
      ['Feature Engineering & Missing Value Handling', 'फीचर इंजीनियरिंग एवं डेटा प्रीप्रोसेसिंग'],
      ['Supervised ML: Regression & Classification', 'सुपरवाइज्ड ML: रिग्रेशन एवं वर्गीकरण'],
      ['Ensemble Learning: XGBoost & LightGBM', 'एन्सेंबल लर्निंग: XGBoost एवं LightGBM'],
      ['Cross-Validation, Precision/Recall & ROC-AUC', 'मॉडल मूल्यांकन: Precision, Recall व ROC-AUC'],
      ['Deep Learning with PyTorch Tensors', 'PyTorch के साथ डीप लर्निंग'],
      ['Computer Vision (CNNs) & Transfer Learning', 'कंप्यूटर विज़न (CNN) एवं ट्रांसफर लर्निंग'],
      ['Transformers, Attention & Fine-Tuning', 'ट्रांसफॉर्मर्स, अटेंशन एवं फाइन-ट्यूनिंग'],
      ['RAG Pipelines, Embeddings & Vector DBs', 'RAG पाइपलाइन, एम्बेडिंग एवं वेक्टर डेटाबेस'],
      ['MLOps: FastAPI Model Serving & Evaluation', 'MLOps: मॉडल डिप्लॉयमेंट एवं मूल्यांकन'],
    ],
    trickEn: 'Bias-Variance Tradeoff: High Bias = Underfitting; High Variance = Overfitting.',
    trickHi: 'बायस-वैरिएंस नियम: उच्च बायस = अंडरफिटिंग; उच्च वैरिएंस = ओवरफिटिंग।',
  },
  {
    id: 'career-cyber',
    category: 'career',
    enTitle: 'Cyber Security Analyst',
    hiTitle: 'साइबर सुरक्षा (Cyber Security)',
    enStream: 'Linux, Networking, OWASP Top 10, Ethical Hacking',
    hiStream: 'लिनक्स, नेटवर्किंग, OWASP टॉप 10, एथिकल हैकिंग',
    keywords: ['cyber security', 'ethical hacking', 'owasp', 'soc'],
    playlistTopic: 'Cyber Security Ethical Hacking Networking OWASP',
    enTeacher: 'CyberDefense Academy',
    hiTeacher: 'साइबर सुरक्षा हिंदी कोर्स',
    videoIds: VERIFIED_STREAM_VIDEOS.cyber,
    roadmap: {
      ladder: {
        en: [
          '1. Computer Networking (TCP/IP) + Linux Basics',
          '2. Web Security (OWASP Top 10) + SIEM/Wireshark Labs',
          '3. Earn Security+ / CEH & Join SOC or Pentesting Teams',
        ],
        hi: [
          '1. कंप्यूटर नेटवर्किंग (TCP/IP) + लिनक्स आधार सीखें',
          '2. वेब सुरक्षा (OWASP टॉप 10) + SIEM/Wireshark लैब अभ्यास',
          '3. Security+ / CEH सर्टिफिकेशन के साथ SOC या पेंटेस्टिंग जॉब पाएं',
        ],
      },
      eligibility: {
        en: 'Age 18+ · IT / CS Diploma, BCA, BTech or self-taught hands-on lab portfolio.',
        hi: 'आयु 18+ · IT/CS डिप्लोमा, BCA, BTech या प्रैक्टिकल CTF लैब पोर्टफोलियो।',
      },
      syllabusSummary: {
        en: 'Networking, Linux, Nmap, Wireshark, OWASP Top 10, Cryptography & SOC.',
        hi: 'नेटवर्किंग, लिनक्स, Nmap, Wireshark, OWASP टॉप 10, क्रिप्टोग्राफी व SOC।',
      },
      officialUrl: 'https://www.cert-in.org.in',
      officialLabel: 'cert-in.org.in',
    },
    modulePairs: [
      ['Cyber Security CIA Triad & Threat Landscape', 'साइबर सुरक्षा CIA त्रय एवं खतरे'],
      ['Networking: TCP/IP, Ports, DNS & Subnetting', 'नेटवर्किंग: TCP/IP, पोर्ट्स एवं सबनेटिंग'],
      ['Linux Command Line & Bash Scripting', 'लिनक्स कमांड लाइन एवं बैश स्क्रिप्टिंग'],
      ['Reconnaissance, Nmap Scanning & Enumeration', 'Nmap स्कैनिंग एवं नेटवर्क एन्यूमरेशन'],
      ['Wireshark Packet Capture & Traffic Analysis', 'Wireshark पैकेट विश्लेषण'],
      ['OWASP Top 10: SQL Injection & XSS', 'OWASP टॉप 10: SQL इंजेक्शन व XSS'],
      ['Authentication Flaws, CSRF & SSRF', 'ऑथेंटिकेशन सुरक्षा, CSRF एवं SSRF'],
      ['Cryptography: AES, RSA, TLS & Hashing', 'क्रिप्टोग्राफी: AES, RSA, TLS एवं हैशिंग'],
      ['SOC Operations, SIEM Logs & Incident Response', 'SOC ऑपरेशंस एवं घटना प्रतिक्रिया'],
      ['CTF Walkthrough & Security Interview Prep', 'CTF लैब अभ्यास एवं इंटरव्यू तैयारी'],
    ],
    trickEn: 'CIA Triad: Confidentiality (Encryption), Integrity (Hashing), Availability (Redundancy).',
    trickHi: 'CIA त्रय: गोपनीयता (एन्क्रिप्शन), अखंडता (हैशिंग), उपलब्धता (बैकअप)।',
  },
  {
    id: 'career-airforce',
    category: 'career',
    enTitle: 'Indian Airforce (Agniveer Vayu · AFCAT)',
    hiTitle: 'भारतीय वायुसेना (अग्निवीर वायु · AFCAT)',
    enStream: 'Group X & Y · Physics, Maths, RAGA, AFCAT',
    hiStream: 'ग्रुप X व Y · भौतिकी, गणित, RAGA, AFCAT',
    keywords: ['airforce', 'indian airforce', 'agniveer', 'afcat', 'group x', 'group y'],
    playlistTopic: 'Indian Airforce Agniveer Vayu AFCAT',
    enTeacher: 'Vayu Sena Mentors',
    hiTeacher: 'वायुसेना हिंदी तैयारी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.airforce,
    roadmap: {
      ladder: {
        en: [
          '1. Phase-1 Online CBT (English, Physics, Maths / RAGA)',
          '2. Phase-2 Physical Fitness (1.6 km run) + Adaptability & GD',
          '3. Medical Exam & All-India Selection List (IAF)',
        ],
        hi: [
          '1. फेज-1 ऑनलाइन परीक्षा (अंग्रेजी, भौतिकी, गणित / RAGA)',
          '2. फेज-2 शारीरिक दक्षता (1.6 किमी दौड़) + GD टेस्ट',
          '3. मेडिकल परीक्षा एवं अखिल भारतीय चयन सूची',
        ],
      },
      eligibility: {
        en: 'Age 17.5–21 yrs (Agniveer) / 20–24 yrs (AFCAT) · Class 12 PCM (Science) or 50% (Other) / Graduate.',
        hi: 'आयु 17.5–21 वर्ष (अग्निवीर) / 20–24 वर्ष (AFCAT) · 12वीं PCM (50%) / स्नातक।',
      },
      syllabusSummary: {
        en: '12th Physics & Maths (Science), RAGA Reasoning & GK (Non-Science) + English.',
        hi: '12वीं भौतिकी व गणित (विज्ञान), RAGA रीजनिंग व GK + अंग्रेजी।',
      },
      officialUrl: 'https://agnipathvayu.cdac.in',
      officialLabel: 'agnipathvayu.cdac.in',
    },
    modulePairs: [
      ['Agniveer Vayu & AFCAT Exam Structure', 'अग्निवीर वायु एवं AFCAT परीक्षा पैटर्न'],
      ['Group X Physics: Kinematics, Laws & Gravitation', 'ग्रुप X भौतिकी: गतिकी, नियम एवं गुरुत्वाकर्षण'],
      ['Group X Physics: Optics, Thermo & Electronics', 'ग्रुप X भौतिकी: प्रकाशिकी, ऊष्मा व इलेक्ट्रॉनिक्स'],
      ['Group X Maths: Trigonometry, Vectors & Calculus', 'ग्रुप X गणित: त्रिकोणमिति, सदिश व कैलकुलस'],
      ['Group Y RAGA: Number Series & Analogy', 'ग्रुप Y RAGA: संख्या श्रृंखला व सादृश्य'],
      ['Group Y RAGA: Arithmetic & Mensuration', 'ग्रुप Y RAGA: अंकगणित व क्षेत्रमिति'],
      ['Static GK, Airforce Ranks & Defence Tech', 'स्टैटिक GK, वायुसेना रैंक एवं रक्षा तकनीक'],
      ['English: Vocabulary, Voice, Narration & Passages', 'अंग्रेजी: शब्दावली, ग्रामर व गद्यांश'],
      ['AFCAT Numerical Ability & Military Aptitude', 'AFCAT गणित एवं सैन्य अभिरुचि'],
      ['Phase-2 Physical, GD & AFSB Screening Guide', 'फेज-2 फिजिकल, GD एवं AFSB तैयारी'],
    ],
    trickEn: 'Dimensional Analysis solves 3–4 Group X Physics MCQs in under 10 seconds.',
    trickHi: 'विमीय विश्लेषण (Dimensional Analysis) से भौतिकी के 3–4 प्रश्न 10 सेकंड में हल होते हैं।',
  },
  {
    id: 'career-neet',
    category: 'career',
    enTitle: 'Medical / NEET UG',
    hiTitle: 'मेडिकल / NEET UG प्रवेश परीक्षा',
    enStream: '720 Marks · Biology (360) + Physics + Chemistry',
    hiStream: '720 अंक · जीवविज्ञान (360) + भौतिकी + रसायन',
    keywords: ['neet', 'neet ug', 'mbbs', 'aiims', 'medical'],
    playlistTopic: 'NEET UG Biology Physics Chemistry NCERT',
    enTeacher: 'NEET Toppers Guild',
    hiTeacher: 'NEET हिंदी माध्यम मिशन',
    videoIds: VERIFIED_STREAM_VIDEOS.neet,
    roadmap: {
      ladder: {
        en: [
          '1. Class 11–12 PCB with line-by-line NCERT mastery',
          '2. Crack NEET UG (720 Marks: 180 MCQs in 180 mins)',
          '3. MCC / State Counselling → MBBS, BDS, BAMS at AIIMS/Govt Medical',
        ],
        hi: [
          '1. कक्षा 11–12 PCB में NCERT लाइन-दर-लाइन पक्का करें',
          '2. NEET UG (720 अंक: 180 प्रश्न) उच्च रैंक से पास करें',
          '3. MCC / राज्य काउंसलिंग → AIIMS/सरकारी मेडिकल कॉलेज (MBBS)',
        ],
      },
      eligibility: {
        en: 'Age 17+ yrs (No upper age limit) · Class 12 passed with Physics, Chemistry, Biology (min 50% Gen / 40% Reserved).',
        hi: 'आयु 17+ वर्ष (अधिकतम सीमा नहीं) · कक्षा 12 PCB के साथ उत्तीर्ण (50% सामान्य / 40% आरक्षित)।',
      },
      syllabusSummary: {
        en: 'NCERT Class 11 & 12 Biology (90 Q), Chemistry (45 Q) & Physics (45 Q).',
        hi: 'NCERT कक्षा 11 व 12 जीवविज्ञान (90 प्रश्न), रसायन (45) व भौतिकी (45)।',
      },
      officialUrl: 'https://neet.nta.nic.in',
      officialLabel: 'neet.nta.nic.in',
    },
    modulePairs: [
      ['NCERT Diversity in Living World & Classification', 'NCERT जीव जगत में विविधता एवं वर्गीकरण'],
      ['Structural Organization & Cell Biology', 'कोशिका विज्ञान एवं ऊतक संरचना'],
      ['Plant Physiology & Photosynthesis Cycles', 'पादप कार्यिकी एवं प्रकाश संश्लेषण'],
      ['Human Physiology: Neural, Endocrine & Renal', 'मानव कार्यिकी: तंत्रिका, अंतःस्रावी व उत्सर्जन'],
      ['Genetics, Biotechnology & Human Welfare', 'आनुवंशिकी एवं जैव प्रौद्योगिकी'],
      ['Ecology, Ecosystems & Environmental Issues', 'पारिस्थितिकी एवं पर्यावरण'],
      ['Physical Chemistry: Mole, Equilibrium & Thermo', 'भौतिक रसायन: मोल, साम्य व ऊष्मागतिकी'],
      ['Organic & Inorganic NCERT Reactions', 'कार्बनिक व अकार्बनिक NCERT अभिक्रियाएं'],
      ['NEET Physics: Mechanics, Electrostatics & Optics', 'NEET भौतिकी: यांत्रिकी, स्थिरवैद्युतिकी व प्रकाशिकी'],
      ['720-Mark OMR Strategy & Speed PYQ Drill', '720-अंक OMR रणनीति एवं त्वरित PYQ अभ्यास'],
    ],
    trickEn: 'NEET Marking: +4 Correct, −1 Wrong; Biology alone is 360/720 (50% of exam).',
    trickHi: 'NEET अंकन: +4 सही, −1 गलत; अकेले जीवविज्ञान में 360/720 (50%) अंक होते हैं।',
  },
  {
    id: 'career-ca',
    category: 'career',
    enTitle: 'CA (Chartered Accountant)',
    hiTitle: 'CA (चार्टर्ड अकाउंटेंट)',
    enStream: 'ICAI · Accounting, Business Laws, Quant, Economics',
    hiStream: 'ICAI · लेखांकन, व्यापारिक कानून, गणित, अर्थशास्त्र',
    keywords: ['ca', 'chartered accountant', 'icai', 'ca foundation', 'tax'],
    playlistTopic: 'CA Foundation Accounting Business Laws',
    enTeacher: 'ICAI Scholar Circle',
    hiTeacher: 'CA हिंदी एवं द्विभाषी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.ca,
    roadmap: {
      ladder: {
        en: [
          '1. CA Foundation (4 Papers after Class 12) or Direct Entry after Graduation',
          '2. CA Intermediate (Groups I & II) + 2 Years Articleship',
          '3. CA Final → Chartered Accountant Membership (ICAI)',
        ],
        hi: [
          '1. CA फाउंडेशन (12वीं के बाद) या स्नातक के बाद डायरेक्ट एंट्री',
          '2. CA इंटरमीडिएट (ग्रुप I व II) + 2 वर्ष आर्टिकलशिप',
          '3. CA फाइनल पास → चार्टर्ड अकाउंटेंट (ICAI सदस्यता)',
        ],
      },
      eligibility: {
        en: 'No Age Limit · Class 12 passed for CA Foundation; Graduate (55%/60%) for Direct Inter.',
        hi: 'कोई आयु सीमा नहीं · CA फाउंडेशन हेतु 12वीं पास; डायरेक्ट इंटर हेतु स्नातक (55%/60%)।',
      },
      syllabusSummary: {
        en: 'Accounting, Business Laws, Quantitative Aptitude & Business Economics.',
        hi: 'लेखांकन, व्यापारिक कानून, मात्रात्मक योग्यता एवं व्यावसायिक अर्थशास्त्र।',
      },
      officialUrl: 'https://www.icai.org',
      officialLabel: 'icai.org',
    },
    modulePairs: [
      ['Accounting Standards, Ledger & Trial Balance', 'लेखांकन मानक, खाता बही व तलपट'],
      ['BRS, Depreciation & Rectification of Errors', 'बैंक समाधान विवरण, मूल्यह्रास व अशुद्धि सुधार'],
      ['Final Accounts, Consignment & Partnerships', 'अंतिम खाते एवं साझेदारी लेखांकन'],
      ['Company Accounts & Cash Flow Statements', 'कंपनी खाते एवं रोकड़ प्रवाह विवरण'],
      ['Indian Contract Act, 1872 (All Sections)', 'भारतीय संविदा अधिनियम 1872'],
      ['Sale of Goods Act 1930 & Partnership Act 1932', 'माल विक्रय अधिनियम 1930 व साझेदारी कानून'],
      ['Companies Act 2013 & LLP Basics', 'कंपनी अधिनियम 2013 एवं LLP'],
      ['Quant: Time Value of Money & Permutations', 'गणित: मुद्रा का समय मूल्य एवं क्रमचय'],
      ['Statistics: Correlation, Regression & Index Nos', 'सांख्यिकी: सहसंबंध एवं सूचकांक'],
      ['Business Economics, GST Basics & ICAI Mock', 'व्यावसायिक अर्थशास्त्र, GST व ICAI मॉक टेस्ट'],
    ],
    trickEn: 'ICAI Rule: Minimum 40% in EACH paper AND 50% aggregate overall to pass.',
    trickHi: 'ICAI उत्तीर्ण नियम: प्रत्येक पेपर में 40% तथा कुल मिलाकर 50% अंक अनिवार्य हैं।',
  },
  // ==================== NEW SELECTABLE CATEGORIES ====================
  {
    id: 'mba-core',
    category: 'mba',
    enTitle: 'MBA Core (CAT / CMAT / Finance & Marketing)',
    hiTitle: 'MBA कोर (CAT / CMAT / फाइनेंस व मार्केटिंग)',
    enStream: 'Quant · DILR · VARC · Corporate Finance · Marketing Mix',
    hiStream: 'क्वांट · DILR · VARC · कॉर्पोरेट फाइनेंस · मार्केटिंग',
    keywords: ['mba', 'cat', 'cmat', 'xat', 'finance', 'marketing', 'hr', 'management'],
    playlistTopic: 'MBA CAT Quant DILR Marketing Management',
    enTeacher: 'IIM & MBA Prep Academy',
    hiTeacher: 'MBA प्रवेश व प्रबंधन गुरुकुल',
    videoIds: VERIFIED_STREAM_VIDEOS.commerce,
    roadmap: {
      ladder: {
        en: [
          '1. Graduate in any stream (50%+ marks; 45% Reserved)',
          '2. Crack CAT / XAT / CMAT / SNAP + GD-PI / WAT rounds',
          '3. Join IIMs / FMS / XLRI / Top B-Schools → Finance, Consulting & PM Roles',
        ],
        hi: [
          '1. किसी भी विषय में स्नातक (50% अंक; आरक्षित 45%)',
          '2. CAT / XAT / CMAT / SNAP + GD-PI / WAT पास करें',
          '3. IIM / FMS / शीर्ष B-स्कूल में MBA → फाइनेंस, कंसल्टिंग व मैनेजमेंट',
        ],
      },
      eligibility: {
        en: 'No upper age limit · Bachelor degree (min 50% Gen / 45% SC-ST-PwD) or final-year student.',
        hi: 'कोई अधिकतम आयु सीमा नहीं · स्नातक (50% सामान्य / 45% आरक्षित) या अंतिम वर्ष छात्र।',
      },
      syllabusSummary: {
        en: 'CAT Quant, DILR, VARC plus Core MBA Subjects: Financial Accounting, Marketing 4Ps, OB & Operations.',
        hi: 'CAT क्वांट, DILR, VARC तथा MBA विषय: वित्तीय लेखांकन, मार्केटिंग 4Ps, HR व ऑपरेशंस।',
      },
      officialUrl: 'https://iimcat.ac.in',
      officialLabel: 'iimcat.ac.in',
    },
    modulePairs: [
      ['CAT Quant: Arithmetic, Ratios & Mixtures', 'CAT क्वांट: अंकगणित, अनुपात व मिश्रण'],
      ['CAT Quant: Algebra, Logarithms & Functions', 'CAT क्वांट: बीजगणित, लघुगणक व फलन'],
      ['Data Interpretation & Logical Reasoning (DILR)', 'डेटा व्याख्या एवं तार्किक तर्कशक्ति (DILR)'],
      ['VARC: Reading Comprehension & Para-jumbles', 'VARC: गद्यांश बोध व वाक्य क्रम'],
      ['Financial Accounting, Balance Sheet & P&L', 'वित्तीय लेखांकन, बैलेंस शीट व लाभ-हानि'],
      ['Corporate Finance: NPV, IRR & Cost of Capital', 'कॉर्पोरेट फाइनेंस: NPV, IRR व पूंजी लागत'],
      ['Marketing Management: STP, 4Ps & Brand Equity', 'मार्केटिंग प्रबंधन: STP, 4Ps व ब्रांड रणनीति'],
      ['Organizational Behaviour & HR Leadership', 'संगठनात्मक व्यवहार एवं मानव संसाधन (HR)'],
      ['Operations, Supply Chain & Six Sigma Basics', 'ऑपरेशंस, सप्लाई चेन एवं सिक्स सिग्मा'],
      ['GD-PI, WAT & Case Interview Mastery', 'GD-PI, WAT एवं केस इंटरव्यू अभ्यास'],
    ],
    trickEn: 'In CAT, 85–90% accuracy on fewer carefully chosen DILR sets beats blind attempts.',
    trickHi: 'CAT में गलत अनुमान से बचें; सही DILR सेट चुनकर 90% सटीकता से 99%ile संभव है।',
  },
  {
    id: 'mba-analytics',
    category: 'mba',
    enTitle: 'MBA Business Analytics & Consulting',
    hiTitle: 'MBA बिज़नेस एनालिटिक्स एवं कंसल्टिंग',
    enStream: 'Excel · Power BI · Statistics · Strategy Frameworks',
    hiStream: 'Excel · Power BI · सांख्यिकी · रणनीति फ्रेमवर्क',
    keywords: ['mba analytics', 'business analytics', 'consulting', 'strategy', 'case study'],
    playlistTopic: 'MBA Business Analytics Strategy Case Study',
    enTeacher: 'Management Analytics Lab',
    hiTeacher: 'बिज़नेस एनालिटिक्स हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.data_analyst,
    roadmap: {
      ladder: {
        en: [
          '1. Master Excel, SQL, Statistics & Business KPIs',
          '2. Practice MECE, Porter 5 Forces & Profitability Case Frameworks',
          '3. Target Product Manager, Strategy Consultant & BA roles',
        ],
        hi: [
          '1. Excel, SQL, सांख्यिकी और बिज़नेस KPI समझें',
          '2. MECE, पोर्टर 5-फोर्स व प्रॉफिटेबिलिटी केस फ्रेमवर्क हल करें',
          '3. प्रोडक्ट मैनेजर व बिज़नेस कंसल्टेंट भूमिकाएं पाएं',
        ],
      },
      eligibility: {
        en: 'Graduates (BTech/BBA/BCom/BSc) with strong analytical & communication skills.',
        hi: 'स्नातक (BTech/BBA/BCom/BSc) मजबूत विश्लेषणात्मक कौशल के साथ।',
      },
      syllabusSummary: {
        en: 'Descriptive/Inferential Stats, SQL/BI Dashboards, A/B Testing, Pricing & Guesstimates.',
        hi: 'सांख्यिकी, SQL/BI डैशबोर्ड, A/B टेस्टिंग, मूल्य निर्धारण एवं गेस्टीमेट्स।',
      },
      officialUrl: 'https://cmat.nta.nic.in',
      officialLabel: 'cmat.nta.nic.in',
    },
    modulePairs: [
      ['Business Statistics, Probability & Distributions', 'बिज़नेस सांख्यिकी व प्रायिकता वितरण'],
      ['Advanced Excel: Pivot, XLOOKUP & Modeling', 'एडवांस्ड Excel: पिवट, XLOOKUP व मॉडलिंग'],
      ['SQL for Business Decision Making', 'बिज़नेस निर्णयों के लिए SQL क्वेरी'],
      ['Power BI / Tableau Executive Dashboards', 'Power BI / Tableau डैशबोर्ड निर्माण'],
      ['A/B Testing & Hypothesis Testing in Marketing', 'मार्केटिंग में A/B टेस्टिंग व परिकल्पना परीक्षण'],
      ['Porter 5 Forces, SWOT & BCG Growth Matrix', 'पोर्टर 5-फोर्स, SWOT व BCG मैट्रिक्स'],
      ['Consulting Guesstimates & Market Sizing', 'कंसल्टिंग गेस्टीमेट्स एवं मार्केट साइजिंग'],
      ['Profitability & Market Entry Case Studies', 'लाभप्रदता एवं मार्केट एंट्री केस स्टडी'],
      ['Product Metrics: CAC, LTV, Retention & Churn', 'प्रोडक्ट मेट्रिक्स: CAC, LTV व रिटेंशन'],
      ['Executive Storytelling & Placement Case Mock', 'प्रेजेंटेशन कौशल एवं केस मॉक इंटरव्यू'],
    ],
    trickEn: 'Use MECE (Mutually Exclusive, Collectively Exhaustive) to break any business problem cleanly.',
    trickHi: 'हर बिज़नेस केस को MECE नियम से छोटे-छोटे स्वतंत्र भागों में बांटकर हल करें।',
  },
  {
    id: 'bca-fullstack',
    category: 'bca',
    enTitle: 'BCA Core CS (C, Java, DBMS & Web Dev)',
    hiTitle: 'BCA कोर कंप्यूटर विज्ञान (C, Java, DBMS व वेब देव)',
    enStream: '3-Year UG CS · Programming · DBMS · OS · Web',
    hiStream: '3-वर्षीय स्नातक CS · प्रोग्रामिंग · DBMS · OS · वेब',
    keywords: ['bca', 'bachelor of computer applications', 'c language', 'java', 'dbms', 'web'],
    playlistTopic: 'BCA C Programming Java DBMS Web Development',
    enTeacher: 'BCA Semester & Tech Hub',
    hiTeacher: 'BCA हिंदी सेमेस्टर व कोडिंग बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_cse,
    roadmap: {
      ladder: {
        en: [
          '1. Class 12 (any stream; Maths/CS preferred) → BCA via CUET UG / IPU / Univ test',
          '2. Master C, Java/Python, SQL/DBMS, DSA & Web Projects across 6 Semesters',
          '3. Appear for NIMCET (NIT MCA), CUET PG, or Off-Campus Software Placements',
        ],
        hi: [
          '1. कक्षा 12 पास → CUET UG / विश्वविद्यालय प्रवेश द्वारा BCA में दाखिला',
          '2. 6 सेमेस्टर में C, Java/Python, SQL/DBMS, DSA व वेब प्रोजेक्ट पूरे करें',
          '3. NIMCET (NIT MCA), CUET PG या सॉफ्टवेयर कंपनी प्लेसमेंट पाएं',
        ],
      },
      eligibility: {
        en: 'Class 12 passed with minimum 45–50% marks (Mathematics/Computer Science preferred in top colleges).',
        hi: 'कक्षा 12 न्यूनतम 45–50% अंकों के साथ उत्तीर्ण (शीर्ष कॉलेजों में गणित/CS वांछित)।',
      },
      syllabusSummary: {
        en: 'C Programming, OOP with Java/C++, Data Structures, DBMS & SQL, Operating Systems, Web Dev (HTML/CSS/JS).',
        hi: 'C प्रोग्रामिंग, Java/C++ OOP, डेटा स्ट्रक्चर, DBMS व SQL, ऑपरेटिंग सिस्टम व वेब डेवलपमेंट।',
      },
      officialUrl: 'https://nimcet.admissions.nic.in',
      officialLabel: 'nimcet.admissions.nic.in',
    },
    modulePairs: [
      ['C Programming: Pointers, Arrays & Structures', 'C प्रोग्रामिंग: पॉइंटर्स, ऐरे व स्ट्रक्चर'],
      ['OOP Concepts with Java / C++ (Classes & Inheritance)', 'Java / C++ के साथ OOP सिद्धांत'],
      ['Data Structures: Linked Lists, Stacks & Queues', 'डेटा स्ट्रक्चर: लिंक्ड लिस्ट, स्टैक व क्यू'],
      ['DBMS, ER Diagrams, Normalization & SQL Joins', 'DBMS, ER आरेख, नॉर्मलाइज़ेशन व SQL'],
      ['Operating Systems: CPU Scheduling & Deadlocks', 'ऑपरेटिंग सिस्टम: शेड्यूलिंग व डेडलॉक'],
      ['Computer Networks: OSI Model, TCP/IP & DNS', 'कंप्यूटर नेटवर्क: OSI, TCP/IP व DNS'],
      ['HTML5, Modern CSS3 & Responsive Design', 'HTML5, आधुनिक CSS3 व रिस्पॉन्सिव डिज़ाइन'],
      ['JavaScript ES6+, DOM & Async Fetch APIs', 'JavaScript ES6+, DOM व Fetch API'],
      ['Python & Basics of Data Analytics', 'Python एवं डेटा एनालिटिक्स के मूल सिद्धांत'],
      ['BCA Major Project + NIMCET / IT Placement Prep', 'BCA प्रोजेक्ट एवं NIMCET / IT प्लेसमेंट तैयारी'],
    ],
    trickEn: 'Write at least 20 lines of C/SQL/JS code daily and maintain a GitHub portfolio from Sem 2.',
    trickHi: 'रोज़ाना कम से कम 20 लाइन कोड लिखें और सेमेस्टर-2 से GitHub प्रोजेक्ट पोर्टफोलियो बनाएं।',
  },
  {
    id: 'mtech-cse-core',
    category: 'mtech_cse',
    enTitle: 'M.Tech CSE (GATE CS, Algorithms & AI)',
    hiTitle: 'M.Tech CSE (GATE CS, एल्गोरिदम एवं AI)',
    enStream: 'IISc / IITs / IIIT-H · Algorithms · OS · Compiler · AI',
    hiStream: 'IISc / IITs / IIIT-H · एल्गोरिदम · OS · कंपाइलर · AI',
    keywords: ['mtech', 'm.tech cse', 'mtech cse', 'gate cs', 'pgee', 'algorithms', 'ai'],
    playlistTopic: 'MTech CSE GATE Algorithms Operating Systems Distributed',
    enTeacher: 'IIT & GATE CS Research Guild',
    hiTeacher: 'M.Tech CSE और GATE हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.gate,
    roadmap: {
      ladder: {
        en: [
          '1. Target GATE CS/DA (65–75+ marks for Old IITs/IISc) or IIIT-H PGEE / CUET PG',
          '2. Apply via COAP (IITs) & CCMT (NITs) — unlock ₹12,400/month AICTE GATE Stipend',
          '3. Specialize in AI/ML, Systems, or Security → 25–45 LPA Tech Research & SDE Roles',
        ],
        hi: [
          '1. GATE CS/DA (शीर्ष IIT/IISc हेतु 65–75+ अंक) या IIIT-H PGEE / CUET PG दें',
          '2. COAP (IITs) व CCMT (NITs) काउंसलिंग भरें — ₹12,400/माह GATE स्टाइपेंड पाएं',
          '3. AI/ML या सिस्टम्स में विशेषज्ञता के साथ शीर्ष टेक प्लेसमेंट हासिल करें',
        ],
      },
      eligibility: {
        en: 'B.E./B.Tech in CSE/IT/ECE or MCA/M.Sc CS (60%+ / 6.5 CGPA) + Valid GATE / PGEE / CUET PG.',
        hi: 'BTech (CSE/IT/ECE) या MCA/M.Sc CS (60%+ अंक) + वैध GATE / PGEE / CUET PG स्कोर।',
      },
      syllabusSummary: {
        en: 'Advanced Algorithms, Operating Systems, Distributed Computing, Compilers, DBMS Internals & Machine Learning.',
        hi: 'एडवांस्ड एल्गोरिदम, ऑपरेटिंग सिस्टम, डिस्ट्रीब्यूटेड सिस्टम, कंपाइलर व मशीन लर्निंग।',
      },
      officialUrl: 'https://gate2027.iitk.ac.in',
      officialLabel: 'gate2027.iitk.ac.in',
    },
    modulePairs: [
      ['Discrete Maths, Graph Theory & Probability', 'डिस्क्रीट गणित, ग्राफ सिद्धांत व प्रायिकता'],
      ['Advanced Algorithms: DP, Greedy & NP-Completeness', 'एडवांस्ड एल्गोरिदम: DP, ग्रीडी व NP-पूर्णता'],
      ['Operating Systems: Virtual Memory & Concurrency', 'OS: वर्चुअल मेमोरी व कॉन्करेंसी'],
      ['Computer Architecture & Pipelining Hazards', 'कंप्यूटर आर्किटेक्चर व पाइपलाइनिंग'],
      ['DBMS Internals: B+ Trees, Indexing & Transactions', 'DBMS आंतरिक संरचना: B+ ट्री व ट्रांज़ैक्शन'],
      ['Theory of Computation & Compiler Design', 'TOC एवं कंपाइलर डिज़ाइन (Parsing/AST)'],
      ['Distributed Systems: Consensus, Raft & CAP Theorem', 'डिस्ट्रीब्यूटेड सिस्टम: Raft व CAP प्रमेय'],
      ['Computer Networks: Congestion Control & Routing', 'कंप्यूटर नेटवर्क: राउटिंग व कंजेशन कंट्रोल'],
      ['Deep Learning, Transformers & NLP Research', 'डीप लर्निंग, ट्रांसफॉर्मर व NLP रिसर्च'],
      ['COAP / CCMT / IIIT-H PGEE Strategy & Stipend Rules', 'COAP / CCMT काउंसलिंग व ₹12,400 स्टाइपेंड नियम'],
    ],
    trickEn: 'GATE CS + Algorithms + OS + DBMS alone carry ~55% weightage—lock these first.',
    trickHi: 'GATE CS में एल्गोरिदम, OS, DBMS और डिस्क्रीट मैथ्स मिलाकर ~55% अंक आते हैं।',
  },
  {
    id: 'msc-physics-maths',
    category: 'msc',
    enTitle: 'M.Sc Physics & Applied Mathematics',
    hiTitle: 'M.Sc भौतिकी एवं अनुप्रयुक्त गणित',
    enStream: 'IIT JAM / CSIR NET · Quantum · Statistical · Real Analysis',
    hiStream: 'IIT JAM / CSIR NET · क्वांटम · सांख्यिकी · रियल एनालिसिस',
    keywords: ['msc', 'm.sc', 'msc physics', 'msc maths', 'iit jam', 'csir net'],
    playlistTopic: 'MSc Physics Quantum Mechanics Real Analysis IIT JAM',
    enTeacher: 'IIT JAM & CSIR Scholars',
    hiTeacher: 'M.Sc एवं CSIR NET हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.class12_pcm,
    roadmap: {
      ladder: {
        en: [
          '1. B.Sc (PCM/Maths/Physics) with 55%+ marks',
          '2. Crack IIT JAM or CUET PG for M.Sc at IITs, NITs, DU, BHU, JNU',
          '3. Qualify CSIR NET / GATE → PhD Research Fellowship (₹37k–₹42k JRF/SRF) or Teaching',
        ],
        hi: [
          '1. B.Sc (55%+ अंकों सहित) उत्तीर्ण करें',
          '2. IITs, DU, BHU, JNU में M.Sc के लिए IIT JAM या CUET PG पास करें',
          '3. CSIR NET / GATE पास कर PhD JRF (₹37k–₹42k फेलोशिप) या प्रोफेसर बनें',
        ],
      },
      eligibility: {
        en: 'B.Sc / Bachelor degree with relevant Physics/Maths subjects (min 55% Gen / 50% Reserved).',
        hi: 'संबंधित विषय (भौतिकी/गणित) में B.Sc न्यूनतम 55% (सामान्य) / 50% (आरक्षित) अंकों सहित।',
      },
      syllabusSummary: {
        en: 'Classical & Quantum Mechanics, Electrodynamics, Real & Complex Analysis, Linear Algebra & Differential Equations.',
        hi: 'क्वांटम व चिरसम्मत यांत्रिकी, विद्युतगतिकी, रियल एनालिसिस व लीनियर अल्जेब्रा।',
      },
      officialUrl: 'https://jam2026.iitb.ac.in',
      officialLabel: 'IIT JAM Official',
    },
    modulePairs: [
      ['Classical Mechanics: Lagrangian & Hamiltonian', 'चिरसम्मत यांत्रिकी: लैग्रेंजियन व हैमिल्टोनियन'],
      ['Quantum Mechanics: Schrodinger & Perturbation', 'क्वांटम यांत्रिकी: श्रोडिंगर समीकरण'],
      ['Electrodynamics & Maxwell Equations', 'विद्युतगतिकी एवं मैक्सवेल समीकरण'],
      ['Statistical Mechanics & Thermodynamics', 'सांख्यिकीय यांत्रिकी एवं ऊष्मागतिकी'],
      ['Real Analysis: Sequences, Series & Continuity', 'रियल एनालिसिस: अनुक्रम, श्रेणी व सांतत्य'],
      ['Linear Algebra: Vector Spaces & Eigenvalues', 'लीनियर अल्जेब्रा: सदिश समष्टि व आइगेनमान'],
      ['Complex Analysis & Cauchy Residue Theorem', 'कॉम्प्लेक्स एनालिसिस व कॉशी प्रमेय'],
      ['Ordinary & Partial Differential Equations', 'साधारण व आंशिक अवकल समीकरण'],
      ['Solid State Physics & Nuclear Spectroscopy', 'ठोस अवस्था भौतिकी व नाभिकीय स्पेक्ट्रोस्कोपी'],
      ['IIT JAM, CUET PG & CSIR NET JRF Mock Drill', 'IIT JAM, CUET PG व CSIR NET अभ्यास'],
    ],
    trickEn: 'Master Linear Algebra & Quantum Operators—they overlap directly across JAM, CUET PG & GATE.',
    trickHi: 'लीनियर अल्जेब्रा और क्वांटम ऑपरेटर्स पक्के करें—ये JAM, CUET PG व CSIR NET तीनों में आते हैं।',
  },
  {
    id: 'msc-chem-cs',
    category: 'msc',
    enTitle: 'M.Sc Chemistry & Computer Science',
    hiTitle: 'M.Sc रसायन विज्ञान एवं कंप्यूटर साइंस',
    enStream: 'Organic/Physical Chem · Scientific Computing · ML',
    hiStream: 'कार्बनिक/भौतिक रसायन · कंप्यूटिंग · मशीन लर्निंग',
    keywords: ['msc chemistry', 'msc cs', 'msc computer science', 'organic chemistry'],
    playlistTopic: 'MSc Chemistry Computer Science IIT JAM CUET PG',
    enTeacher: 'PG Science Mentors',
    hiTeacher: 'PG विज्ञान व रसायन हिंदी कक्षा',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_chem,
    roadmap: {
      ladder: {
        en: [
          '1. B.Sc Chemistry / Computer Science / B.Sc IT',
          '2. Appear in IIT JAM (CY) or CUET PG (SCQP08 / SCQP09)',
          '3. Enter R&D Pharma/Chemical Labs, Software R&D, or CSIR-NET Teaching',
        ],
        hi: [
          '1. B.Sc रसायन / कंप्यूटर विज्ञान उत्तीर्ण करें',
          '2. IIT JAM (CY) या CUET PG परीक्षा दें',
          '3. फार्मा/केमिकल R&D, सॉफ्टवेयर रिसर्च या शिक्षण क्षेत्र में करियर बनाएं',
        ],
      },
      eligibility: {
        en: 'B.Sc in relevant discipline with 55% aggregate.',
        hi: 'संबंधित विषय में B.Sc न्यूनतम 55% अंकों के साथ।',
      },
      syllabusSummary: {
        en: 'Stereochemistry, Pericyclic Reactions, Coordination Chem, Spectroscopy, Algorithms & Python Data Science.',
        hi: 'स्टीरियोकेमिस्ट्री, पेरीसाइक्लिक अभिक्रियाएं, उपसहसंयोजन रसायन, स्पेक्ट्रोस्कोपी व Python।',
      },
      officialUrl: 'https://pgcuet.samarth.ac.in',
      officialLabel: 'CUET PG Portal',
    },
    modulePairs: [
      ['Stereochemistry & Reaction Mechanisms', 'स्टीरियोकेमिस्ट्री व अभिक्रिया क्रियाविधि'],
      ['Pericyclic Reactions & Photochemistry', 'पेरीसाइक्लिक अभिक्रियाएं व प्रकाश रसायन'],
      ['Coordination Chemistry & Crystal Field Theory', 'उपसहसंयोजन रसायन व क्रिस्टल क्षेत्र सिद्धांत'],
      ['Chemical Kinetics & Quantum Chemistry', 'रासायनिक बलगतिकी व क्वांटम रसायन'],
      ['NMR, IR & Mass Spectroscopy Problem Solving', 'NMR, IR व मास स्पेक्ट्रोस्कोपी प्रश्न'],
      ['Algorithms & Complexity in Scientific Computing', 'वैज्ञानिक कंप्यूटिंग में एल्गोरिदम'],
      ['Relational Databases & Data Warehousing', 'रिलेशनल डेटाबेस व डेटा वेयरहाउसिंग'],
      ['Python & Statistical Modeling for Research', 'रिसर्च के लिए Python व सांख्यिकीय मॉडलिंग'],
      ['Machine Learning Foundations for M.Sc CS', 'M.Sc CS के लिए मशीन लर्निंग आधार'],
      ['CSIR NET & GATE PYQ Marathon Practice', 'CSIR NET व GATE PYQ मैराथन अभ्यास'],
    ],
    trickEn: 'In Spectroscopy MCQs, match IR functional group peaks first before counting NMR splitting.',
    trickHi: 'स्पेक्ट्रोस्कोपी प्रश्नों में पहले IR आवृत्ति से क्रियात्मक समूह पहचानें, फिर NMR देखें।',
  },
  {
    id: 'diploma-polytechnic-ee-me',
    category: 'diploma',
    enTitle: 'Diploma (Polytechnic) EE & Mechanical',
    hiTitle: 'डिप्लोमा (पॉलिटेक्निक) इलेक्ट्रिकल व मैकेनिकल',
    enStream: 'JEECUP / BTEUP · SSC JE · RRB JE · Loco Pilot',
    hiStream: 'JEECUP / BTEUP · SSC JE · RRB JE · लोको पायलट',
    keywords: ['diploma', 'polytechnic', 'jeecup', 'bteup', 'ssc je', 'rrb je'],
    playlistTopic: 'Polytechnic Diploma Electrical Mechanical SSC JE',
    enTeacher: 'Polytechnic JE Foundation',
    hiTeacher: 'पॉलिटेक्निक व JE हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_ee,
    roadmap: {
      ladder: {
        en: [
          '1. Class 10 (3-Year Diploma) or Class 12/ITI (2-Year Lateral Entry via JEECUP)',
          '2. Complete 6 BTEUP Semesters with Workshop & Industrial Training',
          '3. Crack SSC JE, RRB JE, UPPCL JE or BTech Lateral Entry (CUET/LEET)',
        ],
        hi: [
          '1. 10वीं के बाद (3-वर्षीय) या 12वीं/ITI के बाद (2-वर्षीय लैटरल) JEECUP से प्रवेश',
          '2. BTEUP के 6 सेमेस्टर व इंडस्ट्रियल ट्रेनिंग पूरी करें',
          '3. SSC JE, RRB JE, UPPCL JE या BTech लैटरल एंट्री परीक्षा दें',
        ],
      },
      eligibility: {
        en: 'Age 14+ yrs · Class 10 passed (35%+ marks) for Group A Polytechnic entrance (JEECUP).',
        hi: 'आयु 14+ वर्ष · ग्रुप A पॉलिटेक्निक (JEECUP) हेतु 10वीं कम से कम 35% अंकों से पास।',
      },
      syllabusSummary: {
        en: 'Applied Maths & Physics, Basic Electrical Machines, Transformers, Strength of Materials, Thermodynamics & Workshop.',
        hi: 'अनुप्रयुक्त गणित/भौतिकी, इलेक्ट्रिकल मशीन, ट्रांसफॉर्मर, SOM, ऊष्मागतिकी व वर्कशॉप।',
      },
      officialUrl: 'https://jeecup.admissions.nic.in',
      officialLabel: 'jeecup.admissions.nic.in',
    },
    modulePairs: [
      ['JEECUP Entrance: Applied Maths, Physics & Chem', 'JEECUP प्रवेश: अनुप्रयुक्त गणित, भौतिकी व रसायन'],
      ['Basic Electrical Engineering: KCL, KVL & AC Circuits', 'बेसिक इलेक्ट्रिकल: KCL, KVL व AC परिपथ'],
      ['Transformers, DC Machines & Induction Motors', 'ट्रांसफॉर्मर, DC मशीन व इंडक्शन मोटर'],
      ['Power Generation, Switchgear & Earthing', 'पावर जनरेशन, स्विचगियर व अर्थिंग'],
      ['Engineering Mechanics & Strength of Materials', 'इंजीनियरिंग मैकेनिक्स व पदार्थ सामर्थ्य (SOM)'],
      ['Thermodynamics Laws & IC Engines', 'ऊष्मागतिकी के नियम व IC इंजन'],
      ['Fluid Mechanics & Hydraulic Turbines', 'द्रव यांत्रिकी एवं हाइड्रोलिक टरबाइन'],
      ['Manufacturing: Lathe, Milling & Welding Processes', 'निर्माण तकनीक: लेथ, मिलिंग व वेल्डिंग'],
      ['Engineering Drawing & AutoCAD Basics', 'इंजीनियरिंग ड्राइंग व AutoCAD मूल बातें'],
      ['SSC JE & RRB JE Previous Year Technical Drill', 'SSC JE व RRB JE तकनीकी प्रश्न अभ्यास'],
    ],
    trickEn: 'Diploma students get direct 2nd-year BTech admission AND eligibility for all Govt JE posts.',
    trickHi: 'पॉलिटेक्निक के बाद सरकारी JE (SSC/RRB/UPPCL) भर्ती और सीधे BTech द्वितीय वर्ष में प्रवेश मिलता है।',
  },
  {
    id: 'diploma-polytechnic-ce-cse',
    category: 'diploma',
    enTitle: 'Diploma (Polytechnic) Civil & CSE',
    hiTitle: 'डिप्लोमा (पॉलिटेक्निक) सिविल व कंप्यूटर साइंस',
    enStream: 'BTEUP · Surveying · RCC · C/Python · Web Tech',
    hiStream: 'BTEUP · सर्वेक्षण · RCC · C/Python · वेब टेक्नोलॉजी',
    keywords: ['diploma civil', 'diploma cse', 'polytechnic civil', 'polytechnic computer'],
    playlistTopic: 'Polytechnic Civil Engineering Computer Science BTEUP',
    enTeacher: 'Civil & Diploma Coding Desk',
    hiTeacher: 'सिविल व डिप्लोमा CS हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_ce,
    roadmap: {
      ladder: {
        en: [
          '1. Enter via JEECUP / State Polytechnic Counselling',
          '2. Build Surveying/AutoCAD or Coding/DBMS practical mastery',
          '3. Target PWD/CPWD JE (Civil) or Junior Developer / BTech Lateral Entry',
        ],
        hi: [
          '1. JEECUP / राज्य पॉलिटेक्निक काउंसलिंग से प्रवेश लें',
          '2. सर्वेक्षण/AutoCAD या कोडिंग/DBMS में प्रैक्टिकल कौशल बढ़ाएं',
          '3. PWD/CPWD JE (सिविल) या जूनियर डेवलपर / BTech लैटरल एंट्री पाएं',
        ],
      },
      eligibility: {
        en: 'Class 10 passed (3-yr) or Class 12 PCM (2-yr lateral entry).',
        hi: '10वीं पास (3-वर्षीय) या 12वीं PCM (2-वर्षीय लैटरल एंट्री)।',
      },
      syllabusSummary: {
        en: 'Building Materials, Surveying, RCC/Concrete Tech, Soil Mechanics, C Programming, DBMS & Web Development.',
        hi: 'भवन सामग्री, सर्वेक्षण, RCC/कंक्रीट तकनीक, मृदा यांत्रिकी, C प्रोग्रामिंग व DBMS।',
      },
      officialUrl: 'https://bteup.ac.in',
      officialLabel: 'bteup.ac.in',
    },
    modulePairs: [
      ['Building Materials: Cement, Bricks & Concrete Mix', 'भवन निर्माण सामग्री: सीमेंट, ईंट व कंक्रीट'],
      ['Surveying: Chain, Compass, Levelling & Total Station', 'सर्वेक्षण: चेन, कंपास व लेवलिंग'],
      ['RCC Design: Beams, Columns & IS 456 Codes', 'RCC डिज़ाइन: बीम, कॉलम व IS 456 कोड'],
      ['Soil Mechanics & Highway Engineering', 'मृदा यांत्रिकी एवं राजमार्ग इंजीनियरिंग'],
      ['Estimating, Costing & Quantity Surveying', 'प्राक्कलन, लागत गणना व रेट एनालिसिस'],
      ['Diploma CSE: C Programming & Logic Building', 'डिप्लोमा CSE: C प्रोग्रामिंग व लॉजिक'],
      ['Data Structures & Algorithms Basics', 'डेटा स्ट्रक्चर व एल्गोरिदम आधार'],
      ['Database Management & SQL Queries', 'डेटाबेस प्रबंधन व SQL क्वेरी'],
      ['HTML, CSS, PHP / JavaScript Web Lab', 'HTML, CSS व JavaScript वेब लैब'],
      ['UPSSSC JE / SSC JE & BTech Lateral Prep', 'UPSSSC JE / SSC JE व BTech लैटरल तैयारी'],
    ],
    trickEn: 'Memorize IS 456 concrete grades (M15, M20, M25) & cement test values—asked in every JE exam.',
    trickHi: 'IS 456 कंक्रीट ग्रेड (M15, M20, M25) और सीमेंट परीक्षण मान याद रखें—हर JE परीक्षा में आते हैं।',
  },
  {
    id: 'iti-electrician-fitter',
    category: 'iti',
    enTitle: 'ITI Electrician & Fitter (NCVT / Railway ALP)',
    hiTitle: 'ITI इलेक्ट्रीशियन एवं फिटर (NCVT / रेलवे ALP)',
    enStream: 'NCVT CBT · Safety · Wiring · Tools · RRB ALP Tech',
    hiStream: 'NCVT CBT · सुरक्षा · वायरिंग · टूल्स · RRB ALP टेक',
    keywords: ['iti', 'iti electrician', 'iti fitter', 'ncvt', 'alp', 'technician'],
    playlistTopic: 'ITI Electrician Fitter Theory NCVT Railway ALP',
    enTeacher: 'NCVT ITI Trade Workshop',
    hiTeacher: 'ITI ट्रेड थ्योरी हिंदी पाठशाला',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_ee,
    roadmap: {
      ladder: {
        en: [
          '1. Class 10 passed → 2-Year NCVT ITI (Electrician / Fitter)',
          '2. Pass NCVT AITT Trade Theory + Practical + Employability Skills',
          '3. Join Railway ALP/Technician, UPPCL TG-2, DRDO, ISRO or Apprenticeship',
        ],
        hi: [
          '1. 10वीं पास → 2-वर्षीय NCVT ITI (इलेक्ट्रीशियन / फिटर)',
          '2. NCVT AITT ट्रेड थ्योरी, प्रैक्टिकल व एम्प्लॉयबिलिटी स्किल्स पास करें',
          '3. रेलवे ALP/टेक्नीशियन, UPPCL TG-2, DRDO, ISRO या अप्रेंटिसशिप पाएं',
        ],
      },
      eligibility: {
        en: 'Age 14–40 yrs · Class 10 passed with Science & Mathematics.',
        hi: 'आयु 14–40 वर्ष · विज्ञान व गणित के साथ 10वीं उत्तीर्ण।',
      },
      syllabusSummary: {
        en: 'Trade Safety & Tools, Ohm Law, House Wiring, Motors/Alternators, Marking/Filing/Lathe & Workshop Calculation.',
        hi: 'सुरक्षा नियम व औजार, ओम का नियम, वायरिंग, मोटर, फाइलिंग/लेथ व वर्कशॉप कैलकुलेशन।',
      },
      officialUrl: 'https://www.ncvtmis.gov.in',
      officialLabel: 'ncvtmis.gov.in',
    },
    modulePairs: [
      ['Safety Signs, Fire Extinguishers & First Aid', 'सुरक्षा संकेत, अग्निशामक एवं प्राथमिक उपचार'],
      ['Hand Tools, Marking, Chisels & Measuring Gauges', 'हस्त औजार, मार्किंग, छेनी व मापक यंत्र'],
      ['DC Fundamentals: Ohm Law, Resistance & Series/Parallel', 'DC सिद्धांत: ओम का नियम व प्रतिरोध संयोजन'],
      ['Domestic Wiring, MCB, ELCB & Earthing Standards', 'घरेलू वायरिंग, MCB, ELCB व अर्थिंग नियम'],
      ['Cells, Batteries, Soldering & Magnetism', 'सेल, बैटरी, सोल्डरिंग एवं चुंबकत्व'],
      ['Single-Phase & Three-Phase AC Motors & Starters', 'सिंगल-फेज व 3-फेज मोटर तथा स्टार्टर'],
      ['Fitter Trade: Files, Hacksaw, Drilling & Threading', 'फिटर ट्रेड: रेती, हैक्सॉ, ड्रिलिंग व चूड़ी काटना'],
      ['Lathe Machine, Limit-Fit-Tolerance & Heat Treatment', 'लेथ मशीन, लिमिट-फिट-टॉलरेंस व ऊष्मा उपचार'],
      ['Workshop Calculation, Science & Engineering Drawing', 'वर्कशॉप गणना, विज्ञान एवं इंजीनियरिंग ड्राइंग'],
      ['NCVT Bharat Skills / Railway ALP CBT-2 PYQs', 'NCVT भारत स्किल्स व रेलवे ALP CBT-2 अभ्यास'],
    ],
    trickEn: 'NCVT CBT repeats official NIMI / Bharat Skills question bank diagrams heavily—revise symbols daily.',
    trickHi: 'NCVT परीक्षा और UPPCL TG-2 में NIMI / भारत स्किल्स के आरेख व सुरक्षा चिह्न सीधे दोहराए जाते हैं।',
  },
  {
    id: 'iti-copa-welder',
    category: 'iti',
    enTitle: 'ITI COPA & Welder Trade (NCVT 1-Year)',
    hiTitle: 'ITI COPA एवं वेल्डर ट्रेड (NCVT 1-वर्षीय)',
    enStream: 'Computer Operator · MS Office · Networking · Welding',
    hiStream: 'कंप्यूटर ऑपरेटर · MS ऑफिस · नेटवर्किंग · वेल्डिंग',
    keywords: ['iti copa', 'copa', 'iti welder', 'computer operator', 'ncvt copa'],
    playlistTopic: 'ITI COPA Theory MS Office Employability Skills NCVT',
    enTeacher: 'ITI Digital & Skill Academy',
    hiTeacher: 'ITI COPA एवं कौशल हिंदी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.btech_it,
    roadmap: {
      ladder: {
        en: [
          '1. Class 10 passed → 1-Year NCVT COPA or Welder Trade',
          '2. Clear NCVT Practical + Computer/Trade CBT Exam',
          '3. Apply for Govt Data Entry, Apprentice (Railways/BHEL/ONGC) & Clerical Jobs',
        ],
        hi: [
          '1. 10वीं पास → 1-वर्षीय NCVT COPA या वेल्डर ट्रेड',
          '2. NCVT प्रैक्टिकल एवं CBT परीक्षा उत्तीर्ण करें',
          '3. रेलवे/BHEL/ONGC अप्रेंटिसशिप, डेटा एंट्री व सरकारी क्लर्क पदों पर आवेदन करें',
        ],
      },
      eligibility: {
        en: 'Age 14+ yrs · Class 10 passed (Class 8/10 for Welder).',
        hi: 'आयु 14+ वर्ष · 10वीं उत्तीर्ण (वेल्डर हेतु 8वीं/10वीं पास)।',
      },
      syllabusSummary: {
        en: 'Computer Hardware, Windows/Linux, MS Word/Excel/PowerPoint, Tally, HTML/JS, Cyber Safety & Employability Skills.',
        hi: 'कंप्यूटर हार्डवेयर, Windows/Linux, MS Word/Excel/PowerPoint, Tally, HTML व साइबर सुरक्षा।',
      },
      officialUrl: 'https://skillindiadigital.gov.in',
      officialLabel: 'skillindiadigital.gov.in',
    },
    modulePairs: [
      ['Computer Hardware, BIOS, OS & Memory Units', 'कंप्यूटर हार्डवेयर, BIOS, OS व मेमोरी इकाई'],
      ['MS Word: Formatting, Mail Merge & Shortcuts', 'MS Word: फॉर्मेटिंग, मेल मर्ज व शॉर्टकट की'],
      ['MS Excel: Formulas, VLOOKUP, Charts & Pivot', 'MS Excel: सूत्र, VLOOKUP, चार्ट व पिवट'],
      ['PowerPoint Presentations & Cloud Collaboration', 'पावरपॉइंट प्रेजेंटेशन एवं क्लाउड टूल्स'],
      ['DBMS Basics (MS Access / SQL Tables)', 'DBMS आधार एवं SQL टेबल प्रबंधन'],
      ['Networking, IP Addressing, LAN & Cyber Security', 'नेटवर्किंग, IP एड्रेस, LAN व साइबर सुरक्षा'],
      ['HTML, CSS & Basic JavaScript Scripting', 'HTML, CSS एवं बेसिक JavaScript'],
      ['E-Commerce, Tally Accounting & GST Billing', 'ई-कॉमर्स, टैली अकाउंटिंग व GST बिलिंग'],
      ['Welder Safety, Arc & Gas Welding Basics', 'वेल्डिंग सुरक्षा, आर्क व गैस वेल्डिंग नियम'],
      ['Employability Skills & NCVT CBT Mock Exam', 'एम्प्लॉयबिलिटी स्किल्स व NCVT CBT मॉक'],
    ],
    trickEn: 'Master Ctrl/Alt keyboard shortcuts & Excel functions—they make up 30% of COPA CBT questions.',
    trickHi: 'MS Office शॉर्टकट कुंजियाँ और Excel फंक्शन पक्के करें—COPA में 30% प्रश्न इन्हीं से आते हैं।',
  },
  {
    id: 'cuet-ug-general',
    category: 'cuet_ug',
    enTitle: 'CUET UG (General Test, Languages & Domain)',
    hiTitle: 'CUET UG (जनरल टेस्ट, भाषा एवं डोमेन विषय)',
    enStream: 'DU · BHU · JNU · AU · NCERT Class 12 Domain',
    hiStream: 'DU · BHU · JNU · AU · NCERT कक्षा 12 डोमेन',
    keywords: ['cuet', 'cuet ug', 'delhi university', 'bhu', 'general test', 'cuet 2027'],
    playlistTopic: 'CUET UG General Test English Domain NCERT',
    enTeacher: 'Central Univ CUET Squad',
    hiTeacher: 'CUET UG हिंदी एवं द्विभाषी बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.ssc,
    roadmap: {
      ladder: {
        en: [
          '1. Class 12 Board + NCERT Line-by-Line Domain Revision',
          '2. Appear in NTA CUET UG (Language + 3–4 Domain Subjects + General Test)',
          '3. Apply via DU CSAS / BHU / Central University Merit Counselling',
        ],
        hi: [
          '1. कक्षा 12 बोर्ड के साथ NCERT डोमेन विषय लाइन-दर-लाइन तैयार करें',
          '2. NTA CUET UG (भाषा + डोमेन विषय + जनरल टेस्ट) परीक्षा दें',
          '3. DU CSAS / BHU / केंद्रीय विश्वविद्यालय काउंसलिंग द्वारा प्रवेश पाएं',
        ],
      },
      eligibility: {
        en: 'No age limit · Class 12 passed or appearing from a recognized board.',
        hi: 'कोई आयु सीमा नहीं · मान्यता प्राप्त बोर्ड से कक्षा 12 उत्तीर्ण या अध्ययनरत।',
      },
      syllabusSummary: {
        en: 'Section I (Reading Comp & Grammar), Section II (Class 12 NCERT Only Domains), Section III (GK, Quant & Reasoning).',
        hi: 'सेक्शन I (भाषा/व्याकरण), सेक्शन II (कक्षा 12 NCERT डोमेन), सेक्शन III (GK, गणित व रीजनिंग)।',
      },
      officialUrl: 'https://cuet.nta.nic.in',
      officialLabel: 'cuet.nta.nic.in',
    },
    modulePairs: [
      ['CUET Language: Reading Comprehension & Inference', 'भाषा खंड: अपठित गद्यांश एवं बोध'],
      ['Vocabulary, Idioms, Antonyms & Para-Jumbles', 'शब्दावली, मुहावरे, विलोम व वाक्य व्यवस्था'],
      ['General Test Quant: Percentages, Ratio & Profit-Loss', 'जनरल टेस्ट गणित: प्रतिशत, अनुपात व लाभ-हानि'],
      ['General Test: Mensuration, Time-Work & Speed', 'क्षेत्रमिति, समय-कार्य एवं चाल-दूरी'],
      ['Logical Reasoning: Coding, Series & Syllogism', 'तार्किक तर्कशक्ति: कोडिंग, श्रृंखला व न्याय निगमन'],
      ['Static GK, Books/Authors & Current Affairs', 'स्टैटिक GK, पुस्तकें/लेखक व करंट अफेयर्स'],
      ['Domain Strategy: NCERT Class 12 PCM / PCB Core', 'डोमेन रणनीति: NCERT 12वीं विज्ञान मुख्य बिंदु'],
      ['Domain Strategy: NCERT Class 12 Commerce & Economics', 'डोमेन रणनीति: NCERT 12वीं कॉमर्स व अर्थशास्त्र'],
      ['Domain Strategy: Polity, History & Geography NCERT', 'डोमेन रणनीति: NCERT राजनीति, इतिहास व भूगोल'],
      ['NTA CBT Interface, +5/-1 Marking & DU CSAS Guide', 'NTA CBT पैटर्न, +5/-1 अंकन व DU CSAS गाइड'],
    ],
    trickEn: 'CUET Marking: +5 Correct, −1 Wrong; Section II tests ONLY Class 12 NCERT (not Class 11).',
    trickHi: 'CUET में +5 सही व −1 गलत होता है; सेक्शन-II में केवल कक्षा 12 की NCERT से प्रश्न आते हैं।',
  },
  {
    id: 'cuet-pg-mca-mba',
    category: 'cuet_pg',
    enTitle: 'CUET PG (MCA / SCQP09 & MBA COQP12)',
    hiTitle: 'CUET PG (MCA / SCQP09 एवं MBA COQP12)',
    enStream: 'JNU · DU · BHU · Thinking/Quant/CS (75 MCQs / 300 Marks)',
    hiStream: 'JNU · DU · BHU · क्वांट/कंप्यूटर/लॉजिक (300 अंक)',
    keywords: ['cuet pg', 'scqp09', 'coqp12', 'mca', 'jnu mca', 'cuet pg mba'],
    playlistTopic: 'CUET PG Computer Science SCQP09 COQP12',
    enTeacher: 'CUET PG Toppers Mentorship',
    hiTeacher: 'CUET PG हिंदी प्रवेश बैच',
    videoIds: VERIFIED_STREAM_VIDEOS.gate,
    roadmap: {
      ladder: {
        en: [
          '1. Graduate (BCA/BSc/BTech/BCom/BA) with 50%+ marks',
          '2. Crack NTA CUET PG (75 Domain MCQs = 300 Marks in 90 mins)',
          '3. Join JNU, DU, BHU, Hyderabad Univ, Pondicherry Univ (MCA / M.Tech / MBA)',
        ],
        hi: [
          '1. स्नातक (BCA/BSc/BTech/BCom/BA) कम से कम 50% अंकों सहित',
          '2. NTA CUET PG (90 मिनट में 75 प्रश्न = 300 अंक) उच्च स्कोर से पास करें',
          '3. JNU, DU, BHU, हैदराबाद विवि में MCA / MBA / M.Sc में प्रवेश पाएं',
        ],
      },
      eligibility: {
        en: 'No age limit · Bachelor degree in relevant stream (50–55% depending on university).',
        hi: 'कोई आयु सीमा नहीं · संबंधित संकाय में स्नातक (50–55% अंक विश्वविद्यालय अनुसार)।',
      },
      syllabusSummary: {
        en: 'SCQP09 (Reasoning, Maths, OS, DSA, Digital Logic) & COQP12 (English/Hindi Comp, Quant, DI, Logical Reasoning).',
        hi: 'SCQP09 (रीजनिंग, गणित, OS, DSA, डिजिटल लॉजिक) व COQP12 (भाषा, क्वांट, DI, रीजनिंग)।',
      },
      officialUrl: 'https://pgcuet.samarth.ac.in',
      officialLabel: 'pgcuet.samarth.ac.in',
    },
    modulePairs: [
      ['CUET PG Paper Pattern (+4/-1, 75 Qs in 90 Mins)', 'CUET PG पैटर्न (+4/-1, 90 मिनट में 75 प्रश्न)'],
      ['SCQP09: Digital Logic, Gates, K-Maps & Number Rep', 'SCQP09: डिजिटल लॉजिक, गेट्स व K-मैप'],
      ['SCQP09: Data Structures, Trees, Graphs & Sorting', 'SCQP09: डेटा स्ट्रक्चर, ट्री, ग्राफ व सॉर्टिंग'],
      ['SCQP09: Operating System Scheduling & Memory', 'SCQP09: ऑपरेटिंग सिस्टम शेड्यूलिंग व मेमोरी'],
      ['Matrices, Determinants, Probability & Calculus', 'आव्यूह, सारणिक, प्रायिकता व कलन'],
      ['COQP12: Arithmetic, Algebra & Geometry Speed Drill', 'COQP12: अंकगणित, बीजगणित व ज्यामिति अभ्यास'],
      ['Data Interpretation: Bar, Pie, Tables & Caselets', 'डेटा व्याख्या: बार, पाई, तालिका व केसलेट'],
      ['Verbal Ability & Reading Comprehension', 'भाषिक योग्यता एवं गद्यांश बोध'],
      ['Analytical Reasoning: Puzzles, Venn & Clocks/Calendars', 'तार्किक पहेलियाँ, वेन आरेख व कैलेंडर'],
      ['JNU / DU / BHU Previous Year Papers & Cutoff Strategy', 'JNU / DU / BHU पिछले पेपर व कटऑफ रणनीति'],
    ],
    trickEn: 'Target 200+/300 in CUET PG to comfortably secure top-choice seats at JNU, DU & BHU.',
    trickHi: 'JNU, DU व BHU में पक्की सीट के लिए CUET PG में 300 में से 200+ अंक का लक्ष्य रखें।',
  },
];

export const COURSES: CourseItem[] = COURSE_SEEDS.map((seed) => ({
  id: seed.id,
  category: seed.category,
  title: { en: seed.enTitle, hi: seed.hiTitle },
  streamTag: { en: seed.enStream, hi: seed.hiStream },
  keywords: seed.keywords,
  playlistTopic: seed.playlistTopic,
  teacherChannel: { en: seed.enTeacher, hi: seed.hiTeacher },
  roadmap: seed.roadmap,
  lectures: buildTenLectures(seed),
  quiz: buildDefaultQuiz(seed),
}));

export function findMatchingCourses(query: string): CourseItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return COURSES.filter((course) => {
    const haystack = [
      course.title.en,
      course.title.hi,
      course.streamTag.en,
      course.streamTag.hi,
      ...course.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((part) => haystack.includes(part));
  });
}

export function createDynamicCourse(rawQuery: string): CourseItem {
  const cleanName = rawQuery.trim() || 'General Exam';
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32) || 'custom';
  const seed: CourseSeed = {
    id: `custom-${slug}`,
    category: 'govt',
    enTitle: cleanName,
    hiTitle: `${cleanName} (10-लेक्चर पूर्ण कोर्स)`,
    enStream: `10-Lecture Custom Study Workspace · Notes & Quiz`,
    hiStream: `10-लेक्चर कस्टम अध्ययन कार्यक्षेत्र · नोट्स व क्विज़`,
    keywords: [cleanName.toLowerCase()],
    playlistTopic: cleanName,
    enTeacher: `${cleanName} Teacher Playlist`,
    hiTeacher: `${cleanName} हिंदी प्लेलिस्ट`,
    videoIds: VERIFIED_STREAM_VIDEOS.dsssb,
    roadmap: {
      ladder: {
        en: [
          `1. Understand complete ${cleanName} exam pattern & syllabus`,
          `2. Complete all 10 sequential lectures + handwritten revision`,
          `3. Solve PYQs & timed mocks to qualify merit cut-off`,
        ],
        hi: [
          `1. ${cleanName} का संपूर्ण परीक्षा पैटर्न व पाठ्यक्रम समझें`,
          `2. सभी 10 क्रमिक लेक्चर व हस्तलिखित नोट्स पूरे करें`,
          `3. PYQ व मॉक टेस्ट हल करके मेरिट कट-ऑफ पार करें`,
        ],
      },
      eligibility: {
        en: `Check official ${cleanName} notification for exact age & academic criteria (typically 18+ yrs).`,
        hi: `${cleanName} की आधिकारिक अधिसूचना में आयु व शैक्षणिक योग्यता देखें (सामान्यतः 18+ वर्ष)।`,
      },
      syllabusSummary: {
        en: `10-lecture structured syllabus covering foundations, formulas, tricks & PYQs for ${cleanName}.`,
        hi: `${cleanName} के मूल सिद्धांत, सूत्र, शॉर्ट ट्रिक्स व PYQ पर आधारित 10-लेक्चर पाठ्यक्रम।`,
      },
      officialUrl: `https://www.google.com/search?q=${encodeURIComponent(cleanName + ' official notification syllabus')}`,
      officialLabel: `${cleanName} Official Search`,
    },
    modulePairs: [
      [`${cleanName} Syllabus, Exam Pattern & Strategy`, `${cleanName} पाठ्यक्रम, पैटर्न एवं रणनीति`],
      [`${cleanName} Foundation Concepts Part 1`, `${cleanName} आधारभूत सिद्धांत भाग 1`],
      [`${cleanName} Foundation Concepts Part 2`, `${cleanName} आधारभूत सिद्धांत भाग 2`],
      [`${cleanName} Core Formulas & Rules`, `${cleanName} मुख्य सूत्र एवं नियम`],
      [`${cleanName} Solved Examples & Numericals`, `${cleanName} हल किए गए उदाहरण एवं प्रश्न`],
      [`${cleanName} Intermediate Problem Solving`, `${cleanName} मध्यम स्तरीय प्रश्न अभ्यास`],
      [`${cleanName} High-Weightage Chapters`, `${cleanName} उच्च-भार वाले प्रमुख अध्याय`],
      [`${cleanName} Short Tricks & Time Saving`, `${cleanName} शॉर्ट ट्रिक्स एवं समय प्रबंधन`],
      [`${cleanName} Previous Year Questions (PYQs)`, `${cleanName} पिछले वर्षों के प्रश्न (PYQ)`],
      [`${cleanName} Full Revision & Final Mock Drill`, `${cleanName} संपूर्ण रिवीजन एवं अंतिम मॉक टेस्ट`],
    ],
    trickEn: `3-Step Mastery for ${cleanName}: Watch Lecture → Revise Handwritten Sheet → Solve PYQs.`,
    trickHi: `${cleanName} सफलता सूत्र: लेक्चर देखें → हस्तलिखित नोट्स दोहराएं → PYQ हल करें।`,
  };

  return {
    id: seed.id,
    category: seed.category,
    title: { en: seed.enTitle, hi: seed.hiTitle },
    streamTag: { en: seed.enStream, hi: seed.hiStream },
    keywords: seed.keywords,
    playlistTopic: seed.playlistTopic,
    teacherChannel: { en: seed.enTeacher, hi: seed.hiTeacher },
    roadmap: seed.roadmap,
    lectures: buildTenLectures(seed),
    quiz: buildDefaultQuiz(seed),
  };
}
