import { useState } from "react";
import { useLanguagePreference } from "../../context/LanguagePreferenceContext.jsx";
import { arabicPassions } from "./arabic.js";

const passions = [
  {
    id: "anime",
    emoji: "🎌",
    label: "Anime and games",
    picks: [
      { flag: "🇯🇵", name: "Japanese", why: "Understand your favorite stories in their original voice." },
      { flag: "🇰🇷", name: "Korean", why: "Dive into webtoons, games and K-dramas." },
    ],
  },
  {
    id: "food",
    emoji: "🍕",
    label: "Food and cooking",
    picks: [
      { flag: "🇮🇹", name: "Italian", why: "Read recipes from nonna's kitchen and order like a local." },
      { flag: "🇫🇷", name: "French", why: "The language of pastry, cheese and fine dining." },
      { flag: "🇪🇸", name: "Spanish", why: "Tapas, markets and a huge variety of regional dishes." },
    ],
  },
  {
    id: "travel",
    emoji: "🎒",
    label: "Backpacking",
    picks: [
      { flag: "🇪🇸", name: "Spanish", why: "Spoken across 20 countries, one language and many trips." },
      { flag: "🇹🇷", name: "Turkish", why: "From busy bazaars to quiet coast villages." },
    ],
  },
  {
    id: "career",
    emoji: "🚀",
    label: "Career growth",
    picks: [
      { flag: "🇬🇧", name: "English", why: "The common language of business and tech." },
      { flag: "🇩🇪", name: "German", why: "Strong industry and many study opportunities." },
    ],
  },
  {
    id: "history",
    emoji: "📜",
    label: "History and poetry",
    picks: [
      { flag: "🇸🇦", name: "Arabic", why: "Read centuries of poetry, science and calligraphy." },
      { flag: "🇫🇷", name: "French", why: "Literature, philosophy and art with deep roots." },
    ],
  },
];

function FindYourReasonPage({ onNavigate }) {
  const { language } = useLanguagePreference();
  const arabic = language === "arabic";
  const [selectedId, setSelectedId] = useState(null);
  const selected = passions.find((passion) => passion.id === selectedId);

  return (
    <main className="mx-auto max-w-4xl px-4 pb-10 pt-6">
      <h2 className="mb-1 text-2xl font-bold text-brand-800">{arabic ? "اكتشف دافعك" : "Find your reason"}</h2>
      <p className="mb-6 text-slate-500">
        {arabic ? "ما الذي تحبه؟ اختر واحداً وسنقترح لغات تناسبك." : "What do you love? Pick one and we will suggest languages that match."}
      </p>

      <div className="flex flex-wrap gap-3">
        {passions.map((passion) => {
          const active = passion.id === selectedId;
          return (
            <button
              key={passion.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(passion.id)}
              className={`cursor-pointer rounded-xl px-4 py-3 text-base shadow-card transition-colors ${
                active
                  ? "bg-brand-600 text-white"
                  : "bg-white text-brand-800 hover:bg-brand-100"
              }`}
            >
              <span aria-hidden="true">{passion.emoji}</span> {arabic ? arabicPassions[passion.id][0] : passion.label}
            </button>
          );
        })}
      </div>

      <section className="mt-8" aria-live="polite">
        {selected ? (
          <>
            <h3 className="mb-4 text-xl font-bold text-brand-800">
              {arabic ? `لأنك تحب ${arabicPassions[selected.id][0]}:` : `Because you love ${selected.label.toLowerCase()}:`}
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {selected.picks.map((pick) => (
                <div key={pick.name} className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-card">
                  <span className="text-4xl" aria-hidden="true">{pick.flag}</span>
                  <div>
                    <h4 className="font-bold text-brand-700">{pick.name}</h4>
                    <p className="text-sm leading-snug">{arabic ? arabicPassions[selected.id][1][pick.name] || pick.why : pick.why}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate("languages")}
              className="mt-6 cursor-pointer rounded-lg bg-brand-600 px-5 py-2.5 text-white hover:bg-brand-700"
            >
              {arabic ? "تصفح جميع اللغات" : "Browse all languages"}
            </button>
          </>
        ) : (
          <p className="rounded-xl bg-white p-8 text-center text-slate-500">
            {arabic ? "اختر اهتماماً أعلاه لرؤية اللغات المناسبة." : "Choose a passion above to see your matches."}
          </p>
        )}
      </section>
    </main>
  );
}

export default FindYourReasonPage;
