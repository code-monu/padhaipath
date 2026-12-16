import type { CourseItem, LectureItem, QuizQuestion, StreamCategoryId } from '../types.ts';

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
    countLabel: { en: 'CSE · IT · AI/DS · ECE · ME · CE', hi: 'CSE · IT · AI/DS · ECE · ME · CE' },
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
];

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
  topics: {
    en: string;
    hi: string;
    querySuffix: string;
    pointsEn: string[];
    pointsHi: string[];
    exampleEn: string;
    exampleHi: string;
    handEn: string[];
    handHi: string[];
    trickEn: string;
    trickHi: string;
  }[];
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

function buildLectures(seed: CourseSeed): LectureItem[] {
  return seed.topics.map((t, idx) => ({
    id: `${seed.id}-lec-${idx + 1}`,
    number: idx + 1,
    title: { en: t.en, hi: t.hi },
    duration: `${38 + idx * 7} min`,
    playlistTopic: `${seed.playlistTopic} ${t.querySuffix}`,
    keyPoints: { en: t.pointsEn, hi: t.pointsHi },
    simpleExample: { en: t.exampleEn, hi: t.exampleHi },
    handwrittenPoints: { en: t.handEn, hi: t.handHi },
    formulaOrTrick: { en: t.trickEn, hi: t.trickHi },
  }));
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
  const t1 = seed.topics[0];
  const t2 = seed.topics[1] || seed.topics[0];
  const t3 = seed.topics[2] || seed.topics[0];
  return [
    {
      id: `${seed.id}-q-1`,
      question: {
        en: `In ${seed.enTitle}, which foundational module is covered first in Lecture 1?`,
        hi: `${seed.hiTitle} में लेक्चर 1 के अंतर्गत कौन-सा मुख्य आधारभूत विषय पढ़ाया जाता है?`,
      },
      options: {
        en: [t1.en, 'Unrelated Appendix', 'Final Mock Paper Only', 'Optional Lab Safety'],
        hi: [t1.hi, 'असंबद्ध परिशिष्ट', 'केवल अंतिम मॉक पेपर', 'वैकल्पिक लैब सुरक्षा'],
      },
      correctIndex: 0,
      explanation: {
        en: `Lecture 1 builds the core foundation with "${t1.en}" before advancing to problem-solving.`,
        hi: `लेक्चर 1 में "${t1.hi}" के माध्यम से मुख्य आधार तैयार किया जाता है।`,
      },
    },
    {
      id: `${seed.id}-q-2`,
      question: {
        en: `Which statement best summarizes the key takeaway of "${t2.en}"?`,
        hi: `"${t2.hi}" का मुख्य सार निम्न में से कौन-सा है?`,
      },
      options: {
        en: [
          'Skipping conceptual derivations saves no time in exams',
          t2.pointsEn[0],
          'Memorizing without solved examples gives 100% accuracy',
          'None of the above',
        ],
        hi: [
          'कॉन्सेप्ट छोड़ना परीक्षा में नुकसानदेह होता है',
          t2.pointsHi[0],
          'बिना उदाहरण रटने से 100% सटीकता मिलती है',
          'इनमें से कोई नहीं',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: `Core principle: ${t2.pointsEn[0]}`,
        hi: `मुख्य सिद्धांत: ${t2.pointsHi[0]}`,
      },
    },
    {
      id: `${seed.id}-q-3`,
      question: {
        en: `What is the fastest revision strategy for "${t3.en}" in ${seed.enTitle}?`,
        hi: `${seed.hiTitle} में "${t3.hi}" के त्वरित रिवीजन की सबसे प्रभावी रणनीति क्या है?`,
      },
      options: {
        en: [
          'Read once and never practice',
          'Ignore previous year questions',
          'Review handwritten formula sheet + solve timed PYQs',
          'Study only on the exam morning',
        ],
        hi: [
          'एक बार पढ़कर अभ्यास न करना',
          'पिछले वर्षों के प्रश्न छोड़ देना',
          'हस्तलिखित सूत्र शीट दोहराना व समयबद्ध PYQ हल करना',
          'केवल परीक्षा की सुबह पढ़ना',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: `Combining active recall from handwritten notes with timed previous-year questions boosts retention and speed.`,
        hi: `हस्तलिखित नोट्स से सक्रिय रिवीजन और समयबद्ध PYQ अभ्यास गति व सटीकता दोनों बढ़ाते हैं।`,
      },
    },
    {
      id: `${seed.id}-q-4`,
      question: {
        en: `Which quick memory rule applies directly to ${seed.enTitle}?`,
        hi: `${seed.hiTitle} पर कौन-सा त्वरित स्मृति नियम लागू होता है?`,
      },
      options: {
        en: [t1.trickEn, 'Guess randomly without elimination', 'Leave negative-marking rules unread', 'Skip diagram labels'],
        hi: [t1.trickHi, 'बिना विकल्प हटाए तुक्का लगाना', 'नेगेटिव मार्किंग नियम न पढ़ना', 'आरेख के लेबल छोड़ देना'],
      },
      correctIndex: 0,
      explanation: {
        en: `Remember: ${t1.trickEn}`,
        hi: `याद रखें: ${t1.trickHi}`,
      },
    },
    {
      id: `${seed.id}-q-5`,
      question: {
        en: `To qualify confidently in ${seed.enTitle}, what accuracy benchmark should you maintain in practice sets?`,
        hi: `${seed.hiTitle} में आत्मविश्वास से उत्तीर्ण होने के लिए प्रैक्टिस सेट में कम से कम कितनी सटीकता रखनी चाहिए?`,
      },
      options: {
        en: ['20%–30%', '40%–45%', '75%–85%+ with mistake review', '10%'],
        hi: ['20%–30%', '40%–45%', 'गलती सुधार सहित 75%–85%+', '10%'],
      },
      correctIndex: 2,
      explanation: {
        en: `Maintaining 75%–85%+ accuracy while logging errors in your Mistake Notebook ensures qualifying scores.`,
        hi: `मिस्टेक नोटबुक में गलतियों को सुधारते हुए 75%–85%+ सटीकता बनाए रखना सफलता सुनिश्चित करता है।`,
      },
    },
  ];
}

function makeStandardTopics(
  enSubject: string,
  hiSubject: string,
  focus1: [string, string],
  focus2: [string, string],
  focus3: [string, string],
  trick: [string, string]
): CourseSeed['topics'] {
  return [
    {
      en: `Lecture 1: Core Foundations of ${focus1[0]}`,
      hi: `लेक्चर 1: ${focus1[1]} के मूल सिद्धांत`,
      querySuffix: `${focus1[0]} lecture 1 basics`,
      pointsEn: [
        `Understand definitions, units, and fundamental rules of ${focus1[0]} in ${enSubject}.`,
        'Identify high-weightage syllabus chapters asked consistently every year.',
        'Build a crisp 1-page concept map linking basic terms to problem patterns.',
      ],
      pointsHi: [
        `${hiSubject} में ${focus1[1]} की परिभाषाएं, इकाइयाँ और आधारभूत नियम समझें।`,
        'हर वर्ष लगातार पूछे जाने वाले उच्च-भार वाले अध्यायों की पहचान करें।',
        'मुख्य शब्दों को प्रश्न पैटर्न से जोड़ने वाला 1-पेज का कॉन्सेप्ट मैप बनाएं।',
      ],
      exampleEn: `Solved Example: Break a standard ${focus1[0]} problem into 3 parts—Given data, Governing rule, and Unit check—before calculating the final value.`,
      exampleHi: `सरल उदाहरण: ${focus1[1]} के किसी भी प्रश्न को हल करने से पहले 3 भागों में बाँटें—दिया गया डेटा, मुख्य नियम और इकाई जाँच।`,
      handEn: [
        `Step 1: Write key symbols & definitions clearly for ${focus1[0]}.`,
        'Step 2: Underline exceptions that appear in MCQs.',
        'Step 3: Solve 5 base numericals/questions immediately after class.',
      ],
      handHi: [
        `चरण 1: ${focus1[1]} के मुख्य संकेत और परिभाषाएं साफ-साफ लिखें।`,
        'चरण 2: MCQ में आने वाले अपवादों को रेखांकित करें।',
        'चरण 3: क्लास के तुरंत बाद 5 आधारभूत प्रश्न हल करें।',
      ],
      trickEn: trick[0],
      trickHi: trick[1],
    },
    {
      en: `Lecture 2: Applied Concepts & ${focus2[0]}`,
      hi: `लेक्चर 2: अनुप्रयोग व ${focus2[1]}`,
      querySuffix: `${focus2[0]} important questions`,
      pointsEn: [
        `Master intermediate problem-solving frameworks for ${focus2[0]}.`,
        'Compare standard textbook methods with faster exam-hall shortcuts.',
        'Avoid common sign, unit, and option-elimination mistakes.',
      ],
      pointsHi: [
        `${focus2[1]} के लिए मध्यम स्तर के प्रश्न हल करने की तकनीक सीखें।`,
        'पारंपरिक पुस्तक विधि और परीक्षा हॉल की तेज शॉर्टकट विधि की तुलना करें।',
        'चिह्न, इकाई और विकल्प-चयन की सामान्य गलतियों से बचें।',
      ],
      exampleEn: `Solved Example: When two conditions vary together in ${focus2[0]}, fix one variable first to predict the direction of change in under 15 seconds.`,
      exampleHi: `सरल उदाहरण: जब ${focus2[1]} में दो राशियाँ साथ बदलें, तो पहले एक को स्थिर मानकर 15 सेकंड में परिवर्तन की दिशा पहचानें।`,
      handEn: [
        `Compare Case A vs Case B in a quick 2-column notebook table.`,
        'Box all boundary conditions in emerald ink.',
        'Mark tricky PYQs with a star for Sunday revision.',
      ],
      handHi: [
        'कॉपी में केस A और केस B की तुलना के लिए 2-कॉलम तालिका बनाएं।',
        'सभी सीमा शर्तों (boundary conditions) को बॉक्स में बंद करें।',
        'रविवार रिवीजन के लिए कठिन PYQ पर स्टार लगाएं।',
      ],
      trickEn: `Always verify extreme boundary values in ${focus2[0]} to eliminate 2 wrong options quickly.`,
      trickHi: `${focus2[1]} में 2 गलत विकल्प तुरंत हटाने के लिए सीमांत मान (boundary values) जाँचें।`,
    },
    {
      en: `Lecture 3: High-Yield ${focus3[0]} & PYQ Marathon`,
      hi: `लेक्चर 3: महत्वपूर्ण ${focus3[1]} व पिछले वर्ष के प्रश्न`,
      querySuffix: `${focus3[0]} previous year questions`,
      pointsEn: [
        `Solve curated previous year questions focused on ${focus3[0]}.`,
        'Learn time allocation: spend max 45 seconds per objective question.',
        'Convert repeated mistakes into active Mistake Notebook flashcards.',
      ],
      pointsHi: [
        `${focus3[1]} पर आधारित चुनिंदा पिछले वर्षों के प्रश्न हल करें।`,
        'समय प्रबंधन सीखें: प्रत्येक वस्तुनिष्ठ प्रश्न पर अधिकतम 45 सेकंड दें।',
        'बार-बार होने वाली गलतियों को मिस्टेक नोटबुक में दर्ज करें।',
      ],
      exampleEn: `Exam Drill: Read the last line of the ${focus3[0]} question first ("Find ratio / NOT true") so you never misread negative phrasing.`,
      exampleHi: `परीक्षा अभ्यास: ${focus3[1]} प्रश्न की अंतिम पंक्ति ("अनुपात ज्ञात करें / असत्य कथन") पहले पढ़ें ताकि जल्दबाजी में गलती न हो।`,
      handEn: [
        'Top 5 PYQ traps noted in margin.',
        'Time target: 20 questions in 15 minutes.',
        'Final formula check sheet ready before mock test.',
      ],
      handHi: [
        'मार्जिन में टॉप 5 परीक्षा जाल (traps) नोट करें।',
        'समय लक्ष्य: 15 मिनट में 20 प्रश्न।',
        'मॉक टेस्ट से पहले अंतिम सूत्र शीट तैयार रखें।',
      ],
      trickEn: 'Read "NOT / INCORRECT" keywords twice before marking your final answer.',
      trickHi: 'अंतिम उत्तर चुनने से पहले "नहीं / असत्य" शब्दों को दो बार अवश्य पढ़ें।',
    },
  ];
}

const COURSE_SEEDS: CourseSeed[] = [
  // CLASS 1-12
  {
    id: 'class-1-8',
    category: 'school',
    enTitle: 'Class 1–8 NCERT Foundation',
    hiTitle: 'कक्षा 1–8 NCERT आधारभूत पाठ्यक्रम',
    enStream: 'School Foundation · Maths, Science, English, Hindi',
    hiStream: 'स्कूल आधार · गणित, विज्ञान, हिंदी, अंग्रेजी',
    keywords: ['class 1', 'class 2', 'class 3', 'class 4', 'class 5', 'class 6', 'class 7', 'class 8', 'ncert', 'foundation', 'school'],
    playlistTopic: 'NCERT Class 6 7 8 Maths Science',
    enTeacher: 'NCERT Foundation Series',
    hiTeacher: 'NCERT हिंदी माध्यम सीरीज',
    topics: makeStandardTopics(
      'Class 1–8 NCERT',
      'कक्षा 1–8 NCERT',
      ['Number System & Fractions', 'संख्या पद्धति एवं भिन्न'],
      ['Light, Motion & Nutrition', 'प्रकाश, गति एवं पोषण'],
      ['Geometry & Grammar Mastery', 'ज्यामिति एवं व्याकरण अभ्यास'],
      ['BODMAS rule: Brackets -> Orders -> Division -> Multiplication -> Addition -> Subtraction', 'BODMAS नियम: कोष्ठक -> का -> भाग -> गुणा -> जोड़ -> घटाव']
    ),
  },
  {
    id: 'class-9-10',
    category: 'school',
    enTitle: 'Class 9–10 Board Mastery',
    hiTitle: 'कक्षा 9–10 बोर्ड परीक्षा तैयारी',
    enStream: 'Class 10 Boards · Maths, Science, SST',
    hiStream: 'कक्षा 10 बोर्ड · गणित, विज्ञान, सामाजिक विज्ञान',
    keywords: ['class 9', 'class 10', 'board', 'cbse', 'up board', 'matric', 'ncert 10'],
    playlistTopic: 'Class 10 Maths Science NCERT',
    enTeacher: 'Board Toppers Batch',
    hiTeacher: 'बोर्ड टॉपर्स हिंदी बैच',
    topics: makeStandardTopics(
      'Class 10 Boards',
      'कक्षा 10 बोर्ड',
      ['Quadratic Equations & Trigonometry', 'द्विघात समीकरण एवं त्रिकोणमिति'],
      ['Chemical Reactions & Electricity', 'रासायनिक अभिक्रियाएं एवं विद्युत'],
      ['Nationalism & Board Sample Papers', 'राष्ट्रवाद एवं बोर्ड मॉडल पेपर'],
      ['Trigonometry SOH-CAH-TOA / लाल बटे कक्का (LAL/KKA)', 'त्रिकोणमिति सूत्र: लाल बटे कक्का (LAL / KKA)']
    ),
  },
  {
    id: 'class-12-pcm',
    category: 'school',
    enTitle: 'Class 11–12 PCM (Physics, Chemistry, Maths)',
    hiTitle: 'कक्षा 11–12 PCM (भौतिक, रसायन, गणित)',
    enStream: 'Senior Secondary Science · JEE & Boards',
    hiStream: 'उच्च माध्यमिक विज्ञान · बोर्ड व JEE',
    keywords: ['class 11', 'class 12', 'pcm', 'physics', 'chemistry', 'maths', 'jee', 'calculus', 'electrostatics'],
    playlistTopic: 'Class 12 Physics Chemistry Maths NCERT',
    enTeacher: 'PCM Concept Masters',
    hiTeacher: 'PCM हिंदी माध्यम आचार्य',
    topics: [
      {
        en: 'Lecture 1: Electrostatics & Gauss Law',
        hi: 'लेक्चर 1: स्थिरवैद्युतिकी एवं गॉस का नियम',
        querySuffix: 'Class 12 Electrostatics Gauss Law',
        pointsEn: [
          'Coulomb’s Law gives electrostatic force F = k·q1·q2 / r² along the line joining two charges.',
          'Electric flux Φ = ∫ E·dA = q_enclosed / ε₀ depends only on enclosed charge, not Gaussian surface shape.',
          'Inside a hollow conductor at electrostatic equilibrium, electric field E = 0.',
        ],
        pointsHi: [
          'कूलॉम का नियम: दो बिंदु आवेशों के बीच बल F = k·q1·q2 / r² उनकी मिलाने वाली रेखा के अनुदिश लगता है।',
          'गॉस का नियम: बंद पृष्ठ से गुजरने वाला कुल विद्युत फ्लक्स Φ = q_in / ε₀ होता है।',
          'स्थिरवैद्युत संतुलन में खोखले चालक के अंदर विद्युत क्षेत्र E = 0 होता है।',
        ],
        exampleEn: 'Example: If a 2 μC charge sits at the center of a cube of side 10 cm, total flux through all 6 faces is q/ε₀, so flux through ONE face is q/(6ε₀).',
        exampleHi: 'उदाहरण: यदि 10 सेमी भुजा वाले घन के केंद्र पर 2 μC आवेश रखा है, तो पूरे घन से फ्लक्स q/ε₀ और एक फलक से फ्लक्स q/(6ε₀) होगा।',
        handEn: [
          'k = 1/(4πε₀) = 9 × 10⁹ N·m²/C²',
          'ε₀ = 8.85 × 10⁻¹² C²/N·m²',
          'Flux through 1 cube face (center charge) = q / (6ε₀)',
        ],
        handHi: [
          'k = 1/(4πε₀) = 9 × 10⁹ N·m²/C²',
          'ε₀ = 8.85 × 10⁻¹² C²/N·m²',
          'केंद्र आवेश पर घन के 1 फलक से फ्लक्स = q / (6ε₀)',
        ],
        trickEn: 'Symmetry Trick: Place the charge at the center of imaginary identical boxes to split flux equally.',
        trickHi: 'सममिति ट्रिक: काल्पनिक समान घनों के केंद्र में आवेश मानकर फ्लक्स को बराबर भागों में बाँटें।',
      },
      {
        en: 'Lecture 2: Differential & Integral Calculus',
        hi: 'लेक्चर 2: अवकलन एवं समाकलन (Calculus)',
        querySuffix: 'Class 12 Calculus Differentiation Integration',
        pointsEn: [
          'Chain rule: d/dx[f(g(x))] = f′(g(x))·g′(x) handles all composite functions.',
          'Integration by parts (ILATE order): ∫u·v dx = u∫v dx − ∫(u′∫v dx)dx.',
          'Definite integral King’s Property: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx.',
        ],
        pointsHi: [
          'श्रृंखला नियम (Chain Rule): d/dx[f(g(x))] = f′(g(x))·g′(x) से संयुक्त फलनों का अवकलन होता है।',
          'खंडशः समाकलन (ILATE क्रम): ∫u·v dx = u∫v dx − ∫(u′∫v dx)dx।',
          'निश्चित समाकलन प्रगुण: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx।',
        ],
        exampleEn: 'Example: Evaluate ∫₀^(π/2) sin(x)/(sin(x)+cos(x)) dx. Apply f(π/2 − x), add both equations -> 2I = π/2 -> I = π/4.',
        exampleHi: 'उदाहरण: ∫₀^(π/2) sin(x)/(sin(x)+cos(x)) dx में x → (π/2 − x) रखने पर दोनों समीकरण जोड़ने से 2I = π/2, अतः I = π/4।',
        handEn: [
          'ILATE: Inverse, Log, Algebraic, Trig, Exponential',
          'King Property: I = ∫(a to b) f(a+b-x) dx',
          'Derivative of sin⁻¹x = 1/√(1−x²)',
        ],
        handHi: [
          'ILATE: प्रतिलोम, लघुगणक, बीजगणित, त्रिकोणमिति, चरघातांकी',
          'प्रगुण: I = ∫(a से b) f(a+b-x) dx',
          'd/dx(sin⁻¹x) = 1/√(1−x²)',
        ],
        trickEn: 'Whenever sin x and cos x appear symmetrically from 0 to π/2, check King’s Property first—answer is almost always π/4!',
        trickHi: '0 से π/2 सीमा में sin x और cos x सममित दिखें तो तुरंत प्रगुण लगाएं—उत्तर प्रायः π/4 आता है!',
      },
      {
        en: 'Lecture 3: Organic Chemistry Mechanisms & Electrochemistry',
        hi: 'लेक्चर 3: कार्बनिक रसायन एवं वैद्युत रसायन',
        querySuffix: 'Class 12 Organic Chemistry Electrochemistry',
        pointsEn: [
          'SN1 favors 3° carbocation via two steps (racemization); SN2 favors 1° substrate via backside attack (inversion).',
          'Nernst Equation: E = E° − (0.0591/n)·log Q at 298 K.',
          'Aldol condensation requires at least one α-hydrogen on aldehyde/ketone.',
        ],
        pointsHi: [
          'SN1 अभिक्रिया 3° कार्बोकेटायन के माध्यम से 2 चरणों में होती है; SN2 1° हैलाइड में 1 चरण में (प्रतिलोमन) होती है।',
          'नर्नस्ट समीकरण (298 K): E = E° − (0.0591/n)·log Q।',
          'एल्डोल संघनन के लिए कम से कम एक α-हाइड्रोजन होना अनिवार्य है।',
        ],
        exampleEn: 'Example: CH₃CHO gives positive Aldol test (3 α-H), whereas HCHO has 0 α-H so it undergoes Cannizzaro reaction in concentrated NaOH.',
        exampleHi: 'उदाहरण: CH₃CHO में 3 α-H होने से यह एल्डोल देता है, जबकि HCHO में α-H न होने के कारण यह कैनिजारो अभिक्रिया देता है।',
        handEn: [
          'SN1 order: 3° > 2° > 1° | SN2 order: 1° > 2° > 3°',
          'No α-H -> Cannizzaro | Has α-H -> Aldol',
          'ΔG° = −nFE°_cell',
        ],
        handHi: [
          'SN1 क्रम: 3° > 2° > 1° | SN2 क्रम: 1° > 2° > 3°',
          'α-H नहीं -> कैनिजारो | α-H है -> एल्डोल',
          'ΔG° = −nFE°_cell',
        ],
        trickEn: 'LOAN for electrochemical cells: Left = Oxidation = Anode = Negative.',
        trickHi: 'LOAN सूत्र: बायाँ (Left) = ऑक्सीकरण (Oxidation) = एनोड (Anode) = ऋणात्मक (Negative)।',
      },
    ],
    quizSeeds: [
      {
        qEn: 'What is the electric field inside a hollow charged metallic sphere at electrostatic equilibrium?',
        qHi: 'स्थिरवैद्युत संतुलन में किसी आवेशित खोखले धातु के गोले के भीतर विद्युत क्षेत्र कितना होता है?',
        optsEn: ['q / (4πε₀R²)', 'Zero', 'Infinite', 'Depends on radius'],
        optsHi: ['q / (4πε₀R²)', 'शून्य (Zero)', 'अनंत', 'त्रिज्या पर निर्भर'],
        ans: 1,
        expEn: 'By Gauss’s Law, enclosed charge inside a hollow conductor cavity is zero, so E = 0 everywhere inside.',
        expHi: 'गॉस के नियम के अनुसार खोखले चालक के भीतर परिबद्ध आवेश शून्य होता है, इसलिए E = 0।',
      },
      {
        qEn: 'Which value equals ∫₀^(π/2) sin(x) / (sin(x) + cos(x)) dx?',
        qHi: '∫₀^(π/2) sin(x) / (sin(x) + cos(x)) dx का मान क्या है?',
        optsEn: ['π/2', 'π/4', '1', '0'],
        optsHi: ['π/2', 'π/4', '1', '0'],
        ans: 1,
        expEn: 'Using ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx, 2I = ∫₀^(π/2) 1 dx = π/2, giving I = π/4.',
        expHi: 'निश्चित समाकलन के प्रगुण से 2I = π/2 प्राप्त होता है, अतः I = π/4।',
      },
      {
        qEn: 'Which aldehyde undergoes Cannizzaro reaction instead of Aldol condensation?',
        qHi: 'निम्न में से कौन-सा एल्डिहाइड एल्डोल के बजाय कैनिजारो अभिक्रिया देता है?',
        optsEn: ['Acetaldehyde (CH₃CHO)', 'Propanal', 'Formaldehyde (HCHO)', 'Acetone'],
        optsHi: ['एसीटैल्डिहाइड (CH₃CHO)', 'प्रोपेनल', 'फॉर्मेल्डिहाइड (HCHO)', 'एसीटोन'],
        ans: 2,
        expEn: 'Formaldehyde (HCHO) has no α-hydrogen, so it undergoes Cannizzaro disproportionation.',
        expHi: 'HCHO में कोई α-हाइड्रोजन नहीं होता, इसलिए यह कैनिजारो अभिक्रिया देता है।',
      },
      {
        qEn: 'In SN2 reactions, what is the reactivity order of alkyl halides?',
        qHi: 'SN2 अभिक्रिया में एल्किल हैलाइड की क्रियाशीलता का सही क्रम क्या है?',
        optsEn: ['3° > 2° > 1°', '1° > 2° > 3°', '2° > 3° > 1°', 'All equal'],
        optsHi: ['3° > 2° > 1°', '1° > 2° > 3°', '2° > 3° > 1°', 'सभी समान'],
        ans: 1,
        expEn: 'Less steric hindrance enables faster backside nucleophilic attack: 1° > 2° > 3°.',
        expHi: 'कम त्रिविम बाधा (steric hindrance) के कारण 1° हैलाइड सबसे तेजी से SN2 अभिक्रिया करते हैं।',
      },
      {
        qEn: 'What does "L" stand for in the electrochemical mnemonic LOAN?',
        qHi: 'वैद्युत रसायन के "LOAN" नियम में "L" का क्या अर्थ है?',
        optsEn: ['Low voltage', 'Left side electrode', 'Liquid electrolyte', 'Linear potential'],
        optsHi: ['निम्न विभव', 'बायाँ इलेक्ट्रोड (Left)', 'द्रव विद्युत अपघट्य', 'रेखीय विभव'],
        ans: 1,
        expEn: 'LOAN: Left = Oxidation = Anode = Negative terminal in a galvanic cell.',
        expHi: 'LOAN: Left (बायाँ) = Oxidation (ऑक्सीकरण) = Anode = Negative।',
      },
    ],
  },
  {
    id: 'class-12-pcb',
    category: 'school',
    enTitle: 'Class 11–12 PCB (Biology, Physics, Chemistry)',
    hiTitle: 'कक्षा 11–12 PCB (जीव, भौतिक, रसायन विज्ञान)',
    enStream: 'Senior Secondary Medical · Boards & NEET',
    hiStream: 'उच्च माध्यमिक मेडिकल · बोर्ड व NEET',
    keywords: ['pcb', 'biology', 'botany', 'zoology', 'genetics', 'cell', 'class 12 bio'],
    playlistTopic: 'Class 12 Biology Physics Chemistry NCERT',
    enTeacher: 'NCERT Bio-Med Academy',
    hiTeacher: 'NCERT जीवविज्ञान हिंदी बैच',
    topics: makeStandardTopics(
      'Class 11–12 PCB',
      'कक्षा 11–12 PCB',
      ['Cell Cycle & Biomolecules', 'कोशिका चक्र एवं जैव-अणु'],
      ['Genetics & Molecular Inheritance', 'आनुवंशिकी एवं वंशागति का आण्विक आधार'],
      ['Human Physiology & Ecology', 'मानव कार्यिकी एवं पारिस्थितिकी'],
      ['Central Dogma: DNA -> (Transcription) -> mRNA -> (Translation) -> Protein', 'केंद्रीय सिद्धांत: DNA -> (अनुलेखन) -> mRNA -> (अनुवादन) -> प्रोटीन']
    ),
  },
  {
    id: 'class-12-commerce',
    category: 'school',
    enTitle: 'Class 11–12 Commerce (Accounts, BST, Eco)',
    hiTitle: 'कक्षा 11–12 कॉमर्स (लेखाशास्त्र, व्यवसाय, अर्थशास्त्र)',
    enStream: 'Commerce · Accountancy, Business Studies, Economics',
    hiStream: 'कॉमर्स · अकाउंटेंसी, बिजनेस स्टडीज, अर्थशास्त्र',
    keywords: ['commerce', 'accountancy', 'accounts', 'economics', 'business studies', 'balance sheet'],
    playlistTopic: 'Class 12 Accountancy Economics Business Studies',
    enTeacher: 'Commerce Gurukul',
    hiTeacher: 'कॉमर्स गुरुकुल हिंदी',
    topics: makeStandardTopics(
      'Class 11–12 Commerce',
      'कक्षा 11–12 कॉमर्स',
      ['Partnership & Company Accounts', 'साझेदारी एवं कंपनी लेखांकन'],
      ['Macroeconomics & National Income', 'समष्टि अर्थशास्त्र एवं राष्ट्रीय आय'],
      ['Financial Management & Ratio Analysis', 'वित्तीय प्रबंधन एवं अनुपात विश्लेषण'],
      ['Golden Rules: Real (Debit what comes in), Personal (Debit receiver), Nominal (Debit expenses)', 'लेखांकन के सुनहरे नियम: व्यक्तिगत, वास्तविक एवं नाममात्र खाते']
    ),
  },
  {
    id: 'class-12-arts',
    category: 'school',
    enTitle: 'Class 11–12 Arts (History, Polity, Geography)',
    hiTitle: 'कक्षा 11–12 कला (इतिहास, राजनीति विज्ञान, भूगोल)',
    enStream: 'Humanities · CUET & UPSC Foundation',
    hiStream: 'मानविकी · CUET एवं UPSC आधार',
    keywords: ['arts', 'humanities', 'history', 'polity', 'geography', 'civics', 'political science'],
    playlistTopic: 'Class 12 History Political Science Geography NCERT',
    enTeacher: 'Humanities Scholars',
    hiTeacher: 'मानविकी हिंदी क्लासेस',
    topics: makeStandardTopics(
      'Class 11–12 Arts',
      'कक्षा 11–12 कला',
      ['Indus Valley to Modern India', 'हड़प्पा सभ्यता से आधुनिक भारत'],
      ['Indian Constitution & Cold War Era', 'भारतीय संविधान एवं समकालीन विश्व'],
      ['Human Geography & Resources', 'मानव भूगोल एवं संसाधन'],
      ['Timeline Anchors: 1857 Revolt -> 1905 Swadeshi -> 1920 NCM -> 1930 CDM -> 1942 Quit India', 'प्रमुख तिथियाँ: 1857 क्रांति -> 1905 स्वदेशी -> 1920 असहयोग -> 1930 सविनय अवज्ञा -> 1942 भारत छोड़ो']
    ),
  },

  // BTECH STREAMS
  {
    id: 'btech-cse',
    category: 'btech',
    enTitle: 'BTech CSE (DSA, OS, DBMS, CN)',
    hiTitle: 'बी.टेक CSE (DSA, OS, DBMS, कंप्यूटर नेटवर्क)',
    enStream: 'BTech Computer Science & Engineering',
    hiStream: 'बी.टेक कंप्यूटर साइंस इंजीनियरिंग',
    keywords: ['btech cse', 'cse', 'computer science', 'dsa', 'dbms', 'operating system', 'cn', 'algorithms'],
    playlistTopic: 'BTech CSE Data Structures DBMS Operating System',
    enTeacher: 'Gate & Placement CS Series',
    hiTeacher: 'CSE हिंदी प्लेसमेंट सीरीज',
    topics: makeStandardTopics(
      'BTech CSE',
      'बी.टेक CSE',
      ['Arrays, Trees & Graph Algorithms', 'ऐरे, ट्री एवं ग्राफ एल्गोरिदम'],
      ['OS Deadlocks, Paging & Scheduling', 'OS डेडलॉक, पेजिंग एवं शेड्यूलिंग'],
      ['DBMS Normalization & SQL Joins', 'DBMS नॉर्मलाइजेशन एवं SQL जॉइन'],
      ['Master Theorem + ACID Properties (Atomicity, Consistency, Isolation, Durability)', 'ACID गुणधर्म: परमाणुता, संगतता, पृथक्करण, स्थायित्व']
    ),
  },
  {
    id: 'btech-it',
    category: 'btech',
    enTitle: 'BTech IT (Software, Web, Cloud, Security)',
    hiTitle: 'बी.टेक IT (सॉफ्टवेयर, वेब, क्लाउड, सुरक्षा)',
    enStream: 'BTech Information Technology',
    hiStream: 'बी.टेक सूचना प्रौद्योगिकी',
    keywords: ['btech it', 'information technology', 'web engineering', 'cloud', 'software engineering'],
    playlistTopic: 'BTech IT Software Engineering Computer Networks',
    enTeacher: 'TechStack University',
    hiTeacher: 'IT हिंदी लेक्चर सीरीज',
    topics: makeStandardTopics(
      'BTech IT',
      'बी.टेक IT',
      ['SDLC, Agile & System Design', 'SDLC, एजाइल एवं सिस्टम डिज़ाइन'],
      ['TCP/IP, HTTP & Cloud Virtualization', 'TCP/IP, HTTP एवं क्लाउड वर्चुअलाइजेशन'],
      ['Web Architecture & Network Security', 'वेब आर्किटेक्चर एवं नेटवर्क सुरक्षा'],
      ['OSI 7 Layers: Please Do Not Throw Sausage Pizza Away (Physical -> Application)', 'OSI की 7 परतें: फिजिकल से एप्लीकेशन तक']
    ),
  },
  {
    id: 'btech-aids',
    category: 'btech',
    enTitle: 'BTech AI & DS (ML, Stats, Deep Learning)',
    hiTitle: 'बी.टेक AI एवं डेटा साइंस',
    enStream: 'BTech Artificial Intelligence & Data Science',
    hiStream: 'बी.टेक आर्टिफिशियल इंटेलिजेंस एवं डेटा साइंस',
    keywords: ['btech ai', 'ai ds', 'artificial intelligence', 'data science', 'machine learning', 'neural network'],
    playlistTopic: 'BTech AI Data Science Machine Learning',
    enTeacher: 'Applied AI Faculty',
    hiTeacher: 'AI एवं डेटा साइंस हिंदी',
    topics: makeStandardTopics(
      'BTech AI/DS',
      'बी.टेक AI/DS',
      ['Linear Algebra & Probability for AI', 'AI के लिए लीनियर अलजेब्रा व प्रायिकता'],
      ['Supervised Learning & Gradient Descent', 'सुपरवाइज्ड लर्निंग एवं ग्रेडिएंट डिसेंट'],
      ['Neural Networks & Data Pipelines', 'न्यूरल नेटवर्क एवं डेटा पाइपलाइन'],
      ['Bayes Theorem: P(A|B) = P(B|A)·P(A) / P(B)', 'बेज़ प्रमेय: P(A|B) = P(B|A)·P(A) / P(B)']
    ),
  },
  {
    id: 'btech-ece',
    category: 'btech',
    enTitle: 'BTech ECE (Analog, Digital, Signals, VLSI)',
    hiTitle: 'बी.टेक ECE (एनालॉग, डिजिटल, सिग्नल, VLSI)',
    enStream: 'BTech Electronics & Communication',
    hiStream: 'बी.टेक इलेक्ट्रॉनिक्स एवं संचार',
    keywords: ['ece', 'electronics', 'vlsi', 'signals', 'digital electronics', 'mosfet'],
    playlistTopic: 'BTech ECE Digital Electronics Signals Systems',
    enTeacher: 'Core ECE Academy',
    hiTeacher: 'ECE हिंदी कोर क्लासेस',
    topics: makeStandardTopics(
      'BTech ECE',
      'बी.टेक ECE',
      ['Boolean Logic, K-Maps & Flip-Flops', 'बूलियन लॉजिक, K-मैप एवं फ्लिप-फ्लॉप'],
      ['BJT, MOSFET & Op-Amp Circuits', 'BJT, MOSFET एवं Op-Amp परिपथ'],
      ['Signals, Fourier & Communication Systems', 'सिग्नल, फूरियर एवं संचार प्रणाली'],
      ['Nyquist Sampling Rate: fs >= 2·fmax prevents aliasing', 'नाइक्विस्ट दर: fs >= 2·fmax एलियसिंग रोकती है']
    ),
  },
  {
    id: 'btech-ee',
    category: 'btech',
    enTitle: 'BTech EE (Machines, Power Systems, Control)',
    hiTitle: 'बी.टेक EE (इलेक्ट्रिकल मशीन, पावर सिस्टम, कंट्रोल)',
    enStream: 'BTech Electrical Engineering',
    hiStream: 'बी.टेक इलेक्ट्रिकल इंजीनियरिंग',
    keywords: ['ee', 'electrical', 'power systems', 'transformers', 'control systems', 'btech ee'],
    playlistTopic: 'BTech Electrical Engineering Machines Power Systems',
    enTeacher: 'PowerGrid Mentors',
    hiTeacher: 'इलेक्ट्रिकल हिंदी गुरु',
    topics: makeStandardTopics(
      'BTech EE',
      'बी.टेक EE',
      ['Network Theorems & AC Circuits', 'नेटवर्क प्रमेय एवं AC परिपथ'],
      ['Transformers & Induction Motors', 'ट्रांसफॉर्मर एवं प्रेरण मोटर'],
      ['Power Systems & Control Stability', 'पावर सिस्टम एवं कंट्रोल स्थिरता'],
      ['Routh-Hurwitz: No sign change in first column = Stable system', 'राउथ-हर्विट्ज़ नियम: पहले कॉलम में चिह्न परिवर्तन न हो तो सिस्टम स्थिर']
    ),
  },
  {
    id: 'btech-me',
    category: 'btech',
    enTitle: 'BTech ME (Thermo, SOM, Fluid, TOM)',
    hiTitle: 'बी.टेक ME (थर्मोडायनामिक्स, SOM, फ्लूइड)',
    enStream: 'BTech Mechanical Engineering',
    hiStream: 'बी.टेक मैकेनिकल इंजीनियरिंग',
    keywords: ['me', 'mechanical', 'thermodynamics', 'som', 'fluid mechanics', 'btech me'],
    playlistTopic: 'BTech Mechanical Engineering Thermodynamics SOM',
    enTeacher: 'MechCore Institute',
    hiTeacher: 'मैकेनिकल हिंदी क्लासेस',
    topics: makeStandardTopics(
      'BTech ME',
      'बी.टेक ME',
      ['Laws of Thermodynamics & Cycles', 'ऊष्मागतिकी के नियम एवं चक्र'],
      ['Shear Force, Bending Moment & Torsion', 'शियर फोर्स, बेंडिंग मोमेंट एवं मरोड़'],
      ['Bernoulli Equation & Theory of Machines', 'बरनौली समीकरण एवं मशीन सिद्धांत'],
      ['Carnot Efficiency: η = 1 − T_cold / T_hot (Kelvin)', 'कार्नो दक्षता: η = 1 − T_cold / T_hot (केल्विन में)']
    ),
  },
  {
    id: 'btech-ce',
    category: 'btech',
    enTitle: 'BTech CE (Structures, Geotech, RCC, Survey)',
    hiTitle: 'बी.टेक CE (स्ट्रक्चर, जियोटेक, RCC, सर्वेक्षण)',
    enStream: 'BTech Civil Engineering',
    hiStream: 'बी.टेक सिविल इंजीनियरिंग',
    keywords: ['ce', 'civil', 'rcc', 'geotech', 'soil mechanics', 'surveying', 'btech ce'],
    playlistTopic: 'BTech Civil Engineering Structural Soil Mechanics',
    enTeacher: 'Civil Infra Academy',
    hiTeacher: 'सिविल इंजीनियरिंग हिंदी',
    topics: makeStandardTopics(
      'BTech CE',
      'बी.टेक CE',
      ['Structural Analysis & Beams', 'संरचनात्मक विश्लेषण एवं बीम'],
      ['Soil Mechanics & Bearing Capacity', 'मृदा यांत्रिकी एवं धारण क्षमता'],
      ['RCC Limit State Design (IS 456)', 'RCC सीमा अवस्था डिज़ाइन (IS 456)'],
      ['IS 456 Partial Safety Factors: Concrete = 1.5, Steel = 1.15', 'IS 456 सुरक्षा गुणांक: कंक्रीट = 1.5, स्टील = 1.15']
    ),
  },
  {
    id: 'btech-chem',
    category: 'btech',
    enTitle: 'BTech Chemical Engineering',
    hiTitle: 'बी.टेक केमिकल इंजीनियरिंग',
    enStream: 'Mass Transfer, CRE, Process Control',
    hiStream: 'मास ट्रांसफर, CRE, प्रोसेस कंट्रोल',
    keywords: ['chemical', 'btech chemical', 'mass transfer', 'heat transfer', 'reaction engineering'],
    playlistTopic: 'Chemical Engineering Mass Transfer CRE',
    enTeacher: 'ProcessEngg Studio',
    hiTeacher: 'केमिकल इंजीनियरिंग हिंदी',
    topics: makeStandardTopics(
      'BTech Chemical',
      'बी.टेक केमिकल',
      ['Material & Energy Balances', 'द्रव्यमान एवं ऊर्जा संतुलन'],
      ['Heat & Mass Transfer Operations', 'ऊष्मा एवं द्रव्यमान स्थानांतरण'],
      ['Chemical Reaction Engineering (CSTR/PFR)', 'रासायनिक अभिक्रिया इंजीनियरिंग'],
      ['Dimensionless Numbers: Reynolds (Inertia/Viscous), Prandtl (Momentum/Thermal)', 'विमाहीन संख्याएं: रेनॉल्ड्स व प्रांटल संख्या']
    ),
  },
  {
    id: 'btech-aero',
    category: 'btech',
    enTitle: 'BTech Aerospace Engineering',
    hiTitle: 'बी.टेक एयरोस्पेस इंजीनियरिंग',
    enStream: 'Aerodynamics, Propulsion, Flight Mechanics',
    hiStream: 'एरोडायनामिक्स, प्रोपल्शन, उड़ान यांत्रिकी',
    keywords: ['aerospace', 'aeronautical', 'aerodynamics', 'propulsion', 'flight', 'btech aerospace'],
    playlistTopic: 'Aerospace Engineering Aerodynamics Propulsion',
    enTeacher: 'AeroDynamics Lab',
    hiTeacher: 'एयरोस्पेस हिंदी सीरीज',
    topics: makeStandardTopics(
      'BTech Aerospace',
      'बी.टेक एयरोस्पेस',
      ['Airfoil Theory & Lift Generation', 'एयरफॉइल सिद्धांत एवं लिफ्ट बल'],
      ['Compressible Flow & Shock Waves', 'संपीड्य प्रवाह एवं शॉक तरंगें'],
      ['Jet & Rocket Propulsion Cycles', 'जेट एवं रॉकेट प्रणोदन चक्र'],
      ['Mach Number M = V / a: Subsonic (<1), Transonic (~1), Supersonic (>1)', 'मैक संख्या M = V / a: सबसोनिक (<1), सुपरसोनिक (>1)']
    ),
  },
  {
    id: 'btech-biotech',
    category: 'btech',
    enTitle: 'BTech Biotechnology',
    hiTitle: 'बी.टेक बायोटेक्नोलॉजी',
    enStream: 'Bioprocess, Genetics, Bioreactors',
    hiStream: 'बायोप्रोसेस, जेनेटिक्स, बायोरिएक्टर',
    keywords: ['biotech', 'biotechnology', 'bioprocess', 'microbiology', 'pcr', 'btech biotech'],
    playlistTopic: 'BTech Biotechnology Bioprocess Genetics',
    enTeacher: 'BioTech Campus',
    hiTeacher: 'बायोटेक्नोलॉजी हिंदी',
    topics: makeStandardTopics(
      'BTech Biotech',
      'बी.टेक बायोटेक',
      ['Recombinant DNA & PCR Techniques', 'रिकॉम्बिनेंट DNA एवं PCR तकनीक'],
      ['Enzyme Kinetics & Michaelis-Menten', 'एंजाइम गतिकी एवं माइकेलिस-मेंटेन'],
      ['Bioreactor Design & Downstream Processing', 'बायोरिएक्टर डिज़ाइन एवं शुद्धिकरण'],
      ['Michaelis-Menten: V = Vmax·[S] / (Km + [S]); at [S] = Km, V = Vmax/2', 'माइकेलिस-मेंटेन: जब [S] = Km हो, तब वेग V = Vmax/2']
    ),
  },

  // GOVT EXAMS
  {
    id: 'ssc',
    category: 'govt',
    enTitle: 'SSC (CGL · CHSL · GD · MTS)',
    hiTitle: 'SSC (CGL · CHSL · GD · MTS)',
    enStream: 'Staff Selection Commission · Quant, Reasoning, GS, English',
    hiStream: 'कर्मचारी चयन आयोग · गणित, रीजनिंग, सामान्य ज्ञान, अंग्रेजी',
    keywords: ['ssc', 'ssc cgl', 'ssc chsl', 'ssc gd', 'ssc mts', 'staff selection'],
    playlistTopic: 'SSC CGL CHSL Maths Reasoning GK',
    enTeacher: 'SSC Selection Batch',
    hiTeacher: 'SSC सिलेक्शन हिंदी बैच',
    topics: makeStandardTopics(
      'SSC CGL/CHSL',
      'SSC CGL/CHSL',
      ['Percentage, Ratio & Profit-Loss', 'प्रतिशत, अनुपात एवं लाभ-हानि'],
      ['Coding-Decoding, Syllogism & Analogy', 'कोडिंग-डिकोडिंग, न्याय निगमन एवं सादृश्य'],
      ['Static GK, Polity Articles & Vocabulary', 'स्टैटिक GK, संविधान अनुच्छेद एवं शब्दावली'],
      ['Successive % Change = x + y + (xy)/100', 'क्रमिक प्रतिशत परिवर्तन = x + y + (xy)/100']
    ),
  },
  {
    id: 'dsssb',
    category: 'govt',
    enTitle: 'DSSSB MTS / PRT / TGT',
    hiTitle: 'DSSSB MTS / PRT / TGT भर्ती',
    enStream: 'Delhi Subordinate Services · Paper A & Pedagogy',
    hiStream: 'दिल्ली अधीनस्थ सेवा · सामान्य पेपर एवं शिक्षण अभिरुचि',
    keywords: ['dsssb', 'dsssb mts', 'dsssb prt', 'dsssb tgt', 'delhi govt'],
    playlistTopic: 'DSSSB MTS PRT TGT',
    enTeacher: 'DSSSB Target Batch',
    hiTeacher: 'DSSSB टारगेट हिंदी बैच',
    topics: [
      {
        en: 'Lecture 1: DSSSB General Awareness & Delhi GK',
        hi: 'लेक्चर 1: DSSSB सामान्य जागरूकता एवं दिल्ली GK',
        querySuffix: 'DSSSB General Awareness classes',
        pointsEn: [
          'Covers Indian Polity, Modern History, Current Affairs, and Delhi administrative landmarks.',
          '20-mark General Awareness section carries 0.25 negative marking per wrong answer.',
          'Focus on Constitutional Amendments (42nd, 44th, 73rd, 86th) and National Schemes.',
        ],
        pointsHi: [
          'भारतीय राजव्यवस्था, आधुनिक इतिहास, करंट अफेयर्स और दिल्ली से जुड़े प्रश्न शामिल हैं।',
          '20 अंकों के सामान्य जागरूकता खंड में प्रत्येक गलत उत्तर पर 0.25 नकारात्मक अंकन है।',
          'प्रमुख संविधान संशोधनों (42वाँ, 44वाँ, 73वाँ, 86वाँ) और सरकारी योजनाओं पर विशेष ध्यान दें।',
        ],
        exampleEn: 'Example: Which Article grants Free & Compulsory Education (6–14 yrs)? Answer: Article 21A added by the 86th Amendment Act, 2002.',
        exampleHi: 'उदाहरण: 6–14 वर्ष के बच्चों को निःशुल्क एवं अनिवार्य शिक्षा किस अनुच्छेद में है? उत्तर: अनुच्छेद 21A (86वाँ संविधान संशोधन, 2002)।',
        handEn: [
          'DSSSB Paper Pattern: 5 sections × 20 Q = 100 Marks (MTS) / 200 Marks (PRT/TGT)',
          'Negative Marking = 0.25 per wrong MCQ',
          'Section lock rule: Once submitted, you cannot go back to previous section!',
        ],
        handHi: [
          'DSSSB पैटर्न: 5 खंड × 20 प्रश्न = 100 अंक (MTS) / 200 अंक (PRT/TGT)',
          'नकारात्मक अंकन = 0.25 प्रति गलत उत्तर',
          'सेक्शन लॉक नियम: एक खंड सबमिट करने के बाद वापस नहीं जा सकते!',
        ],
        trickEn: 'DSSSB Section-Lock Rule: Never leave an easy question unattempted before clicking Submit Section.',
        trickHi: 'DSSSB सेक्शन-लॉक नियम: सेक्शन सबमिट करने से पहले सभी आसान प्रश्न अवश्य जांच लें।',
      },
      {
        en: 'Lecture 2: Reasoning, Arithmetical Ability & Hindi/English',
        hi: 'लेक्चर 2: रीजनिंग, अंकगणित एवं हिंदी/अंग्रेजी व्याकरण',
        querySuffix: 'DSSSB Maths Reasoning Hindi',
        pointsEn: [
          'Number series, mirror/water images, Venn diagrams, and Time-Work-Distance problems.',
          'Hindi section tests समास, संधि, मुहावरे, विलोम और अपठित गद्यांश.',
          'English tests Error Spotting, Idioms, Cloze Test, and One-Word Substitution.',
        ],
        pointsHi: [
          'संख्या श्रृंखला, दर्पण प्रतिबिंब, वेन आरेख तथा समय-कार्य-दूरी के प्रश्न पूछे जाते हैं।',
          'हिंदी खंड में समास, संधि, मुहावरे, विलोम शब्द और अपठित गद्यांश प्रमुख हैं।',
          'अंग्रेजी खंड में Error Spotting, Idioms और Cloze Test से उच्च अंक मिलते हैं।',
        ],
        exampleEn: 'Example: A does a job in 12 days, B in 18 days. LCM = 36 units -> A=3/day, B=2/day -> Together = 36/5 = 7.2 days.',
        exampleHi: 'उदाहरण: A किसी कार्य को 12 दिन और B 18 दिन में करता है। LCM = 36 इकाई -> A=3, B=2 -> साथ में = 36/5 = 7.2 दिन।',
        handEn: [
          'Time & Work = Total Work (LCM) / Combined Efficiency',
          'Hindi Samas 6 Types: तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व, बहुव्रीहि, अव्ययीभाव',
          'Target 18/20 in Hindi & Reasoning!',
        ],
        handHi: [
          'समय और कार्य = कुल कार्य (LCM) / कुल क्षमता',
          'समास के 6 भेद: तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व, बहुव्रीहि, अव्ययीभाव',
          'हिंदी व रीजनिंग में 18/20+ अंकों का लक्ष्य रखें!',
        ],
        trickEn: 'Use LCM method for all Time-Work & Pipe-Cistern problems—zero fractions needed.',
        trickHi: 'समय-कार्य व नल-टंकी के सभी प्रश्नों में LCM विधि अपनाएं—भिन्न की गणना नहीं करनी पड़ेगी।',
      },
      {
        en: 'Lecture 3: Teaching Methodology & NIOS Notes (PRT/TGT)',
        hi: 'लेक्चर 3: शिक्षण शास्त्र एवं NIOS मुख्य बिंदु (PRT/TGT)',
        querySuffix: 'DSSSB PRT TGT Pedagogy NIOS',
        pointsEn: [
          'Piaget’s 4 cognitive stages, Vygotsky’s ZPD, and Kohlberg’s moral development.',
          'NEP 2020 5+3+3+4 curricular structure and RTE Act 2009 pupil-teacher ratios.',
          'Inclusive education, NCF 2005, and formative vs summative assessment.',
        ],
        pointsHi: [
          'पियाजे के संज्ञानात्मक विकास के 4 चरण, वाइगोत्स्की का ZPD एवं कोहलबर्ग का नैतिक विकास।',
          'NEP 2020 का 5+3+3+4 ढांचा तथा RTE अधिनियम 2009 के छात्र-शिक्षक अनुपात।',
          'समावेशी शिक्षा, NCF 2005 एवं रचनात्मक बनाम योगात्मक मूल्यांकन।',
        ],
        exampleEn: 'Example: A child solves a puzzle with hints from a teacher that they could not solve alone—this gap is Vygotsky’s Zone of Proximal Development (ZPD).',
        exampleHi: 'उदाहरण: बच्चा शिक्षक के थोड़े संकेत से जो पहेली हल कर लेता है, वह वाइगोत्स्की का समीपस्थ विकास क्षेत्र (ZPD) है।',
        handEn: [
          'Piaget: SPFC -> Sensorimotor, Pre-operational, Concrete, Formal',
          'RTE 2009 Primary Ratio = 30:1 | Upper Primary = 35:1',
          'NEP 2020: 5 + 3 + 3 + 4 structure',
        ],
        handHi: [
          'पियाजे: संवेदी-गामक -> पूर्व-संक्रियात्मक -> मूर्त -> अमूर्त संक्रियात्मक',
          'RTE 2009 प्राथमिक अनुपात = 30:1 | उच्च प्राथमिक = 35:1',
          'NEP 2020: 5 + 3 + 3 + 4 संरचना',
        ],
        trickEn: 'Piaget = Stages & Schemas; Vygotsky = Social & Scaffolding (ZPD).',
        trickHi: 'पियाजे = अवस्थाएं व स्कीमा; वाइगोत्स्की = समाज, भाषा व पाड़ (Scaffolding/ZPD)।',
      },
    ],
    quizSeeds: [
      {
        qEn: 'What is the negative marking penalty for each wrong answer in DSSSB objective exams?',
        qHi: 'DSSSB वस्तुनिष्ठ परीक्षा में प्रत्येक गलत उत्तर के लिए कितने अंक काटे जाते हैं?',
        optsEn: ['0.50 marks', '0.25 marks', '0.33 marks', 'No negative marking'],
        optsHi: ['0.50 अंक', '0.25 अंक', '0.33 अंक', 'कोई नकारात्मक अंकन नहीं'],
        ans: 1,
        expEn: 'DSSSB deducts 0.25 marks (1/4th) for each incorrect MCQ response.',
        expHi: 'DSSSB प्रत्येक गलत उत्तर पर 0.25 (एक चौथाई) अंक काटता है।',
      },
      {
        qEn: 'Which Constitutional Amendment inserted Article 21A (Right to Education)?',
        qHi: 'किस संविधान संशोधन द्वारा अनुच्छेद 21A (शिक्षा का अधिकार) जोड़ा गया?',
        optsEn: ['42nd Amendment', '73rd Amendment', '86th Amendment, 2002', '91st Amendment'],
        optsHi: ['42वाँ संशोधन', '73वाँ संशोधन', '86वाँ संशोधन, 2002', '91वाँ संशोधन'],
        ans: 2,
        expEn: 'The 86th Constitutional Amendment Act, 2002 made elementary education (6–14 yrs) a fundamental right under Article 21A.',
        expHi: '86वें संविधान संशोधन अधिनियम, 2002 द्वारा 6–14 वर्ष की शिक्षा को मौलिक अधिकार (अनुच्छेद 21A) बनाया गया।',
      },
      {
        qEn: 'A completes work in 12 days and B in 18 days. Together they finish the work in how many days?',
        qHi: 'A किसी कार्य को 12 दिन में और B 18 दिन में करता है। दोनों मिलकर कार्य कितने दिनों में पूरा करेंगे?',
        optsEn: ['6 days', '7.2 days', '8 days', '9.5 days'],
        optsHi: ['6 दिन', '7.2 दिन', '8 दिन', '9.5 दिन'],
        ans: 1,
        expEn: 'Total work = LCM(12,18) = 36. Combined rate = 3 + 2 = 5 units/day. Days = 36/5 = 7.2 days.',
        expHi: 'कुल कार्य = 36 इकाई; दोनों की क्षमता = 3 + 2 = 5 इकाई/दिन; समय = 36/5 = 7.2 दिन।',
      },
      {
        qEn: 'According to NEP 2020, what is the new school curricular structure?',
        qHi: 'NEP 2020 के अनुसार विद्यालयी शिक्षा की नई संरचना क्या है?',
        optsEn: ['10+2', '5+3+3+4', '4+4+2+2', '6+3+3'],
        optsHi: ['10+2', '5+3+3+4', '4+4+2+2', '6+3+3'],
        ans: 1,
        expEn: 'NEP 2020 replaces 10+2 with Foundational (5), Preparatory (3), Middle (3), and Secondary (4) stages.',
        expHi: 'NEP 2020 में 10+2 के स्थान पर 5+3+3+4 प्रणाली लागू की गई है।',
      },
      {
        qEn: 'Which educational psychologist proposed the Zone of Proximal Development (ZPD)?',
        qHi: 'समीपस्थ विकास क्षेत्र (ZPD) की अवधारणा किस मनोवैज्ञानिक ने दी?',
        optsEn: ['Jean Piaget', 'Lev Vygotsky', 'B.F. Skinner', 'Howard Gardner'],
        optsHi: ['जीन पियाजे', 'लेव वाइगोत्स्की', 'बी.एफ. स्किनर', 'हावर्ड गार्डनर'],
        ans: 1,
        expEn: 'Lev Vygotsky defined ZPD as the gap between what a learner can do alone and with guided scaffolding.',
        expHi: 'लेव वाइगोत्स्की ने ZPD को अकेले सीखने व मार्गदर्शन के साथ सीखने के अंतर के रूप में परिभाषित किया।',
      },
    ],
  },
  {
    id: 'upsssc',
    category: 'govt',
    enTitle: 'UPSSSC (PET · Lekhpal · VDO)',
    hiTitle: 'UPSSSC (PET · लेखपाल · VDO)',
    enStream: 'UP Subordinate Services · UP GK, Hindi, DI',
    hiStream: 'उत्तर प्रदेश अधीनस्थ सेवा · UP GK, हिंदी, ग्राफ व तालिका',
    keywords: ['upsssc', 'pet', 'lekhpal', 'vdo', 'uttar pradesh', 'up govt'],
    playlistTopic: 'UPSSSC PET Lekhpal UP GK Hindi DI',
    enTeacher: 'UP Exams Marathon',
    hiTeacher: 'UPSSSC हिंदी स्पेशल',
    topics: makeStandardTopics(
      'UPSSSC PET/Lekhpal',
      'UPSSSC PET/लेखपाल',
      ['Data Interpretation (Graphs & Tables)', 'ग्राफ एवं तालिका व्याख्या (20 अंक)'],
      ['UP Special GK & Rural Development', 'उत्तर प्रदेश विशेष GK एवं ग्राम विकास'],
      ['Samanya Hindi & Indian Constitution', 'सामान्य हिंदी एवं भारतीय संविधान'],
      ['UP Districts, Rivers & 75 Zila Matrix', 'UP के 75 जिले, नदियाँ एवं मंडल मानचित्र']
    ),
  },
  {
    id: 'banking',
    category: 'govt',
    enTitle: 'Banking (IBPS PO · SBI Clerk · RRB)',
    hiTitle: 'बैंकिंग (IBPS PO · SBI क्लर्क · RRB)',
    enStream: 'Speed Maths, Puzzles, Banking Awareness',
    hiStream: 'स्पीड मैथ्स, पज़ल्स, बैंकिंग जागरूकता',
    keywords: ['banking', 'ibps', 'sbi', 'po', 'clerk', 'rbi', 'puzzle'],
    playlistTopic: 'IBPS PO SBI Clerk Quant Reasoning Banking Awareness',
    enTeacher: 'Bankers Point',
    hiTeacher: 'बैंकिंग हिंदी क्लासेस',
    topics: makeStandardTopics(
      'Banking Exams',
      'बैंकिंग परीक्षा',
      ['Simplification, Quadratic & Number Series', 'सरलीकरण, द्विघात एवं संख्या श्रृंखला'],
      ['Floor, Box & Seating Arrangement Puzzles', 'फ्लोर, बॉक्स एवं बैठक व्यवस्था पज़ल'],
      ['Monetary Policy, RBI Tools & Current Affairs', 'मौद्रिक नीति, RBI उपकरण एवं करंट अफेयर्स'],
      ['Repo Rate = RBI lends to Banks; Reverse Repo = RBI absorbs liquidity', 'रेपो दर = RBI बैंकों को उधार देता है; रिवर्स रेपो = तरलता सोखता है']
    ),
  },
  {
    id: 'railway',
    category: 'govt',
    enTitle: 'Railway (RRB NTPC · ALP · Group D)',
    hiTitle: 'रेलवे (RRB NTPC · ALP · ग्रुप D)',
    enStream: 'General Science, Arithmetic, Reasoning',
    hiStream: 'सामान्य विज्ञान, अंकगणित, तर्कशक्ति',
    keywords: ['railway', 'rrb', 'ntpc', 'group d', 'alp', 'loco pilot'],
    playlistTopic: 'RRB NTPC Group D Science Maths Reasoning',
    enTeacher: 'Railway Express Batch',
    hiTeacher: 'रेलवे एक्सप्रेस हिंदी',
    topics: makeStandardTopics(
      'Railway RRB',
      'रेलवे RRB',
      ['NCERT Class 9–10 Physics & Biology', 'NCERT कक्षा 9–10 भौतिकी व जीवविज्ञान'],
      ['Train, Speed-Distance & Mensuration', 'रेलगाड़ी, चाल-दूरी एवं क्षेत्रमिति'],
      ['Indian Railways Zones & Static GK', 'भारतीय रेलवे ज़ोन एवं स्टैटिक GK'],
      ['Convert km/h to m/s -> multiply by 5/18', 'किमी/घंटा को मी/से में बदलने के लिए 5/18 से गुणा करें']
    ),
  },
  {
    id: 'upsc',
    category: 'govt',
    enTitle: 'UPSC CSE (Prelims & Mains)',
    hiTitle: 'UPSC CSE (प्रारंभिक एवं मुख्य परीक्षा)',
    enStream: 'Civil Services · GS I–IV, CSAT, Polity, Economy',
    hiStream: 'सिविल सेवा · सामान्य अध्ययन, CSAT, राजव्यवस्था, अर्थव्यवस्था',
    keywords: ['upsc', 'ias', 'ips', 'cse', 'prelims', 'mains', 'laxmikanth'],
    playlistTopic: 'UPSC CSE Polity Economy Geography CSAT',
    enTeacher: 'Civil Services Foundation',
    hiTeacher: 'UPSC हिंदी माध्यम दृष्टि',
    topics: makeStandardTopics(
      'UPSC CSE',
      'UPSC CSE',
      ['Indian Polity & Parliament Structure', 'भारतीय राजव्यवस्था एवं संसद संरचना'],
      ['Macroeconomy, Budget & Fiscal Policy', 'भारतीय अर्थव्यवस्था, बजट एवं राजकोषीय नीति'],
      ['Environment, Monsoon & Answer Writing', 'पर्यावरण, मानसून एवं मुख्य उत्तर लेखन'],
      ['Mains Answer Framework: Intro (Data/Constitutional) -> Body (Dimensions) -> Way Forward', 'मुख्य उत्तर ढांचा: परिचय -> बहुआयामी विश्लेषण -> आगे की राह']
    ),
  },
  {
    id: 'state-psc',
    category: 'govt',
    enTitle: 'State PSC (UPPCS · BPSC · RAS · MPPSC)',
    hiTitle: 'राज्य PSC (UPPCS · BPSC · RAS · MPPSC)',
    enStream: 'State Civil Services · GS + State Special',
    hiStream: 'राज्य सिविल सेवा · सामान्य अध्ययन + राज्य विशेष',
    keywords: ['state psc', 'uppcs', 'bpsc', 'ras', 'mppsc', 'pcs', 'sdm'],
    playlistTopic: 'UPPCS BPSC State PCS Complete GS',
    enTeacher: 'State PCS Officers Academy',
    hiTeacher: 'UPPCS / BPSC हिंदी माध्यम',
    topics: makeStandardTopics(
      'State PSC',
      'राज्य PSC',
      ['Modern History & National Movement', 'आधुनिक इतिहास एवं राष्ट्रीय आंदोलन'],
      ['State Special Geography, Census & Budget', 'राज्य विशेष भूगोल, जनगणना एवं बजट'],
      ['General Science & Current Events', 'सामान्य विज्ञान एवं समसामयिकी'],
      ['Pair every National Article with State Executive equivalent (e.g., Art 72 <-> Art 161)', 'केंद्र व राज्य के अनुच्छेद साथ याद करें (जैसे अनुच्छेद 72 <-> अनुच्छेद 161)']
    ),
  },
  {
    id: 'nda',
    category: 'govt',
    enTitle: 'NDA (Maths & GAT)',
    hiTitle: 'NDA (गणित एवं सामान्य योग्यता परीक्षा)',
    enStream: 'UPSC Defence Entry · Maths 300 + GAT 600',
    hiStream: 'UPSC रक्षा प्रवेश · गणित 300 + GAT 600',
    keywords: ['nda', 'defence', 'gat', 'khadakwasla', 'upsc nda'],
    playlistTopic: 'NDA Maths GAT Physics English',
    enTeacher: 'Defence Officers Prep',
    hiTeacher: 'NDA रक्षा अकादमी हिंदी',
    topics: makeStandardTopics(
      'NDA Exam',
      'NDA परीक्षा',
      ['Matrices, Vectors & 3D Geometry', 'आव्यूह, सदिश एवं त्रिविमीय ज्यामिति'],
      ['NDA GAT: Physics, Chemistry & History', 'NDA GAT: भौतिकी, रसायन एवं इतिहास'],
      ['English Grammar & SSB Interview Basics', 'अंग्रेजी व्याकरण एवं SSB साक्षात्कार'],
      ['Vectors: a·b = |a||b|cosθ (Perpendicular => dot product = 0)', 'सदिश: यदि दो सदिश लंबवत हैं तो डॉट गुणनफल a·b = 0']
    ),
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
    topics: makeStandardTopics(
      'CDS Exam',
      'CDS परीक्षा',
      ['Elementary Maths: Geometry & Trigonometry', 'प्रारंभिक गणित: ज्यामिति एवं त्रिकोणमिति'],
      ['CDS Polity, Defence Exercises & Geography', 'CDS राजव्यवस्था, सैन्य अभ्यास एवं भूगोल'],
      ['Parts of Speech & Comprehension Mastery', 'अंग्रेजी ग्रामर व अपठित गद्यांश'],
      ['Minimum 20% sectional qualifying mark in every CDS paper is mandatory!', 'CDS के प्रत्येक पेपर में कम से कम 20% न्यूनतम अर्हता अंक अनिवार्य हैं!']
    ),
  },
  {
    id: 'gate',
    category: 'govt',
    enTitle: 'GATE (Engg. Maths, Aptitude & Core)',
    hiTitle: 'GATE (इंजीनियरिंग गणित, एप्टीट्यूड एवं कोर)',
    enStream: 'Graduate Aptitude Test · M.Tech & PSUs',
    hiStream: 'GATE परीक्षा · M.Tech एवं PSU भर्ती',
    keywords: ['gate', 'psu', 'mtech', 'engineering mathematics', 'general aptitude'],
    playlistTopic: 'GATE Engineering Mathematics General Aptitude',
    enTeacher: 'GATE Rankers Guild',
    hiTeacher: 'GATE रैंकर्स हिंदी',
    topics: makeStandardTopics(
      'GATE',
      'GATE',
      ['Linear Algebra, Eigenvalues & Probability', 'लीनियर अलजेब्रा, आइगेन मान एवं प्रायिकता'],
      ['General Aptitude (15 Marks Guaranteed)', 'सामान्य अभिरुचि (15 पक्के अंक)'],
      ['Numerical Answer Type (NAT) Accuracy', 'NAT प्रश्नों की सटीकता एवं रिवीजन'],
      ['Sum of Eigenvalues = Trace(A); Product of Eigenvalues = Det(A)', 'आइगेन मानों का योग = Trace(A); गुणनफल = Det(A)']
    ),
  },

  // CAREERS
  {
    id: 'career-swe',
    category: 'career',
    enTitle: 'Software Engineer',
    hiTitle: 'सॉफ्टवेयर इंजीनियर करियर पथ',
    enStream: 'Full-Stack, DSA, Git, System Design',
    hiStream: 'फुल-स्टैक, DSA, Git, सिस्टम डिज़ाइन',
    keywords: ['software engineer', 'developer', 'sde', 'react', 'backend', 'coding', 'fullstack'],
    playlistTopic: 'Software Engineer Full Stack DSA System Design',
    enTeacher: 'Engineering Career Path',
    hiTeacher: 'सॉफ्टवेयर इंजीनियर हिंदी रोडमैप',
    topics: makeStandardTopics(
      'Software Engineering',
      'सॉफ्टवेयर इंजीनियरिंग',
      ['Clean Code, Git & Data Structures', 'क्लीन कोड, Git एवं डेटा स्ट्रक्चर'],
      ['REST APIs, Databases & React Frontend', 'REST API, डेटाबेस एवं React फ्रंटएंड'],
      ['Scalable System Design & Mock Interviews', 'स्केलेबल सिस्टम डिज़ाइन एवं इंटरव्यू'],
      ['Time Complexity Guide: O(1) < O(log n) < O(n) < O(n log n) < O(n²)', 'समय जटिलता क्रम: O(1) < O(log n) < O(n) < O(n log n) < O(n²)']
    ),
  },
  {
    id: 'career-data',
    category: 'career',
    enTitle: 'Data Analyst',
    hiTitle: 'डेटा एनालिस्ट करियर पथ',
    enStream: 'Excel, SQL, Python, Power BI',
    hiStream: 'एक्सेल, SQL, पायथन, Power BI',
    keywords: ['data analyst', 'sql', 'power bi', 'excel', 'tableau', 'analytics'],
    playlistTopic: 'Data Analyst SQL Excel Python Power BI',
    enTeacher: 'Data Career Studio',
    hiTeacher: 'डेटा एनालिस्ट हिंदी कोर्स',
    topics: makeStandardTopics(
      'Data Analyst',
      'डेटा एनालिस्ट',
      ['SQL Queries, Joins & Window Functions', 'SQL क्वेरी, जॉइन एवं विंडो फ़ंक्शंस'],
      ['Excel Pivot Tables & Statistics', 'एक्सेल पिवट टेबल एवं सांख्यिकी'],
      ['Power BI Dashboards & Business Storytelling', 'Power BI डैशबोर्ड एवं डेटा स्टोरीटेलिंग'],
      ['SQL Execution Order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY', 'SQL निष्पादन क्रम: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT']
    ),
  },
  {
    id: 'career-aiml',
    category: 'career',
    enTitle: 'AI / ML Engineer',
    hiTitle: 'AI / ML इंजीनियर करियर पथ',
    enStream: 'Python, Scikit-Learn, PyTorch, LLMs',
    hiStream: 'पायथन, Scikit-Learn, PyTorch, LLM',
    keywords: ['ai ml', 'machine learning engineer', 'deep learning', 'llm', 'pytorch'],
    playlistTopic: 'AI ML Engineer Python PyTorch Deep Learning',
    enTeacher: 'ML Engineering Guild',
    hiTeacher: 'AI/ML हिंदी मास्टरक्लास',
    topics: makeStandardTopics(
      'AI/ML Engineer',
      'AI/ML इंजीनियर',
      ['NumPy, Pandas & Feature Engineering', 'NumPy, Pandas एवं फीचर इंजीनियरिंग'],
      ['Regression, Trees & Model Evaluation', 'रिग्रेशन, डिसीजन ट्री एवं मॉडल मूल्यांकन'],
      ['Transformers, RAG & Model Deployment', 'ट्रांसफॉर्मर्स, RAG एवं मॉडल डिप्लॉयमेंट'],
      ['Bias-Variance Tradeoff: High Bias = Underfitting; High Variance = Overfitting', 'बायस-वैरिएंस नियम: उच्च बायस = अंडरफिटिंग; उच्च वैरिएंस = ओवरफिटिंग']
    ),
  },
  {
    id: 'career-cyber',
    category: 'career',
    enTitle: 'Cyber Security Analyst',
    hiTitle: 'साइबर सुरक्षा (Cyber Security)',
    enStream: 'Linux, Networking, OWASP Top 10, Ethical Hacking',
    hiStream: 'लिनक्स, नेटवर्किंग, OWASP टॉप 10, एथिकल हैकिंग',
    keywords: ['cyber security', 'ethical hacking', 'owasp', 'soc', 'penetration testing'],
    playlistTopic: 'Cyber Security Ethical Hacking Networking OWASP',
    enTeacher: 'CyberDefense Academy',
    hiTeacher: 'साइबर सुरक्षा हिंदी कोर्स',
    topics: makeStandardTopics(
      'Cyber Security',
      'साइबर सुरक्षा',
      ['TCP/IP, Ports, DNS & Linux Terminal', 'TCP/IP, पोर्ट्स, DNS एवं लिनक्स कमांड'],
      ['OWASP Top 10 (SQLi, XSS, Broken Auth)', 'OWASP टॉप 10 (SQLi, XSS, ऑथेंटिकेशन)'],
      ['SOC Monitoring, Cryptography & CTF Labs', 'SOC मॉनिटरिंग, क्रिप्टोग्राफी एवं CTF लैब'],
      ['CIA Triad: Confidentiality (Encryption), Integrity (Hashing), Availability (Redundancy)', 'CIA त्रय: गोपनीयता (एन्क्रिप्शन), अखंडता (हैशिंग), उपलब्धता']
    ),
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
    topics: makeStandardTopics(
      'Indian Airforce',
      'भारतीय वायुसेना',
      ['Group X Physics & Technical Maths', 'ग्रुप X भौतिकी एवं तकनीकी गणित'],
      ['Group Y RAGA (Reasoning & General Awareness)', 'ग्रुप Y RAGA (रीजनिंग व सामान्य ज्ञान)'],
      ['English Comprehension & AFSB Screening', 'अंग्रेजी एवं AFSB स्क्रीनिंग अभ्यास'],
      ['Dimensional Analysis solves 3–4 Airforce Physics questions in 10 seconds!', 'विमीय विश्लेषण (Dimensional Analysis) से भौतिकी के 3–4 प्रश्न 10 सेकंड में हल होते हैं!']
    ),
  },
  {
    id: 'career-neet',
    category: 'career',
    enTitle: 'NEET UG (Medical Entrance)',
    hiTitle: 'NEET UG (मेडिकल प्रवेश परीक्षा)',
    enStream: '720 Marks · 50% Biology + Physics + Chemistry',
    hiStream: '720 अंक · जीवविज्ञान (360) + भौतिकी + रसायन',
    keywords: ['neet', 'neet ug', 'mbbs', 'aiims', 'medical'],
    playlistTopic: 'NEET UG Biology Physics Chemistry NCERT',
    enTeacher: 'NEET Toppers Guild',
    hiTeacher: 'NEET हिंदी माध्यम मिशन',
    topics: makeStandardTopics(
      'NEET UG',
      'NEET UG',
      ['NCERT Line-by-Line Plant & Animal Kingdom', 'NCERT लाइन-दर-लाइन पादप व जंतु जगत'],
      ['Organic Name Reactions & Mole Concept', 'ऑर्गेनिक नेम रिएक्शंस एवं मोल संकल्पना'],
      ['NEET Physics Mechanics & Optics Formulas', 'NEET भौतिकी यांत्रिकी व प्रकाशिकी सूत्र'],
      ['NEET Marking: +4 Correct, −1 Incorrect; Biology alone carries 360/720 marks!', 'NEET अंकन: +4 सही, −1 गलत; अकेले जीवविज्ञान में 360/720 अंक हैं!']
    ),
  },
  {
    id: 'career-ca',
    category: 'career',
    enTitle: 'CA (Foundation & Intermediate)',
    hiTitle: 'CA (फाउंडेशन एवं इंटरमीडिएट)',
    enStream: 'ICAI · Accounting, Business Laws, Quant, Tax',
    hiStream: 'ICAI · लेखांकन, व्यापारिक कानून, गणित, कराधान',
    keywords: ['ca', 'chartered accountant', 'icai', 'ca foundation', 'ca inter', 'tax'],
    playlistTopic: 'CA Foundation Accounting Business Laws',
    enTeacher: 'ICAI Scholar Circle',
    hiTeacher: 'CA हिंदी एवं द्विभाषी बैच',
    topics: makeStandardTopics(
      'Chartered Accountancy',
      'चार्टर्ड अकाउंटेंसी (CA)',
      ['Accounting Principles & Bank Reconciliation', 'लेखांकन सिद्धांत एवं बैंक समाधान विवरण'],
      ['Indian Contract Act 1872 & Sale of Goods', 'भारतीय संविदा अधिनियम 1872 एवं विक्रय कानून'],
      ['Time Value of Money & Direct Tax Basics', 'मुद्रा का समय मूल्य एवं प्रत्यक्ष कर'],
      ['ICAI Passing Criteria: 40% in each paper AND 50% aggregate overall!', 'ICAI उत्तीर्ण नियम: प्रत्येक पेपर में 40% तथा कुल मिलाकर 50% अंक अनिवार्य!']
    ),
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
  lectures: buildLectures(seed),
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
  const cleanName = rawQuery.trim() || 'General Competitive Exam';
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32) || 'custom';
  const seed: CourseSeed = {
    id: `custom-${slug}`,
    category: 'govt',
    enTitle: cleanName,
    hiTitle: `${cleanName} (पूर्ण पाठ्यक्रम)`,
    enStream: `Custom Exam Workspace · Sequential Syllabus`,
    hiStream: `कस्टम परीक्षा कार्यक्षेत्र · क्रमिक पाठ्यक्रम`,
    keywords: [cleanName.toLowerCase()],
    playlistTopic: cleanName,
    enTeacher: `${cleanName} Complete Playlist`,
    hiTeacher: `${cleanName} हिंदी प्लेलिस्ट`,
    topics: makeStandardTopics(
      cleanName,
      cleanName,
      [`${cleanName} Core Syllabus`, `${cleanName} मुख्य पाठ्यक्रम`],
      [`${cleanName} Key Formulas & Concepts`, `${cleanName} मुख्य सूत्र व सिद्धांत`],
      [`${cleanName} Previous Year Questions`, `${cleanName} पिछले वर्षों के प्रश्न`],
      [`Break ${cleanName} into 3 pillars: Concept -> PYQ -> Timed Revision`, `${cleanName} को 3 स्तंभों में बाँटें: कॉन्सेप्ट -> PYQ -> समयबद्ध रिवीजन`]
    ),
  };

  return {
    id: seed.id,
    category: seed.category,
    title: { en: seed.enTitle, hi: seed.hiTitle },
    streamTag: { en: seed.enStream, hi: seed.hiStream },
    keywords: seed.keywords,
    playlistTopic: seed.playlistTopic,
    teacherChannel: { en: seed.enTeacher, hi: seed.hiTeacher },
    lectures: buildLectures(seed),
    quiz: buildDefaultQuiz(seed),
  };
}
