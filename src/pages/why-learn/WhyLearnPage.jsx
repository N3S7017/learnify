import { useLanguagePreference } from "../../context/LanguagePreferenceContext.jsx";
import { arabicReasons } from "./arabic.js";

const reasons = [
  {
    id: "brain",
    emoji: "🧠",
    title: "Grow a bigger brain",
    text: "Learning a language works your memory and focus like a gym for your mind. Many studies link it to sharper attention.",
  },
  {
    id: "subtitles",
    emoji: "🎬",
    title: "Watch it without subtitles",
    text: "Imagine finishing a whole series and understanding every joke the first time, with no reading at the bottom of the screen.",
  },
  {
    id: "food",
    emoji: "🍜",
    title: "Order like a local",
    text: "Menus, markets and street food taste better when you can ask the cook what is inside and hear the story behind it.",
  },
  {
    id: "career",
    emoji: "💼",
    title: "Unlock new careers",
    text: "A second language sets your CV apart and opens jobs, remote teams and study abroad programs.",
  },
  {
    id: "friends",
    emoji: "🤝",
    title: "Make friends worldwide",
    text: "People light up when you try their language. One sentence can turn a stranger into a friend.",
  },
  {
    id: "games",
    emoji: "🎮",
    title: "Play without limits",
    text: "Read the original game story, join international chats and understand the community behind your favorite games.",
  },
  {
    id: "travel",
    emoji: "🗺️",
    title: "Travel deeper",
    text: "Go beyond tourist spots. Talk with locals and discover places that no guidebook mentions.",
  },
  {
    id: "newyou",
    emoji: "🌱",
    title: "Become a new you",
    text: "Many learners say they feel like a slightly different person in each language, more playful, more confident.",
  },
];

function WhyLearnPage({ onNavigate }) {
  const { language } = useLanguagePreference();
  const arabic = language === "arabic";
  return (
    <main className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <h2 className="mb-1 text-2xl font-bold text-brand-800">{arabic ? "لماذا تتعلم لغة؟" : "Why learn a language?"}</h2>
      <p className="mb-6 text-slate-500">
        {arabic ? "ثمانية أسباب قد تشجعك على البدء اليوم." : "Eight reasons that might make you start today."}
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="rounded-xl bg-white p-5 shadow-card transition-transform hover:-translate-y-1"
          >
            <div className="mb-2 text-4xl" aria-hidden="true">{reason.emoji}</div>
            <h3 className="mb-1.5 font-bold text-brand-700">{arabic ? arabicReasons[reason.id][0] : reason.title}</h3>
            <p className="text-sm leading-snug">{arabic ? arabicReasons[reason.id][1] : reason.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl bg-gradient-to-br from-brand-900 to-brand-600 p-6 text-center text-white">
        <p className="mb-3 text-lg">{arabic ? "هل وجدت سبباً يعجبك؟" : "Found a reason you like?"}</p>
        <button
          type="button"
          onClick={() => onNavigate("languages")}
          className="cursor-pointer rounded-lg bg-white px-5 py-2.5 font-semibold text-brand-800 hover:bg-brand-100"
        >
          {arabic ? "اختر لغتك" : "Pick your language"}
        </button>
      </div>
    </main>
  );
}

export default WhyLearnPage;
