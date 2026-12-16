# Learnify source guide

Each folder under `src/pages/` contains the markup, behavior and page-specific styling for that feature. Open the JSX file first. React combines HTML-like markup with JavaScript in the same file. Tailwind utility classes are written directly in JSX. Pages using only those utilities have no separate stylesheet.

| Folder | Start here | Related files in the same folder |
| --- | --- | --- |
| main-page | Home.jsx | Home.css, Resume.jsx |
| account | Account.jsx | account.css, storage.js |
| languages | LanguagesPage.jsx | Languages.css, languagesData.js, arabic.js, LearningHub.jsx |
| lessons | WayLearningApp.jsx | index.css, lessonChecks.js, lessonLabels.js, courseAvailability.js, data.ts, shopping.jsx, components/, content/ |
| practice | PracticeApp.jsx | Practice.css, WorldMap.jsx, CountryCard.jsx, countries.js, mapData.js, images/ |
| quizzes | Quiz.jsx | Quiz.css, questions.js, quizHelpers.js |
| review | Review.jsx | Review.css |
| progress | Progress.jsx for /progress | Progress.css, ProgressPage.jsx for the Languages progress tool |
| compare | ComparePage.jsx | Tailwind styles in JSX |
| study-plan | StudyPlanPage.jsx | StudyPlan.css |
| why-learn | WhyLearnPage.jsx | arabic.js |
| find-your-reason | FindYourReasonPage.jsx | arabic.js |
| tests | Tests.jsx | Tests.css |

## Shared code

- The project root contains the single HTML entry point, `index.html`. It loads `src/main.jsx`. The shared navigation and URL routes live in `src/App.jsx`.
- `src/index.css` defines the site theme and shared controls. `src/context/LanguagePreferenceContext.jsx` handles the interface language.
- `languages/LearningHub.jsx` selects tools opened from Languages. Compare and Study Plan reuse the language catalog and translations.
- `lessons/content/` contains one file per language. Keep the order aligned with `lessons/data.ts` because saved progress uses lesson indexes.
- `practice/PracticeApp.jsx` manages the shared learning session for Practice, Quizzes, Review and Progress. Their common styles live in `practice/Practice.css`. Lessons and quizzes share the quiz question bank.
- `account/storage.js` handles guest and signed-in progress. The server code and database queries stay outside the browser source in the root `backend/` folder.

Run `npm run dev` for development, `node backend/test.mjs` for the account checks, and `npm run build` to regenerate the production files in `dist/`.
