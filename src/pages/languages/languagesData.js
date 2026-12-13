export const difficultyOptions = ["All", "Easy", "Medium", "Hard"];
export const levelStyles = {
  Easy: "bg-green-100 text-green-800",
  Medium: "bg-amber-100 text-amber-800",
  Hard: "bg-red-100 text-red-800",
};

export const goalOptions = ["All", "Travel", "Work", "Exams", "Culture"];

export const generalTips = [
  {
    title: "Spaced repetition",
    text: "Review words right before you would forget them. Short, repeated reviews beat one long cram session.",
  },
  {
    title: "Immersion",
    text: "Surround yourself with the language: music, shows, podcasts and social media in the language you study.",
  },
  {
    title: "Speak from day one",
    text: "Say sentences out loud, even when you make mistakes. Speaking builds confidence faster than reading alone.",
  },
  {
    title: "Little and often",
    text: "15 to 20 minutes every day works better than two hours once a week.",
  },
  {
    title: "Active recall",
    text: "Test yourself instead of rereading. Cover the answer and try to remember it first.",
  },
  {
    title: "Shadowing",
    text: "Listen to a native speaker and repeat right after them, copying rhythm and pronunciation.",
  },
];

export const languages = [
  {
    id: "spanish",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    difficulty: "Easy",
    goals: ["Travel", "Work", "Culture"],
    speakers: "500M+",
    description: "Phonetic spelling and clear grammar patterns make Spanish a friendly first choice.",
    tips: [
      "Learn the present tense first, then add past tenses.",
      "Watch series with Spanish subtitles to train your ear.",
      "Practice rolling the r with simple tongue twisters.",
    ],
  },
  {
    id: "english",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    difficulty: "Easy",
    goals: ["Work", "Exams", "Travel"],
    speakers: "1.5B+",
    description: "The global language of business, science and the internet, with huge learning resources.",
    tips: [
      "Read short news articles and note new phrases, not just words.",
      "Practice for IELTS or TOEFL with timed speaking tasks.",
      "Learn common phrasal verbs in context.",
    ],
  },
  {
    id: "french",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    difficulty: "Medium",
    goals: ["Travel", "Work", "Exams", "Culture"],
    speakers: "300M+",
    description: "Spoken in many countries, with tricky pronunciation but lots of words shared with English.",
    tips: [
      "Learn nouns together with their article (le or la).",
      "Practice liaison and silent letters by listening to audio.",
      "Prepare for DELF with past exam papers.",
    ],
  },
  {
    id: "italian",
    name: "Italian",
    nativeName: "Italiano",
    flag: "🇮🇹",
    difficulty: "Easy",
    goals: ["Travel", "Culture"],
    speakers: "65M+",
    description: "Melodic and consistent in pronunciation, ideal for travel, food, art and music lovers.",
    tips: [
      "Read menus and song lyrics to meet real vocabulary.",
      "Practice double consonants, they change the meaning.",
      "Use short daily conversations with a partner.",
    ],
  },
  {
    id: "german",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    difficulty: "Medium",
    goals: ["Work", "Exams", "Travel"],
    speakers: "130M+",
    description: "Strong demand in engineering and study abroad, with logical but detailed grammar.",
    tips: [
      "Memorize noun genders from day one.",
      "Practice word order with short sentence-building drills.",
      "Prepare for Goethe exams level by level.",
    ],
  },
  {
    id: "turkish",
    name: "Turkish",
    nativeName: "Türkçe",
    flag: "🇹🇷",
    difficulty: "Medium",
    goals: ["Travel", "Work", "Culture"],
    speakers: "85M+",
    description: "Regular rules and no grammatical gender, but words are built by adding many suffixes.",
    tips: [
      "Learn vowel harmony early, it explains most suffixes.",
      "Break long words into root plus suffixes.",
      "Practice with simple TV dialogues.",
    ],
  },
  {
    id: "arabic",
    name: "Arabic",
    nativeName: "العربية",
    flag: "🇸🇦",
    difficulty: "Hard",
    goals: ["Culture", "Work", "Travel"],
    speakers: "370M+",
    description: "A rich language with a new script and root-based vocabulary, rewarding for long-term learners.",
    tips: [
      "Learn the alphabet and handwriting before long texts.",
      "Study words by their three-letter roots.",
      "Choose Modern Standard Arabic first, then add a dialect.",
    ],
  },
  {
    id: "japanese",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    difficulty: "Hard",
    goals: ["Culture", "Work", "Exams"],
    speakers: "125M+",
    description: "Three writing systems and polite speech levels, with strong rewards for anime, games and tech fans.",
    tips: [
      "Master hiragana and katakana before kanji.",
      "Learn kanji with radicals and example words.",
      "Aim for JLPT N5 first as a clear milestone.",
    ],
  },
  {
    id: "korean",
    name: "Korean",
    nativeName: "한국어",
    flag: "🇰🇷",
    difficulty: "Hard",
    goals: ["Culture", "Work", "Exams"],
    speakers: "80M+",
    description: "The Hangul alphabet is quick to learn, while grammar and honorifics take more practice.",
    tips: [
      "Learn Hangul in a weekend, it is very logical.",
      "Shadow short K-drama clips for natural speech.",
      "Prepare for TOPIK with graded practice tests.",
    ],
  },
];
