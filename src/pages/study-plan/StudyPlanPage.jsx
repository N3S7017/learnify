import "./StudyPlan.css";
import { storage } from "../account/storage.js";
import { useEffect, useState } from "react";
import { languages, goalOptions } from "../languages/languagesData.js";
import { useLanguagePreference } from "../../context/LanguagePreferenceContext.jsx";
import { arabicLanguages, arabicGoals } from "../languages/arabic.js";
import { COURSE_HISTORY_KEY } from "../lessons/courseAvailability.js";
const PLAN_CHECKS_KEY = "learnify-study-plan-checks-v1";

function readObject(key) {
  try {
    const value = JSON.parse(storage.getItem(key));
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function readHistory() {
  try {
    const value = JSON.parse(storage.getItem(COURSE_HISTORY_KEY));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function mondayKey(date = new Date()) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, "0")}-${String(monday.getDate()).padStart(2, "0")}`;
}
const minuteOptions = [20, 30, 45, 60];
const goals = goalOptions.filter(goal => goal !== "All");

// What each study block means. "goal" changes with the learner's goal.
const goalActivities = {
  Travel: {
    title: "Travel phrases",
    how: "Practice ordering food, asking for directions and introducing yourself out loud."
  },
  Work: {
    title: "Work phrases",
    how: "Practice introductions, short emails and meeting phrases."
  },
  Exams: {
    title: "Exam practice",
    how: "Do one timed section of a practice test, then check every mistake."
  },
  Culture: {
    title: "Culture time",
    how: "Learn from a song, a show or a short story in the language."
  }
};

function getActivities(language, goal) {
  const hard = language.difficulty === "Hard";
  return {
    vocab: {
      title: hard ? "Script and new words" : "New words",
      how: hard
        ? "Write the letters or characters by hand, then learn new words with flashcards."
        : "Learn new words and review old ones with spaced repetition flashcards."
    },
    listen: {
      title: "Listening",
      how: "Listen to a podcast, song or video and replay the hard parts."
    },
    speak: {
      title: "Speaking",
      how: "Shadow a native speaker: repeat right after them and copy the rhythm. Record yourself."
    },
    recall: {
      title: "Active recall",
      how: "Cover the answers and test yourself on the words from earlier this week."
    },
    read: {
      title: "Reading",
      how: "Read a short text and note new phrases, not just single words."
    },
    immersion: {
      title: "Immersion",
      how: "Watch a show or video in the language. Try subtitles in the same language."
    },
    review: {
      title: "Review",
      how: "Go over your mistakes and the words you keep forgetting."
    },
    fun: {
      title: "Easy fun",
      how: "Play a game, sing along or chat with a friend. No pressure."
    },
    goal: goalActivities[goal]
  };
}

// Each day: blocks with a share of the daily time (percent).
const week = [
  {
    day: "Monday",
    blocks: [["vocab", 40], ["listen", 30], ["goal", 30]]
  },
  {
    day: "Tuesday",
    blocks: [["recall", 30], ["speak", 40], ["read", 30]]
  },
  {
    day: "Wednesday",
    blocks: [["vocab", 40], ["listen", 30], ["speak", 30]]
  },
  {
    day: "Thursday",
    blocks: [["goal", 40], ["recall", 30], ["read", 30]]
  },
  {
    day: "Friday",
    blocks: [["speak", 50], ["vocab", 30], ["listen", 20]]
  },
  {
    day: "Saturday",
    blocks: [["immersion", 60], ["review", 40]]
  },
  {
    day: "Sunday",
    blocks: [["fun", 70], ["review", 30]]
  }
];
const arabicDays = {
  Monday: "الاثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
  Sunday: "الأحد"
};
const arabicActivities = {
  "Travel phrases": ["عبارات السفر", "تدرّب على طلب الطعام والسؤال عن الاتجاهات والتعريف بنفسك."],
  "Work phrases": ["عبارات العمل", "تدرّب على التعارف والرسائل القصيرة وعبارات الاجتماعات."],
  "Exam practice": ["تدريب للاختبار", "أنجز قسماً بوقت محدد ثم راجع إجاباتك الخاطئة."],
  "Culture time": ["وقت الثقافة", "تعلّم من أغنية أو عرض أو قصة قصيرة باللغة."],
  "Script and new words": ["الكتابة ومفردات جديدة", "اكتب الحروف أو الرموز باليد ثم تعلّم كلمات جديدة بالبطاقات."],
  "New words": ["كلمات جديدة", "تعلّم كلمات جديدة وراجع القديمة بالتكرار المتباعد."],
  "Listening": ["الاستماع", "استمع إلى بودكاست أو أغنية أو فيديو وأعد المقاطع الصعبة."],
  "Speaking": ["التحدث", "ردّد بعد متحدث أصلي وقلّد الإيقاع وسجّل صوتك."],
  "Active recall": ["الاسترجاع النشط", "غطِّ الإجابات واختبر نفسك في كلمات الأسبوع."],
  "Reading": ["القراءة", "اقرأ نصاً قصيراً وسجّل العبارات الجديدة."],
  "Immersion": ["الانغماس", "شاهد عرضاً باللغة وحاول استخدام ترجمة باللغة نفسها."],
  "Review": ["المراجعة", "راجع أخطاءك والكلمات التي تنساها باستمرار."],
  "Easy fun": ["متعة بسيطة", "العب أو غنِّ أو تحدث مع صديق دون ضغط."]
};

// Split the daily minutes between blocks in steps of 5. The last block takes the rest.

function splitMinutes(total, blocks) {
  const result = [];
  let used = 0;
  blocks.forEach(([, percent], index) => {
    const isLast = index === blocks.length - 1;
    const minutes = isLast
      ? Math.max(5, total - used)
      : Math.max(5, Math.round(total * percent / 100 / 5) * 5);
    result.push(minutes);
    used += minutes;
  });
  return result;
}

function Chips({
  options,
  selected,
  onChange,
  suffix = ""
}) {
  return <div className="flex flex-wrap gap-2">
    {options.map(option => {
      const active = selected === option;
      return <button
        key={option}
        type="button"
        aria-pressed={active}
        onClick={() => onChange(option)}
        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-colors ${active
          ? "bg-brand-600 text-white hover:bg-brand-700"
          : "bg-brand-100 text-brand-800 hover:bg-brand-300"}`}
      >
        {option}
        {suffix}
      </button>;
    })}
  </div>;
}

function StudyPlanPage() {
  const {
    language: uiLanguage
  } = useLanguagePreference();
  const arabic = uiLanguage === "arabic";
  const [languageId, setLanguageId] = useState("spanish");
  const [goal, setGoal] = useState("Travel");
  const [minutes, setMinutes] = useState(30);
  const [courseHistory, setCourseHistory] = useState(readHistory);
  const [planChecks, setPlanChecks] = useState(() => readObject(PLAN_CHECKS_KEY));
  useEffect(() => {
    const refresh = () => setCourseHistory(readHistory());
    window.addEventListener("focus", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  useEffect(() => {
    storage.setItem(PLAN_CHECKS_KEY, JSON.stringify(planChecks));
  }, [planChecks]);
  const language = languages.find(l => l.id === languageId);
  const languageName = arabic ? arabicLanguages[language.id].name : language.name;
  const activities = getActivities(language, goal);
  const weekMinutes = minutes * 7;
  const planScope = `${mondayKey()}:${languageId}:${goal}`;
  const recentLessons = courseHistory.filter(item => item.languageId === languageId && Date.now() - new Date(item.completedAt).getTime() <= 7 * 24 * 60 * 60 * 1000).sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

  function togglePlanBlock(day, key) {
    const id = `${planScope}:${day}:${key}`;
    setPlanChecks(previous => ({
      ...previous,
      [id]: !previous[id]
    }));
  }
  return <main className="mx-auto max-w-6xl px-4 pb-10 pt-6">
    <h2 className="mb-1 text-2xl font-bold text-brand-800">
      {arabic ? "أنشئ خطة دراسية" : "Study plan builder"}
    </h2>
    <p className="mb-5 text-slate-500">
      {arabic
        ? "اختر لغتك وهدفك والوقت المتاح يومياً. سنرتب لك خطة أسبوعية مناسبة."
        : "Tell us your language, goal and daily time. We build a week using the best ways of learning."}
    </p>
    <section className="grid gap-5 rounded-xl bg-white p-5 shadow-card md:grid-cols-3">
      <div>
        <label htmlFor="plan-language" className="mb-2 block font-semibold text-brand-800">
          {arabic ? "اللغة" : "Language"}
        </label>
        <select
          id="plan-language"
          value={languageId}
          onChange={event => setLanguageId(event.target.value)}
          className="w-full rounded-lg border-2 border-brand-300 bg-white px-3 py-2"
        >
          {languages.map(l => <option key={l.id} value={l.id}>
            {l.flag}
            {" "}
            {arabic ? arabicLanguages[l.id].name : l.name}
          </option>)}
        </select>
      </div>
      <div>
        <p className="mb-2 font-semibold text-brand-800">{arabic ? "هدفك" : "Your goal"}</p>
        <Chips
          options={arabic ? goals.map(item => arabicGoals[item]) : goals}
          selected={arabic ? arabicGoals[goal] : goal}
          onChange={value => setGoal(arabic ? Object.keys(arabicGoals).find(key => arabicGoals[key] === value) : value)}
        />
      </div>
      <div>
        <p className="mb-2 font-semibold text-brand-800">{arabic ? "دقائق يومياً" : "Minutes per day"}</p>
        <Chips options={minuteOptions} selected={minutes} onChange={setMinutes} />
      </div>
    </section>
    <p className="mb-4 mt-6 text-lg text-brand-800" aria-live="polite">
      {arabic
        ? `خطة أسبوعك لتعلم ${languageName} ${language.flag}: `
        : `Your week of ${language.name} ${language.flag}: `}
      <strong>{weekMinutes} {arabic ? "دقيقة" : "minutes"}</strong>
      {arabic
        ? ` (${(weekMinutes / 60).toFixed(1)} ساعة)، تركيزها على ${arabicGoals[goal]}.`
        : ` (${(weekMinutes / 60).toFixed(1)} hours), focused on ${goal.toLowerCase()}.`}
    </p>
    <div className="study-week-grid">
      {week.map(item => {
        const split = splitMinutes(minutes, item.blocks);
        return <div key={item.day} className="study-day-card rounded-xl bg-white p-4 shadow-card">
          <div className="mb-3 flex items-baseline justify-between">
            <h3 className="font-bold text-brand-700">{arabic ? arabicDays[item.day] : item.day}</h3>
            <span data-testid="day-total" className="text-sm text-slate-500">
                  {split.reduce((a, b) => a + b, 0)} min
                </span>
          </div>
          <ul className="space-y-3">
            {item.blocks.map(([key], index) => <li
              key={key}
              className={`border-l-4 pl-3 ${planChecks[`${planScope}:${item.day}:${key}`]
                ? "border-emerald-500 opacity-70"
                : "border-brand-300"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="font-semibold">
                  {arabic
                    ? arabicActivities[activities[key].title]?.[0] || activities[key].title
                    : activities[key].title}
                  <span
                    className="ml-2 whitespace-nowrap rounded-md bg-brand-100 px-1.5 py-0.5 text-xs font-normal text-brand-800"
                  >
                        {split[index]} min
                      </span>
                </p>
                <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-brand-800">
                  <input
                    type="checkbox"
                    checked={Boolean(planChecks[`${planScope}:${item.day}:${key}`])}
                    onChange={() => togglePlanBlock(item.day, key)}
                    className="h-4 w-4 accent-violet-700"
                  />
                  {planChecks[`${planScope}:${item.day}:${key}`]
                    ? arabic ? "تم" : "Done"
                    : arabic ? "تم" : "Mark done"}
                </label>
              </div>
              <p className="text-sm leading-snug text-slate-600">
                {arabic
                  ? arabicActivities[activities[key].title]?.[1] || activities[key].how
                  : activities[key].how}
              </p>
              {key === "recall" && <div className="mt-2 rounded-lg bg-brand-50/80 px-3 py-2 text-xs text-brand-900">
                <strong>{arabic ? "دروسك الأخيرة للمراجعة:" : "Recent lessons to recall:"}</strong>
                {recentLessons.length
                  ? <ul className="mt-1 list-inside list-disc">
                    {recentLessons.slice(0, 4).map((record, lessonIndex) => <li key={`${record.completedAt}-${lessonIndex}`}>
                      {arabic ? record.arabicLessonTitle || record.lessonTitle : record.lessonTitle}
                    </li>)}
                  </ul>
                  : <p className="mt-1 text-slate-600">
                    {arabic
                      ? "أكمل درساً وستظهر موضوعاته هنا."
                      : "Complete a lesson and its topic will appear here."}
                  </p>}
              </div>}
            </li>)}
          </ul>
        </div>;
      })}
    </div>
    <section
      className="mt-8 rounded-xl border-l-[6px] border-brand-600 bg-gradient-to-br from-brand-100 to-white p-6"
    >
      <h3 className="mb-2 text-xl font-bold text-brand-800">
        {arabic ? `نصائح لتعلم ${languageName}` : `Tips for learning ${language.name}`}
      </h3>
      <ul className="list-disc space-y-1 pl-6 leading-relaxed">
        {language.tips.map((tip, index) => <li key={tip}>{arabic ? arabicLanguages[language.id].tips[index] : tip}</li>)}
      </ul>
    </section>
  </main>;
}
export default StudyPlanPage;
