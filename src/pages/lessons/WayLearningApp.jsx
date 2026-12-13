import { countries, capitals, codes, levels, types, arabicLevels, arabicTypes, arabicTitles, arabicUi } from './lessonLabels.js';
import { getLessonCheck, makePlacementQuestions, dateKey } from './lessonChecks.js';
import { storage } from "../account/storage.js";
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './index.css';
import { languages } from './data.ts';
import Progress from './components/Progress.jsx';
import LessonContent from './components/LessonContent.jsx';
import LanguageInfo from './components/LanguageInfo.jsx';
import CountryContent from './components/CountryContent.jsx';
import { useLanguagePreference } from '../../context/LanguagePreferenceContext.jsx';
import { COURSE_HISTORY_KEY, COURSE_PROGRESS_KEY } from './courseAvailability.js';
const LESSON_LABELS_KEY = 'learnify-lesson-labels-v1';
const LEVEL_ACCESS_KEY = 'learnify-level-access-v1';
function readStoredArray(key, fallback) {
  try {
    const parsed = JSON.parse(storage.getItem(key));
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function readLessonProgress() {
  try {
    const saved = JSON.parse(storage.getItem(COURSE_PROGRESS_KEY));
    if (Array.isArray(saved)) return Object.fromEntries(languages.map((item, index) => [
      item.name.toLowerCase(),
      Array.from({
        length: Math.max(0, Number(saved[index]) || 0)
      }, (_, lessonIndex) => lessonIndex)
    ]));
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function readStoredObject(key) {
  try {
    const value = JSON.parse(storage.getItem(key));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function WayLearningApp() {
  const [params] = useSearchParams();
  const arabic = useLanguagePreference().language === 'arabic';
  const requested = params.get('language');
  let selected = requested;
  if (selected === null) {
    try {
      selected = storage.getItem('learnify-course');
    } catch {/* Storage is optional. */}
  }
  const index = languages.findIndex(item => item.name.toLowerCase() === selected?.toLowerCase());
  useEffect(() => {
    if (index >= 0 && requested) {
      try {
        storage.setItem('learnify-course', languages[index].name);
      } catch {/* Keep the URL selection. */}
    }
  }, [index, requested]);
  if (index < 0) return <main className="course-prompt" dir={arabic ? 'rtl' : 'ltr'}>
    <h1>{arabic ? 'لم تختر لغة للتعلّم بعد' : 'You haven’t chosen a language yet'}</h1>
    <p>
      {arabic
        ? 'اختر اللغة التي تريد تعلّمها ثم عُد إلى الدروس.'
        : 'Choose a language to learn, then come back here for your lessons.'}
    </p>
    <Link to="/languages">{arabic ? 'اختر لغة' : 'Choose a language'}</Link>
  </main>;
  return <Course key={index} initialLanguage={index} resume={params.has("resume")} requestedLevel={params.get('level')} arabic={arabic} />;
}

function Course({
  resume,
  initialLanguage,
  requestedLevel,
  arabic
}) {
  const [language, setLanguage] = useState(initialLanguage);
  const [page, setPage] = useState('home');
  const requestedLevelIndex = ['A1', 'A2', 'B1', 'B2'].indexOf(requestedLevel);
  const initialCourseId = languages[initialLanguage].name.toLowerCase();
  const [levelAccess, setLevelAccess] = useState(readStoredObject(LEVEL_ACCESS_KEY));
  const [level, setLevel] = useState(() => Math.min(requestedLevelIndex >= 0 ? requestedLevelIndex : 0, Number(readStoredObject(LEVEL_ACCESS_KEY)[initialCourseId]) || 0));
  const [placement, setPlacement] = useState(null);
  const [lesson, setLesson] = useState(0);
  const [lessonAnswer, setLessonAnswer] = useState('');
  const [lessonQuestionIndex, setLessonQuestionIndex] = useState(0);
  const [lessonUnderstanding, setLessonUnderstanding] = useState(false);
  const [lessonCheckFeedback, setLessonCheckFeedback] = useState('');
  const [progress, setProgress] = useState(readLessonProgress);
  const [lessonLabels, setLessonLabels] = useState(() => readStoredObject(LESSON_LABELS_KEY));
  const [courseHistory, setCourseHistory] = useState(() => readStoredArray(COURSE_HISTORY_KEY, []));
  useEffect(() => {
    storage.setItem(COURSE_PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);
  useEffect(() => {
    storage.setItem(LESSON_LABELS_KEY, JSON.stringify(lessonLabels));
  }, [lessonLabels]);
  useEffect(() => {
    storage.setItem(COURSE_HISTORY_KEY, JSON.stringify(courseHistory));
  }, [courseHistory]);
  useEffect(() => {
    storage.setItem(LEVEL_ACCESS_KEY, JSON.stringify(levelAccess));
  }, [levelAccess]);
  const [query, setQuery] = useState('');
  const [searchText, setSearchText] = useState('');

  function changeSearch(value) {
    setSearchText(value);
    if (value.trim() === '') setQuery('');
  }

  function runSearch() {
    setQuery(searchText);
  }
  const data = languages[language];
  const currentLessonTitle = arabic ? arabicTitles[data.titles[lesson]] || data.titles[lesson] : data.titles[lesson];
  const courseId = data.name.toLowerCase();
  const completedLessons = new Set(Array.isArray(progress[courseId]) ? progress[courseId] : []);
  const completed = completedLessons.size;
  const total = data.titles.length;
  const highestUnlockedLevel = Number(levelAccess[courseId]) || 0;

  function requestLevel(j) {
    if (j <= highestUnlockedLevel) {
      setLevel(j);
      return;
    }
    const questions = makePlacementQuestions(data.name, j);
    setPlacement({
      target: j,
      questions,
      index: 0,
      correctByLevel: {},
      selected: null,
      result: null
    });
  }

  function answerPlacement(option) {
    if (!placement || placement.selected !== null) return;
    const current = placement.questions[placement.index];
    const correct = option === current.answer;
    setPlacement(previous => ({
      ...previous,
      selected: option,
      correctByLevel: correct
        ? {
          ...previous.correctByLevel,
          [current.levelIndex]: (previous.correctByLevel[current.levelIndex] || 0) + 1
        }
        : previous.correctByLevel
    }));
  }

  function advancePlacement() {
    if (!placement) return;
    if (placement.index < placement.questions.length - 1) {
      setPlacement(previous => ({
        ...previous,
        index: previous.index + 1,
        selected: null
      }));
      return;
    }
    const passed = Array.from({
      length: placement.target
    }, (_, index) => index).every(index => {
      const totalForLevel = placement.questions.filter(question => question.levelIndex === index).length;
      return totalForLevel > 0 && (placement.correctByLevel[index] || 0) >= Math.ceil(totalForLevel * 2 / 3);
    });
    if (passed) {
      setLevelAccess(previous => ({
        ...previous,
        [courseId]: Math.max(Number(previous[courseId]) || 0, placement.target)
      }));
      setLevel(placement.target);
      setPlacement(null);
    } else setPlacement(previous => ({
      ...previous,
      result: 'failed'
    }));
  }

  function retryPlacement() {
    if (placement) requestLevel(placement.target);
  }
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, [page, language, lesson]);

  function chooseLanguage(i) {
    setLanguage(i);
    setPage('home');
    setQuery('');
    setSearchText('');
    setLevel(0);
    setPlacement(null);
  }

  function chooseCountry(i) {
    setLanguage(i);
    setPage('country');
    setQuery('');
    setSearchText('');
  }

  function start(j) {
    let n = 0;
    for (let i = 0; i < j; i++) {
      n += data.sizes[i];
    }
    return n;
  }

  function levelCount(j) {
    let n = 0;
    for (let i = start(j); i < start(j) + data.sizes[j]; i++) {
      if (completedLessons.has(i)) n++;
    }
    return n;
  }

  function isUnlocked(i) {
    if (i < 0 || i >= total) return false;
    let activeLevel = 0;
    for (let j = 0; j < 4; j++) {
      if (i >= start(j) && i < start(j) + data.sizes[j]) {
        activeLevel = j;
        break;
      }
    }
    if (activeLevel > highestUnlockedLevel) return false;
    if (completedLessons.has(i) || i === start(activeLevel)) return true;
    for (let j = start(activeLevel); j < i; j++) {
      if (!completedLessons.has(j)) return false;
    }
    return true;
  }

  function status(i) {
    if (completedLessons.has(i)) return 'Completed';
    return isUnlocked(i) ? 'Unlocked' : 'Locked';
  }

  useEffect(() => {
    if (!resume) return;
    const saved = storage.getItem("learnify-resume-" + data.name);
    if (saved) openLesson(Number(saved));
  }, []);

  useEffect(() => {
    if (page === "lesson") storage.setItem("learnify-resume-" + data.name, String(lesson));
  }, [page, lesson, data.name]);

  function openLesson(i) {
    if (!isUnlocked(i)) return;
    for (let j = 0; j < 4; j++) {
      if (i >= start(j) && i < start(j) + data.sizes[j]) setLevel(j);
    }
    setLesson(i);
    setLessonAnswer('');
    setLessonQuestionIndex(0);
    setLessonUnderstanding(false);
    setLessonCheckFeedback('');
    setPage('lesson');
  }

  function continueLessonIndex() {
    for (let i = 0; i < total; i++) {
      if (!completedLessons.has(i) && isUnlocked(i)) return i;
    }
    return -1;
  }

  function lessonLabelKey(i) {
    return `${courseId}:${i}`;
  }

  function setLessonLabel(i, value) {
    setLessonLabels(previous => ({
      ...previous,
      [lessonLabelKey(i)]: value
    }));
  }

  function finish(next) {
    if (!lessonUnderstanding) return;
    storage.setItem("learnify-resume-" + data.name, lesson + 1 < total ? String(lesson + 1) : "");
    storage.setItem("learnify-part-" + language + "-" + lesson, "0");
    const wasComplete = completedLessons.has(lesson);
    if (!wasComplete) {
      setProgress(previous => ({
        ...previous,
        [courseId]: [...new Set([...(Array.isArray(previous[courseId]) ? previous[courseId] : []), lesson])].sort((a, b) => a - b)
      }));
      setCourseHistory(previous => [
        ...previous,
        {
          language: data.name,
          languageId: courseId,
          lessonTitle: data.titles[lesson],
          arabicLessonTitle: arabicTitles[data.titles[lesson]] || data.titles[lesson],
          lessonIndex: lesson,
          completedAt: new Date().toISOString(),
          dayKey: dateKey()
        }
      ].slice(-300));
    }
    if (next && lesson + 1 < total) {
      let id = lesson + 1;
      setLesson(id);
      setLessonAnswer('');
      setLessonQuestionIndex(0);
      setLessonUnderstanding(false);
      setLessonCheckFeedback('');
      for (let j = 0; j < 4; j++) {
        if (id >= start(j) && id < start(j) + data.sizes[j]) setLevel(j);
      }
    } else {
      setPage('board');
    }
  }
  const results = data.titles.map((title, index) => ({
    title,
    index
  })).filter(({
    title,
    index
  }) => query.trim() && `${title} ${lessonLabels[lessonLabelKey(index)] || ''}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const lessonCheck = getLessonCheck(data, lesson, arabic);
  const currentLessonQuestion = lessonCheck.questions[lessonQuestionIndex] || lessonCheck.questions[0];
  return <div className={`lesson-app ${arabic ? 'learner-arabic' : ''}`}>
    <div className="site-shell">
      <main className="dashboard">
        {arabic && page === 'lesson' && <p className="arabic-mode-note" dir="rtl">تم عرض الشرح العربي المتوفر، مع إبقاء مفردات وأمثلة اللغة المستهدفة للتدريب.</p>}
        {page === 'home' && <>
          <div className="top-heading">
            <h1>{data.name} {arabic ? '— مسار التعلم' : 'Learning Dashboard'}</h1>
            <div className="top-search">
              <input
                id="lessonSearch"
                aria-label={arabic ? 'ابحث في الدروس' : 'Search lessons'}
                value={searchText}
                placeholder={arabic ? 'ابحث في الدروس أو تسمياتك...' : 'Search lessons or your labels...'}
                onChange={event => changeSearch(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter') runSearch();
                }}
              />
              <button onClick={runSearch}>{arabic ? 'بحث' : 'Search'}</button>
            </div>
          </div>
          <p className="intro">{arabic ? arabicUi['Your language learning journey'] : 'Your language learning journey'}</p>
          {query.trim() !== '' && <section className="dash-panel">
            <p>{results.length} {arabic ? 'درساً تم العثور عليها' : 'lessons found'}</p>
            {results.map(({
              title,
              index
            }) => <div className="resource-item" key={index}>
              <p><strong>{arabic ? arabicTitles[title] || title : title}</strong>{lessonLabels[lessonLabelKey(index)] && <span className="lesson-label-chip">{lessonLabels[lessonLabelKey(index)]}</span>} — {arabic ? arabicUi[status(index)] || status(index) : status(index)}</p>
              <button disabled={!isUnlocked(index)} onClick={() => openLesson(index)}>
                {arabic ? 'افتح الدرس' : 'Open Lesson'}
              </button>
            </div>)}
          </section>}
          <div className="dash-layout">
            <div className="dash-side">
              <section className="dash-panel progress-panel">
                <h2>{arabic ? 'تقدمك في اللغة' : 'Course Progress'}</h2>
                <div className="progress-circle">
                  <p>{Math.round(completed * 100 / total)}%</p>
                </div>
                <Progress completed={completed} total={total} arabic={arabic} />
              </section>
              <LanguageInfo language={language} arabic={arabic} />
            </div>
            <div className="dash-main">
              {completed > 0 && continueLessonIndex() >= 0 && <section className="dash-panel learning-tools">
                <h2>{arabic ? 'تابع التعلم' : 'Continue Learning'}</h2>
                <p>
                  {arabic
                    ? arabicTitles[data.titles[continueLessonIndex()]] || data.titles[continueLessonIndex()]
                    : data.titles[continueLessonIndex()]}
                </p>
                <button onClick={() => openLesson(continueLessonIndex())}>{arabic ? 'تابع الدرس' : 'Continue Lesson'}</button>
              </section>}
              <h2>{arabic ? 'اختر مستواك' : 'Choose your level'}</h2>
              <div className="level-picker-grid">
                {levels.map((name, j) => <button
                  type="button"
                  key={j}
                  aria-pressed={level === j}
                  aria-label={`${name}${j > highestUnlockedLevel ? arabic ? '، يتطلب اختبار تحديد المستوى' : ', placement check required' : ''}`}
                  className={`level-choice ${level === j ? 'active' : ''} ${j > highestUnlockedLevel ? 'level-choice-locked' : ''}`}
                  onClick={() => requestLevel(j)}
                >
                  <span className="block">{['A1', 'A2', 'B1', 'B2'][j]}</span>
                  <small>{arabic ? arabicLevels[j].split(' – ')[1] : name.split(' – ')[1]}</small>
                  {j > highestUnlockedLevel && <small className="level-lock-hint">{arabic ? 'اختبار مطلوب' : 'Check required'}</small>}
                </button>)}
              </div>
              <section className="level-overview">
                <h2>{arabic ? arabicLevels[level] : levels[level]}</h2>
                <p className="types">{arabic ? arabicTypes[level] : types[level]}</p>
                <Progress completed={levelCount(level)} total={data.sizes[level]} arabic={arabic} />
                <div className="level-overview-actions">
                  <button onClick={() => setPage('board')}>{arabic ? 'عرض الدروس' : 'View Lessons'}</button>
                  <button
                    onClick={() => openLesson((() => {
                      for (let i = start(level); i < start(level) + data.sizes[level]; i++) {
                        if (!completedLessons.has(i)) return i;
                      }
                      return start(level);
                    })())}
                  >
                    {arabic ? 'ابدأ التعلم' : 'Start Learning'}
                  </button>
                </div>
              </section>
              <div className="course-facts">
                <LanguageInfo language={language} arabic={arabic} facts />
              </div>
            </div>
          </div>
        </>}
        {page === 'board' && <>
          <button onClick={() => setPage('home')}>{arabic ? 'العودة إلى المستويات' : 'Back to levels'}</button>
          <h1>{arabic ? 'دروس المستوى' : 'Level lessons'}</h1>
          <p>{arabic ? arabicLevels[level] : levels[level]} — {arabic
            ? 'تعلّم الدروس بالترتيب داخل هذا المستوى'
            : 'The first lesson in each level is open. Complete lessons in order within this level.'}</p>
          <Progress completed={levelCount(level)} total={data.sizes[level]} arabic={arabic} />
          <div className="tiles">
            {data.titles.map((title, i) => i >= start(level) && i < start(level) + data.sizes[level] && <div className="tile" key={i}>
              <h2>{i - start(level) + 1}</h2>
              <p>{arabic ? arabicUi[status(i)] || status(i) : status(i)}</p>
              <h3>{arabic ? arabicTitles[title] || title : title}</h3>
              <label className="lesson-label-field">
                <span>{arabic ? 'تسميتك الخاصة' : 'Your label'}</span>
                <input
                  className="tile-label-input"
                  value={lessonLabels[lessonLabelKey(i)] || ''}
                  onChange={event => setLessonLabel(i, event.target.value)}
                  placeholder={arabic ? 'أضف تسمية' : 'Add a label'}
                />
              </label>
              <button disabled={!isUnlocked(i)} onClick={() => openLesson(i)}>{arabic ? 'افتح الدرس' : 'Open Lesson'}</button>
            </div>)}
          </div>
        </>}
        {page === 'lesson' && <div className="lesson">
          <button onClick={() => setPage('board')}>{arabic ? 'العودة إلى الدروس' : 'Back to lessons'}</button>
          <div className="lesson-body" dir={arabic ? 'rtl' : 'ltr'}>
            <LessonContent
              key={language + "-" + lesson}
              language={language}
              lesson={lesson}
              arabic={arabic}
              title={currentLessonTitle}
            />
          </div>
          <section className="lesson-checkpoint" dir={arabic ? 'rtl' : 'ltr'}>
            <h2>{arabic ? 'تحقق من فهمك' : 'Check your understanding'}</h2>
            <p>{arabic ? 'أجب عن الأسئلة القصيرة للمتابعة.' : 'Answer these short questions to continue.'}</p>
            <p className="lesson-question-count">
              {arabic
                ? `السؤال ${lessonQuestionIndex + 1} من ${lessonCheck.questions.length}`
                : `Question ${lessonQuestionIndex + 1} of ${lessonCheck.questions.length}`}
            </p>
            <strong>{currentLessonQuestion.question}</strong>
            <div className="lesson-checkpoint-options">
              {currentLessonQuestion.options.map((option, index) => <button
                type="button"
                key={`${option}-${index}`}
                aria-pressed={lessonAnswer === option}
                className={lessonAnswer === option ? 'selected' : ''}
                onClick={() => {
                  setLessonAnswer(option);
                  const correct = option === currentLessonQuestion.answer;
                  if (!correct) {
                    setLessonUnderstanding(false);
                    setLessonCheckFeedback(arabic ? 'حاول مرة أخرى.' : 'Try again.');
                    return;
                  }
                  if (lessonQuestionIndex + 1 < lessonCheck.questions.length) {
                    setLessonAnswer('');
                    setLessonQuestionIndex(value => value + 1);
                    setLessonUnderstanding(false);
                    setLessonCheckFeedback(arabic ? 'إجابة صحيحة! إليك السؤال التالي.' : 'Correct! Here is the next question.');
                  } else {
                    setLessonUnderstanding(true);
                    setLessonCheckFeedback(arabic ? 'إجابات صحيحة! يمكنك المتابعة.' : 'Correct! You can continue.');
                  }
                }}
              >
                {option}
              </button>)}
            </div>
            <p className="lesson-check-feedback" aria-live="polite">{lessonCheckFeedback}</p>
          </section>
          <div className="lesson-navigation">
            <button disabled={!isUnlocked(lesson - 1)} onClick={() => openLesson(lesson - 1)}>
              {arabic ? 'الدرس السابق' : 'Previous Lesson'}
            </button>
            <button disabled={!lessonUnderstanding} onClick={() => finish(false)}>
              {arabic ? 'أكمل وعد إلى الدروس' : 'Complete & return to lessons'}
            </button>
            <button disabled={!lessonUnderstanding} onClick={() => finish(true)}>
              {arabic ? 'أكمل وانتقل للتالي' : 'Complete & Next'}
            </button>
          </div>
        </div>}
        {page === 'cultures' && <>
          <h1>{arabic ? 'استكشف اللغات والثقافات' : 'Explore Languages & Cultures'}</h1>
          <p className="intro">
            {arabic
              ? 'اختر بلداً لاكتشاف تراثه وتقاليده وطعامه.'
              : 'Choose a country to discover its heritage, traditions and food.'}
          </p>
          <div className="culture-grid">
            {countries.map((country, i) => <section key={i} className="dash-panel culture-card">
              <h2>{codes[i]} · {country}</h2>
              <p>{arabic ? 'العاصمة:' : 'Capital:'} {capitals[i]}</p>
              <button className="culture-link" onClick={() => chooseCountry(i)}>
                {arabic ? `اكتشف ${country}` : `Discover ${country}`}
              </button>
            </section>)}
          </div>
        </>}
        {page === 'country' && <>
          <button onClick={() => setPage('cultures')}>{arabic ? 'العودة إلى اللغات' : 'Back to Languages'}</button>
          <div className="country-nav">
            {countries.map((country, i) => <button key={i} className="culture-link" onClick={() => chooseCountry(i)}>{codes[i]} · {country}</button>)}
          </div>
          <CountryContent language={language} />
          <button className="culture-link" onClick={() => chooseLanguage(language)}>
            {arabic ? `تعلّم ${data.name}` : `Learn ${data.name}`}
          </button>
        </>}
        {placement && <div className="placement-backdrop">
          <section
            className="placement-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="placement-title"
            dir={arabic ? 'rtl' : 'ltr'}
          >
            <button
              className="placement-close"
              type="button"
              onClick={() => setPlacement(null)}
              aria-label={arabic ? 'إغلاق' : 'Close'}
            >×</button>
            {placement.result === 'failed'
              ? <>
                <h2 id="placement-title">{arabic ? 'حاول مرة أخرى' : 'Keep practicing'}</h2>
                <p>
                  {arabic
                    ? 'أكمل بعض الأسئلة الإضافية من المستوى السابق ثم أعد المحاولة.'
                    : 'You need at least 2 correct answers in each previous level. Review those lessons and try again.'}
                </p>
                <div className="placement-actions">
                  <button type="button" onClick={retryPlacement}>{arabic ? 'إعادة الاختبار' : 'Retry check'}</button>
                  <button type="button" onClick={() => setPlacement(null)}>{arabic ? 'العودة إلى A1' : 'Stay at A1'}</button>
                </div>
              </>
              : <>
                <p className="placement-kicker">{arabic ? 'اختبار تحديد المستوى' : 'LEVEL CHECK'}</p>
                <h2 id="placement-title">
                  {arabic
                    ? `تحقق من معرفتك قبل ${arabicLevels[placement.target].split(' – ')[0]}`
                    : `Show what you know before ${levels[placement.target].split(' – ')[0]}`}
                </h2>
                <p>
                  {arabic
                    ? 'أجب عن أسئلة من كل مستوى سابق. تحتاج إلى إجابتين صحيحتين من أصل ثلاث في كل مستوى.'
                    : 'Answer questions from every earlier level. You need at least 2 of 3 correct in each level to unlock this one.'}
                </p>
                <p className="placement-progress">
                  {arabic
                    ? `السؤال ${placement.index + 1} من ${placement.questions.length} · ${placement.questions[placement.index]?.levelCode}`
                    : `Question ${placement.index + 1} of ${placement.questions.length} · ${placement.questions[placement.index]?.levelCode}`}
                </p>
                <strong className="placement-question">{placement.questions[placement.index]?.question}</strong>
                <div className="placement-options">
                  {placement.questions[placement.index]?.options.map((option, index) => <button
                    type="button"
                    key={`${option}-${index}`}
                    className={placement.selected === option ? 'selected' : ''}
                    disabled={placement.selected !== null}
                    onClick={() => answerPlacement(option)}
                  >
                    {option}
                  </button>)}
                </div>
                {placement.selected !== null && <p
                  className={`placement-feedback ${placement.selected === placement.questions[placement.index]?.answer ? 'correct' : 'incorrect'}`}
                >
                  {placement.selected === placement.questions[placement.index]?.answer
                    ? arabic ? 'إجابة صحيحة' : 'Correct'
                    : arabic ? 'ليست هذه الإجابة الصحيحة' : 'Not quite'}
                </p>}
                <div className="placement-actions">
                  <button type="button" disabled={placement.selected === null} onClick={advancePlacement}>
                    {placement.index === placement.questions.length - 1
                      ? arabic ? 'إنهاء الاختبار' : 'Finish check'
                      : arabic ? 'التالي' : 'Continue'}
                  </button>
                  <button className="placement-secondary" type="button" onClick={() => setPlacement(null)}>
                    {arabic ? 'ليس الآن' : 'Not now'}
                  </button>
                </div>
              </>}
          </section>
        </div>}
      </main>
    </div>
    <footer className="learnify-footer">
      {arabic ? 'Learnify — تعلّم بلا حدود.' : 'Learnify — Learn Without Borders.'}
    </footer>
  </div>;
}
export default WayLearningApp;
