import { useState } from "react";
import { languages, levelStyles } from "../languages/languagesData.js";
import { useLanguagePreference } from "../../context/LanguagePreferenceContext.jsx";
import { arabicLanguages, arabicGoals } from "../languages/arabic.js";

const MAX = 3;
const levelRank = { Easy: 1, Medium: 2, Hard: 3 };

// "500M+" -> 500, "1.5B+" -> 1500 (in millions)
function speakersInMillions(text) {
  return parseFloat(text) * (text.includes("B") ? 1000 : 1);
}

function ComparePage() {
  const { language: uiLanguage } = useLanguagePreference();
  const arabic = uiLanguage === "arabic";
  const displayName = (language) => arabic ? arabicLanguages[language.id].name : language.name;
  const [selectedIds, setSelectedIds] = useState(["spanish", "french"]);

  function toggle(id) {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else if (selectedIds.length < MAX) {
      setSelectedIds([...selectedIds, id]);
    }
  }

  const selected = languages.filter((language) => selectedIds.includes(language.id));
  const canCompare = selected.length >= 2;

  const easiestRank = Math.min(...selected.map((l) => levelRank[l.difficulty]));
  const easiest = selected.filter((l) => levelRank[l.difficulty] === easiestRank);
  const topSpeakers = Math.max(...selected.map((l) => speakersInMillions(l.speakers)));
  const mostSpoken = selected.filter((l) => speakersInMillions(l.speakers) === topSpeakers);

  const rows = [
    { label: arabic ? "الصعوبة" : "Difficulty", render: (l) => (
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${levelStyles[l.difficulty]}`}>
          {arabic ? ({ Easy: "سهل", Medium: "متوسط", Hard: "صعب" }[l.difficulty]) : l.difficulty}
        </span>
      ) },
    { label: arabic ? "عدد المتحدثين" : "Speakers", render: (l) => `${l.speakers}${arabic ? " متحدث" : ""}` },
    { label: arabic ? "مناسبة لـ" : "Good for", render: (l) => (
        <span className="flex flex-wrap gap-1.5">
          {l.goals.map((goal) => (
            <span key={goal} className="rounded-md bg-brand-100 px-2 py-0.5 text-xs text-brand-800">
              {arabic ? arabicGoals[goal] : goal}
            </span>
          ))}
        </span>
      ) },
    { label: arabic ? "نبذة" : "About", render: (l) => arabic ? arabicLanguages[l.id].description : l.description },
    { label: arabic ? "نصيحة" : "Top tip", render: (l) => arabic ? arabicLanguages[l.id].tips[0] : l.tips[0] },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 pb-10 pt-6">
      <h2 className="mb-1 text-2xl font-bold text-brand-800">{arabic ? "قارن بين اللغات" : "Compare languages"}</h2>
      <p className="mb-5 text-slate-500">{arabic ? "اختر لغتين أو ثلاثاً واعرضها جنباً إلى جنب." : "Pick 2 or 3 languages and see them side by side."}</p>

      <div className="flex flex-wrap gap-2">
        {languages.map((language) => {
          const active = selectedIds.includes(language.id);
          const locked = !active && selectedIds.length >= MAX;
          return (
            <button
              key={language.id}
              type="button"
              aria-pressed={active}
              disabled={locked}
              onClick={() => toggle(language.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                active
                  ? "bg-brand-600 text-white hover:bg-brand-700"
                  : "bg-white text-brand-800 shadow-card hover:bg-brand-100"
              }`}
            >
              <span aria-hidden="true">{language.flag}</span> {language.name}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-sm text-slate-500" aria-live="polite">
        {arabic ? `تم اختيار ${selected.length} من ${MAX}` : `${selected.length} of ${MAX} selected`}
      </p>

      {canCompare ? (
        <>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-card">
              <p className="text-sm text-slate-500">{arabic ? "الأسهل للبدء" : "Easiest to start"}</p>
              <p className="font-bold text-brand-700">{easiest.map(displayName).join(arabic ? " و" : " and ")}</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-card">
              <p className="text-sm text-slate-500">{arabic ? "الأكثر تحدثاً" : "Most speakers"}</p>
              <p className="font-bold text-brand-700">{mostSpoken.map(displayName).join(arabic ? " و" : " and ")}</p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl bg-white shadow-card">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-brand-100">
                  <th scope="col" className="w-32 p-4"><span className="sr-only">Feature</span></th>
                  {selected.map((language) => (
                    <th key={language.id} scope="col" className="p-4 align-top">
                      <span className="block text-3xl" aria-hidden="true">{language.flag}</span>
                      <span className="block text-lg font-bold text-brand-800">{displayName(language)}</span>
                      <span className="block text-sm font-normal text-slate-500">{language.nativeName}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-brand-100 align-top">
                    <th scope="row" className="p-4 text-sm font-semibold text-brand-800">{row.label}</th>
                    {selected.map((language) => (
                      <td key={language.id} className="p-4 text-[0.95rem] leading-snug">
                        {row.render(language)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mt-5 rounded-xl bg-white p-8 text-center text-slate-500">
          {arabic ? "اختر لغتين على الأقل للمقارنة." : "Select at least 2 languages to compare them."}
        </p>
      )}
    </main>
  );
}

export default ComparePage;
