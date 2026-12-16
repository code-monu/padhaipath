import type { BilingualText } from '../types.ts';

export interface CurrentAffairItem {
  id: string;
  tag: BilingualText;
  headline: BilingualText;
  examPoint: BilingualText;
}

export interface DailyVocabItem {
  id: string;
  word: BilingualText;
  partOfSpeech: BilingualText;
  meaning: BilingualText;
  usage: BilingualText;
  synonymOrNote: BilingualText;
}

export const TODAY_CURRENT_AFFAIRS: CurrentAffairItem[] = [
  {
    id: 'ca-1',
    tag: { en: 'Space & Science', hi: 'अंतरिक्ष व विज्ञान' },
    headline: {
      en: 'ISRO advances Gaganyaan crew-module recovery & human-rating tests.',
      hi: 'ISRO ने गगनयान क्रू-मॉड्यूल रिकवरी व ह्यूमन-रेटिंग परीक्षणों को आगे बढ़ाया।',
    },
    examPoint: {
      en: 'Exam Fact: Launch vehicle LVM3 (HLVM3) is used for Gaganyaan.',
      hi: 'परीक्षा तथ्य: गगनयान के लिए LVM3 (HLVM3) प्रक्षेपण यान का उपयोग होता है।',
    },
  },
  {
    id: 'ca-2',
    tag: { en: 'Economy & RBI', hi: 'अर्थव्यवस्था व RBI' },
    headline: {
      en: 'RBI expands UPI Lite & offline digital payments across rural districts.',
      hi: 'RBI ने ग्रामीण जिलों में UPI लाइट व ऑफ़लाइन डिजिटल भुगतान का विस्तार किया।',
    },
    examPoint: {
      en: 'Exam Fact: UPI Lite enables small-value PIN-less offline payments.',
      hi: 'परीक्षा तथ्य: UPI लाइट बिना पिन के छोटे ऑफ़लाइन भुगतान की सुविधा देता है।',
    },
  },
  {
    id: 'ca-3',
    tag: { en: 'Defence & IAF', hi: 'रक्षा व वायु सेना' },
    headline: {
      en: 'Indian Air Force conducts multi-aircraft tactical readiness exercise.',
      hi: 'भारतीय वायु सेना ने बहु-विमान सामरिक तत्परता अभ्यास सफलतापूर्वक आयोजित किया।',
    },
    examPoint: {
      en: 'Exam Fact: LCA Tejas is India’s indigenous supersonic fighter aircraft.',
      hi: 'परीक्षा तथ्य: LCA तेजस भारत का स्वदेशी सुपरसोनिक लड़ाकू विमान है।',
    },
  },
  {
    id: 'ca-4',
    tag: { en: 'Polity & Schemes', hi: 'राजव्यवस्था व योजनाएँ' },
    headline: {
      en: 'PM-Vidyalaxmi & NSP portals streamline direct DBT scholarship verification.',
      hi: 'PM-विद्यालक्ष्मी व NSP पोर्टल ने प्रत्यक्ष DBT छात्रवृत्ति सत्यापन को सरल बनाया।',
    },
    examPoint: {
      en: 'Exam Fact: Education is placed in the Concurrent List (42nd Amendment, 1976).',
      hi: 'परीक्षा तथ्य: शिक्षा को समवर्ती सूची (42वाँ संशोधन, 1976) में रखा गया है।',
    },
  },
];

export const TODAY_DAILY_VOCAB: DailyVocabItem[] = [
  {
    id: 'voc-1',
    word: { en: 'Pragmatic', hi: 'व्यावहारिक (Pragmatic)' },
    partOfSpeech: { en: 'Adjective', hi: 'विशेषण' },
    meaning: {
      en: 'Dealing with things sensibly and realistically based on practical outcomes.',
      hi: 'सिद्धांतों के बजाय व्यावहारिक परिणामों व वास्तविकता के आधार पर निर्णय लेना।',
    },
    usage: {
      en: 'A pragmatic study plan balances daily lectures with PYQ revision.',
      hi: 'एक व्यावहारिक अध्ययन योजना दैनिक लेक्चर और PYQ रिवीजन में संतुलन रखती है।',
    },
    synonymOrNote: {
      en: 'Synonyms: Practical, Realistic · Antonym: Idealistic',
      hi: 'पर्यायवाची: यथार्थवादी, प्रयोगसिद्ध · विलोम: काल्पनिक',
    },
  },
  {
    id: 'voc-2',
    word: { en: 'Resilient', hi: 'सहनशील व जुझारू (Resilient)' },
    partOfSpeech: { en: 'Adjective', hi: 'विशेषण' },
    meaning: {
      en: 'Able to recover quickly from difficult conditions or setbacks.',
      hi: 'कठिनाइयों या असफलताओं के बाद जल्दी संभलकर आगे बढ़ने की क्षमता रखने वाला।',
    },
    usage: {
      en: 'Resilient aspirants learn from mock test mistakes instead of quitting.',
      hi: 'जुझारू विद्यार्थी मॉक टेस्ट की गलतियों से सीखकर आगे बढ़ते हैं।',
    },
    synonymOrNote: {
      en: 'Synonyms: Tough, Adaptable · Antonym: Fragile',
      hi: 'पर्यायवाची: दृढ़, लचीला · विलोम: नाज़ुक / दुर्बल',
    },
  },
  {
    id: 'voc-3',
    word: { en: 'Ephemeral', hi: 'क्षणभंगुर (अल्पकालिक)' },
    partOfSpeech: { en: 'Adjective (SSC / CDS Favorite)', hi: 'विशेषण (SSC / UPSSSC प्रमुख)' },
    meaning: {
      en: 'Lasting for a very short period of time.',
      hi: 'जो बहुत कम समय तक रहे; अस्थायी या क्षणिक।',
    },
    usage: {
      en: 'Rote memorization without understanding gives ephemeral recall.',
      hi: 'बिना समझे रटने से प्राप्त याददाश्त क्षणभंगुर (अल्पकालिक) होती है।',
    },
    synonymOrNote: {
      en: 'Synonyms: Transient, Fleeting · Antonym: Eternal / Perpetual',
      hi: 'पर्यायवाची: क्षणिक, अस्थायी · विलोम: शाश्वत, चिरस्थायी',
    },
  },
];
