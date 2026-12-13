import "./Languages.css";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import LanguagesPage from "./LanguagesPage.jsx";
import WhyLearnPage from "../why-learn/WhyLearnPage.jsx";
import FindYourReasonPage from "../find-your-reason/FindYourReasonPage.jsx";
import ComparePage from "../compare/ComparePage.jsx";
import StudyPlanPage from "../study-plan/StudyPlanPage.jsx";
import ProgressPage from "../progress/ProgressPage.jsx";
import { useLanguagePreference } from "../../context/LanguagePreferenceContext.jsx";
import { availableCourseLanguageIds } from "../lessons/courseAvailability.js";

const pages = [
  { id: "languages", label: "Languages" },
  { id: "compare", label: "Compare" },
  { id: "plan", label: "Study plan" },
  { id: "progress", label: "My progress" },
  { id: "why", label: "Why learn?" },
  { id: "reason", label: "Find your reason" },
];

function LearningHub() {
  const { language } = useLanguagePreference();
  const arabic = language === "arabic";
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestedPage = searchParams.get("tool");
  const page = pages.some((item) => item.id === requestedPage) ? requestedPage : "languages";

  function goTo(id) {
    if (id === "languages") setSearchParams({});
    else setSearchParams({ tool: id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="learning-hub-shell">
      <div className="learning-hub-content">
      {page === "languages" && (
        <LanguagesPage
          onStartLearning={(language) => {
            if (availableCourseLanguageIds.has(language.id)) {
              navigate(`/lessons?language=${encodeURIComponent(language.name)}`);
            }
          }}
        />
      )}
      {page === "compare" && <ComparePage />}
      {page === "plan" && <StudyPlanPage />}
      {page === "progress" && <ProgressPage />}
      {page === "why" && <WhyLearnPage onNavigate={goTo} />}
      {page === "reason" && <FindYourReasonPage onNavigate={goTo} />}
      </div>

      <footer className="bg-brand-900 p-4 text-center text-brand-100">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="cursor-pointer text-brand-100 underline hover:text-white"
        >
          {arabic ? "العودة إلى الصفحة الرئيسية لـ Learnify" : "Back to Learnify home"}
        </button>
      </footer>
    </div>
  );
}

export default LearningHub;
