import { AccountMenu } from "./pages/account/Account.jsx";
import { lazy, Suspense } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/main-page/Home.jsx";
import LearningHub from "./pages/languages/LearningHub.jsx";
import Tests from "./pages/tests/Tests.jsx";
import { useLanguagePreference } from "./context/LanguagePreferenceContext.jsx";

const PracticeApp = lazy(() => import("./pages/practice/PracticeApp.jsx"));
const WayLearningApp = lazy(() => import("./pages/lessons/WayLearningApp.jsx"));

const siteLinks = [
  { id: "home", label: "Home", to: "/" },
  { id: "languages", label: "Languages", to: "/languages" },
  { id: "lessons", label: "Lessons", to: "/lessons" },
  { id: "practice", label: "Practice", to: "/practice#language-map" },
  { id: "review", label: "Review", to: "/review" },
  { id: "quizzes", label: "Quizzes", to: "/quizzes" },
  { id: "compare", label: "Compare", to: "/languages?tool=compare" },
  { id: "plan", label: "Study plan", to: "/languages?tool=plan" },
  { id: "progress", label: "My progress", to: "/progress" },
  { id: "why", label: "Why learn?", to: "/languages?tool=why" },
  { id: "reason", label: "Find your reason", to: "/languages?tool=reason" },
];

function SiteHeader() {
  const location = useLocation();
  const { language } = useLanguagePreference();
  const tool = new URLSearchParams(location.search).get("tool");
  const section = location.hash.slice(1);
  let activeId = "";

  if (location.pathname === "/") activeId = "home";
  else if (location.pathname === "/languages") activeId = tool || "languages";
  else if (location.pathname === "/lessons") activeId = "lessons";
  else if (location.pathname === "/practice") {
    activeId = section === "review" || section === "quizzes" || section === "progress"
      ? section
      : "practice";
  } else if (location.pathname === "/quizzes") activeId = "quizzes";
  else if (location.pathname === "/review") activeId = "review";
  else if (location.pathname === "/progress") activeId = "progress";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gradient-to-r from-brand-900 via-brand-800 to-brand-600 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link to="/" className="shrink-0 text-2xl font-extrabold tracking-tight text-white">
          Learn<span className="text-violet-200">ify</span>
        </Link>
        <nav className="flex flex-1 flex-wrap items-center justify-center gap-1.5" aria-label="Main navigation">
          {siteLinks.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              aria-current={activeId === item.id ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                activeId === item.id
                  ? "bg-white text-brand-900 shadow-sm"
                  : "text-white/90 hover:bg-white/15 hover:text-white"
              }`}
            >
              {language === "arabic" ? ({
                home: "الرئيسية", languages: "اللغات", lessons: "الدروس", practice: "تدريب",
                review: "مراجعة", quizzes: "اختبارات", compare: "مقارنة", plan: "خطة الدراسة",
                progress: "تقدمي", why: "لماذا نتعلم؟", reason: "اختر هدفك",
              }[item.id]) : item.label}
            </Link>
          ))}
        </nav>
        <AccountMenu />
      </div>
    </header>
  );
}

function App() {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<main className="mx-auto max-w-5xl p-8 text-center">Loading Learnify…</main>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/languages" element={<LearningHub />} />
          <Route path="/lessons" element={<WayLearningApp />} />
          <Route path="/practice" element={<PracticeApp />} />
          <Route path="/quizzes" element={<PracticeApp />} />
          <Route path="/review" element={<PracticeApp />} />
          <Route path="/progress" element={<PracticeApp />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
