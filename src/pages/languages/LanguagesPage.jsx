import { useRef, useState } from "react";
import { languages, difficultyOptions, goalOptions, generalTips, levelStyles } from "./languagesData.js";
import { useLanguagePreference } from "../../context/LanguagePreferenceContext.jsx";
import { arabicLanguages, arabicGoals } from "./arabic.js";
import { availableCourseLanguageIds } from "../lessons/courseAvailability.js";

function SearchBar({
  value,
  onSearch,
  arabic
}) {
  return <div>
    <label htmlFor="language-search" className="mb-2 block text-sm font-semibold text-brand-800">
      {arabic ? "ابحث عن لغة" : "Search languages"}
    </label>
    <input
      id="language-search"
      type="text"
      placeholder={arabic ? "جرّب Spanish أو Español أو السفر..." : "Try Spanish, Español, or travel..."}
      value={value}
      onChange={event => onSearch(event.target.value)}
      className="w-full rounded-xl border border-brand-300 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100"
    />
  </div>;
}

function ChipGroup({
  label,
  options,
  selected,
  onChange,
  arabic
}) {
  return <div>
    <p className="mb-2 font-semibold text-brand-800">{label}</p>
    <div className="flex flex-wrap gap-2">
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
          {arabic
            ? {
              All: "الكل",
              Easy: "سهل",
              Medium: "متوسط",
              Hard: "صعب",
              Travel: "السفر",
              Work: "العمل",
              Exams: "الاختبارات",
              Culture: "الثقافة"
            }[option] || option
            : option}
        </button>;
      })}
    </div>
  </div>;
}

function FilterPanel({
  difficulty,
  goal,
  onDifficultyChange,
  onGoalChange,
  onClear,
  arabic
}) {
  const hasFilters = difficulty !== "All" || goal !== "All";
  return <section
    className="flex flex-wrap items-end gap-5 rounded-2xl border border-brand-100 bg-white p-5 shadow-card"
  >
    <ChipGroup
      label={arabic ? "الصعوبة" : "Difficulty"}
      options={difficultyOptions}
      selected={difficulty}
      onChange={onDifficultyChange}
      arabic={arabic}
    />
    <ChipGroup
      label={arabic ? "هدف التعلم" : "Learning goal"}
      options={goalOptions}
      selected={goal}
      onChange={onGoalChange}
      arabic={arabic}
    />
    {hasFilters && <button
      type="button"
      onClick={onClear}
      className="cursor-pointer rounded-lg px-3 py-2 text-brand-700 underline hover:bg-brand-100"
    >
      {arabic ? "مسح التصفية" : "Clear filters"}
    </button>}
  </section>;
}

function LanguageCard({
  language,
  isSelected,
  onSelect,
  onStart,
  arabic,
  courseAvailable
}) {
  const localized = arabic ? arabicLanguages[language.id] : null;
  const displayName = localized?.name || language.name;
  return <div
    className={`flex min-h-[270px] flex-col rounded-2xl border bg-white p-5 shadow-card transition duration-200 hover:-translate-y-1 hover:shadow-lg ${isSelected ? "border-brand-600 ring-2 ring-brand-100" : "border-slate-200"}`}
  >
    <button
      type="button"
      onClick={() => onSelect(language)}
      aria-label={arabic ? `اعرض تفاصيل ${displayName}` : `See details about ${language.name}`}
      className="flex w-full cursor-pointer items-center gap-3 rounded-xl text-left outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
    >
      <span
        className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-3xl"
        aria-hidden="true"
      >
        {language.flag}
      </span>
      <span>
        <span className="block text-xl font-bold text-brand-900">{displayName}</span>
        <span className="mt-0.5 block text-sm text-slate-500">{language.nativeName}</span>
      </span>
    </button>
    <p className="mt-4 line-clamp-2 min-h-12 text-sm leading-6 text-slate-600">
      {localized?.description || language.description}
    </p>
    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
      <span className={`rounded-full px-2.5 py-1 font-semibold ${levelStyles[language.difficulty]}`}>
        {arabic
          ? {
            Easy: "سهل",
            Medium: "متوسط",
            Hard: "صعب"
          }[language.difficulty]
          : language.difficulty}
      </span>
      <span>{language.speakers} {arabic ? "متحدث" : "speakers"}</span>
    </div>
    <div className="mt-3 flex min-h-7 flex-wrap gap-1.5">
      {language.goals.map(goal => <span
        key={goal}
        className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800"
      >
        {arabic ? arabicGoals[goal] : goal}
      </span>)}
    </div>
    <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
      <button
        type="button"
        onClick={() => onSelect(language)}
        className="cursor-pointer rounded-xl border border-brand-200 px-3 py-2.5 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
      >
        {arabic ? "اعرف المزيد" : "See more"}
      </button>
      <button
        type="button"
        disabled={!courseAvailable}
        onClick={() => onStart(language)}
        className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${courseAvailable
          ? "cursor-pointer bg-brand-600 text-white hover:bg-brand-700"
          : "cursor-not-allowed bg-brand-100 text-brand-700"}`}
      >
        {courseAvailable
          ? arabic ? "ابدأ التعلم" : "Start learning"
          : arabic ? "قريباً" : "Coming Soon"}
      </button>
    </div>
  </div>;
}

function LearningTips({
  language,
  onClose,
  onStart,
  sectionRef,
  hasStarted,
  arabic
}) {
  const localized = language && arabic ? arabicLanguages[language.id] : null;
  const displayName = localized?.name || language?.name;
  const courseAvailable = language ? availableCourseLanguageIds.has(language.id) : false;
  return <section
    ref={sectionRef}
    className="mt-8 scroll-mt-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
  >
    {language
      ? <>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-3xl"
              aria-hidden="true"
            >
              {language.flag}
            </span>
            <div>
              <h2 id="language-details-heading" className="text-2xl font-bold text-brand-900">
                {displayName}
              </h2>
              <p className="text-sm text-slate-500">{language.nativeName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            {arabic ? "إغلاق التفاصيل" : "Close details"}
          </button>
        </div>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700">
          {localized?.description || language.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
          <span className={`rounded-full px-3 py-1 font-semibold ${levelStyles[language.difficulty]}`}>
            {arabic
              ? {
                Easy: "سهل",
                Medium: "متوسط",
                Hard: "صعب"
              }[language.difficulty]
              : language.difficulty}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            {language.speakers}
            {" "}
            {arabic ? "متحدث" : "speakers"}
          </span>
          {language.goals.map(goal => <span key={goal} className="rounded-full bg-brand-50 px-3 py-1 text-brand-800">
            {arabic ? arabicGoals[goal] : goal}
          </span>)}
        </div>
        <h3 className="mb-3 mt-7 text-lg font-bold text-brand-900">
          {arabic
            ? hasStarted ? `خطواتك الأولى لتعلم ${displayName}` : `طرق مفيدة لتعلم ${displayName}`
            : hasStarted
              ? `Your first steps with ${language.name}`
              : `Helpful ways to learn ${language.name}`}
        </h3>
        <ul className="mb-6 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
          {(localized?.tips || language.tips).map(tip => <li key={tip}>{tip}</li>)}
        </ul>
        <button
          type="button"
          disabled={!courseAvailable}
          onClick={() => onStart(language)}
          className={`rounded-xl px-5 py-3 font-semibold transition ${courseAvailable
            ? "cursor-pointer bg-brand-600 text-white hover:bg-brand-700"
            : "cursor-not-allowed bg-brand-100 text-brand-700"}`}
        >
          {courseAvailable
            ? arabic ? `ابدأ تعلم ${displayName}` : `Start learning ${language.name}`
            : arabic ? "قريباً" : "Coming Soon"}
        </button>
      </>
      : <>
        <details>
          <summary className="cursor-pointer text-lg font-bold text-brand-900">
            {arabic ? "نصائح عامة لتعلم اللغات" : "General language-learning tips"}
          </summary>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {generalTips.map(tip => <div key={tip.title} className="rounded-xl bg-brand-50 p-4">
              <h3 className="mb-1.5 font-bold text-brand-800">
                {arabic
                  ? {
                    "Spaced repetition": "التكرار المتباعد",
                    Immersion: "الانغماس",
                    "Speak from day one": "تحدث من اليوم الأول",
                    "Little and often": "قليل ومستمر",
                    "Active recall": "الاسترجاع النشط",
                    Shadowing: "الترديد خلف المتحدث"
                  }[tip.title] || tip.title
                  : tip.title}
              </h3>
              <p className="text-sm leading-6 text-slate-700">
                {arabic ? "مارس اللغة بانتظام، واختبر ذاكرتك، واستمع إلى محتوى أصلي يناسب مستواك." : tip.text}
              </p>
            </div>)}
          </div>
        </details>
      </>}
  </section>;
}

// onStartLearning(language) is a callback prop: the lessons teammate can
// pass a function here (for example to navigate to /lessons/<language.id>).

function LanguagesPage({
  onStartLearning
}) {
  const {
    language: uiLanguage
  } = useLanguagePreference();
  const arabic = uiLanguage === "arabic";
  const [searchText, setSearchText] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [goal, setGoal] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [startedLanguageId, setStartedLanguageId] = useState(null);
  const tipsRef = useRef(null);
  const query = searchText.trim().toLowerCase();
  const filteredLanguages = languages.filter(language => {
    const matchesSearch = query === "" || language.name.toLowerCase().includes(query) || language.nativeName.toLowerCase().includes(query) || language.description.toLowerCase().includes(query) || language.goals.some(g => g.toLowerCase().includes(query));
    const matchesDifficulty = difficulty === "All" || language.difficulty === difficulty;
    const matchesGoal = goal === "All" || language.goals.includes(goal);
    return matchesSearch && matchesDifficulty && matchesGoal;
  });
  const availableLanguages = filteredLanguages.filter(language => availableCourseLanguageIds.has(language.id));
  const comingSoonLanguages = filteredLanguages.filter(language => !availableCourseLanguageIds.has(language.id));

  function handleClearFilters() {
    setDifficulty("All");
    setGoal("All");
  }

  // Show the tips for this language, then pull the screen down to them.

  function handleSelect(language) {
    setSelectedLanguage(language);
    setStartedLanguageId(null);
    tipsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function handleStart(language) {
    setSelectedLanguage(language);
    setStartedLanguageId(language.id);
    onStartLearning?.(language);
  }
  return <main className="mx-auto w-full max-w-6xl px-5 pb-12 pt-8 sm:px-7 lg:px-8">
    <section className="mb-6">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
        {arabic ? "تعلّم وفق وتيرتك" : "Learn at your pace"}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-brand-900">
        {arabic ? "اختر لغة" : "Choose a language"}
      </h2>
      <p className="mt-2 max-w-2xl leading-6 text-slate-600">
        {arabic
          ? "ابحث وصفِّ حسب الصعوبة أو الهدف، واكتشف طرقاً مناسبة لتعلم كل لغة."
          : "Search, filter by difficulty or goal, and see the best ways to learn each one."}
      </p>
    </section>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div className="rounded-2xl border border-brand-100 bg-white p-4 shadow-card sm:p-5">
        <SearchBar value={searchText} onSearch={setSearchText} arabic={arabic} />
      </div>
      <FilterPanel
        difficulty={difficulty}
        goal={goal}
        onDifficultyChange={setDifficulty}
        onGoalChange={setGoal}
        onClear={handleClearFilters}
        arabic={arabic}
      />
    </div>
    <div className="mb-4 mt-8 flex flex-wrap items-center justify-between gap-2">
      <h3 className="text-lg font-bold text-brand-900">
        {arabic ? "الدورات المتاحة الآن" : "Courses available now"}
      </h3>
      <p className="text-sm text-slate-500" aria-live="polite">
        {arabic
          ? `عرض ${filteredLanguages.length} من ${languages.length}`
          : `Showing ${filteredLanguages.length} of ${languages.length}`}
      </p>
    </div>
    {filteredLanguages.length > 0
      ? <>
        {availableLanguages.length > 0 && <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {availableLanguages.map(language => <LanguageCard
            key={language.id}
            language={language}
            isSelected={selectedLanguage?.id === language.id}
            onSelect={handleSelect}
            onStart={handleStart}
            arabic={arabic}
            courseAvailable={availableCourseLanguageIds.has(language.id)}
          />)}
        </div>}
        {comingSoonLanguages.length > 0 && <>
          <div className="mb-4 mt-8 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-brand-900">{arabic ? "قريباً" : "Coming soon"}</h3>
            <p className="text-sm text-slate-500">{comingSoonLanguages.length}</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {comingSoonLanguages.map(language => <LanguageCard
              key={language.id}
              language={language}
              isSelected={selectedLanguage?.id === language.id}
              onSelect={handleSelect}
              onStart={handleStart}
              arabic={arabic}
              courseAvailable={false}
            />)}
          </div>
        </>}
      </>
      : <p className="rounded-2xl border border-brand-100 bg-white p-8 text-center text-slate-500">
        {arabic
          ? "لا توجد لغة تطابق بحثك. جرّب مسح أحد عوامل التصفية."
          : "No languages match your search. Try clearing a filter."}
      </p>}
    <LearningTips
      language={selectedLanguage}
      onClose={() => {
        setSelectedLanguage(null);
        setStartedLanguageId(null);
      }}
      onStart={handleStart}
      sectionRef={tipsRef}
      hasStarted={selectedLanguage?.id === startedLanguageId}
      arabic={arabic}
    />
  </main>;
}
export default LanguagesPage;
