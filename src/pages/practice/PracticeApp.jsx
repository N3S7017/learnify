import './Practice.css';
import { storage } from "../account/storage.js";
import { mistakeKey } from "../quizzes/quizHelpers.js";
import Quiz from "../quizzes/Quiz.jsx";
import Review from "../review/Review.jsx";
import Progress from "../progress/Progress.jsx";
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguagePreference } from '../../context/LanguagePreferenceContext.jsx';
import WorldMap from "./WorldMap.jsx";
import CountryCard from "./CountryCard.jsx";
import { cardDetails } from './countries.js';
import { generateQuestions, shuffle } from '../quizzes/questions.js';
const key = 'learnify-progress-v2';
const links = [
  ['language-map', 'Practice'],
  ['review', 'Review'],
  ['quizzes', 'Quizzes'],
  ['progress', 'My Progress']
];
const cefrLevels = {
  A1: {
    label: 'Beginner',
    description: 'Understand and use familiar everyday words and simple phrases.'
  },
  A2: {
    label: 'Elementary',
    description: 'Communicate in simple routine tasks about familiar topics.'
  },
  B1: {
    label: 'Intermediate',
    description: 'Handle familiar situations and describe experiences in connected speech.'
  },
  B2: {
    label: 'Upper Intermediate',
    description: 'Understand more complex texts and communicate with greater fluency.'
  }
};
const arabicCefrLevels = {
  A1: {
    label: 'مبتدئ',
    description: 'فهم واستخدام كلمات مألوفة وعبارات يومية بسيطة.'
  },
  A2: {
    label: 'أساسي',
    description: 'التواصل في المهام اليومية البسيطة حول موضوعات مألوفة.'
  },
  B1: {
    label: 'متوسط',
    description: 'التعامل مع مواقف مألوفة ووصف التجارب بجمل مترابطة.'
  },
  B2: {
    label: 'فوق المتوسط',
    description: 'فهم نصوص أكثر تعقيداً والتواصل بطلاقة أكبر.'
  }
};

function empty() {
  return {
    history: [],
    mistakes: []
  };
}

// Map helpers


export default function PracticeApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    language: uiLanguage
  } = useLanguagePreference();
  const arabic = uiLanguage === 'arabic';
  const path = location.pathname;
  const currentPage = path === '/quizzes'
    ? 'quizzes'
    : path === '/review' ? 'review' : path === '/progress' ? 'progress' : 'practice';
  const requestedLanguage = new URLSearchParams(window.location.search).get('language');
  const initialCountry = Object.keys(cardDetails).find(item => cardDetails[item].language.toLowerCase() === requestedLanguage?.toLowerCase()) || 'Germany';
  const requestedSection = location.hash.slice(1);
  const [country, setCountry] = useState(initialCountry);
  const [level, setLevel] = useState('A1');
  const [saved, setSaved] = useState(loadProgress);
  const [storageError, setStorageError] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const language = cardDetails[country].language;
  useEffect(() => {
    const section = links.some(([id]) => id === requestedSection)
      ? requestedSection
      : currentPage === 'practice' ? null : currentPage;
    if (section) {
      requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({
        block: 'start'
      }));
    }
  }, [location.pathname, location.hash, currentPage, requestedSection]);

  // Load saved progress


  function loadProgress() {
    try {
      const data = JSON.parse(storage.getItem(key));
      if (data && Array.isArray(data.history) && Array.isArray(data.mistakes)) {
        return data;
      }
      return empty();
    } catch {
      return empty();
    }
  }

  // Save progress

  useEffect(() => {
    try {
      storage.setItem(key, JSON.stringify(saved));
    } catch {
      setStorageError(true);
    }
  }, [saved]);

  // Start a quiz


  function start(retry = false) {
    if (quiz && !window.confirm('Leave the current quiz?')) {
      return;
    }
    let questions = [];
    if (retry) {
      for (const mistake of saved.mistakes) {
        questions.push({
          ...mistake,
          options: shuffle(mistake.options)
        });
      }
      questions = shuffle(questions);
    } else {
      questions = generateQuestions({
        language: language,
        level: level
      });
    }
    if (questions.length === 0) {
      return;
    }
    setQuiz({
      language: language,
      level: level,
      questions: questions,
      index: 0,
      correct: 0,
      selected: null,
      retry: retry
    });
    if (retry && (currentPage === 'review' || currentPage === 'progress')) navigate('/quizzes');
    setResult(null);
    const section = document.getElementById('quizzes');
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  // Check answer


  function answer(option) {
    if (!quiz) {
      return;
    }
    const q = quiz.questions[quiz.index];
    if (quiz.selected !== null && (!quiz.retry || quiz.selected === q.answer || option === quiz.selected)) {
      return;
    }
    const correct = option === q.answer;
    let score = quiz.correct;
    if (correct) {
      score++;
    }
    setQuiz({
      ...quiz,
      selected: option,
      correct: score
    });
    setSaved(previous => {
      const mistakes = [];
      for (const item of previous.mistakes) {
        if (mistakeKey(item) !== mistakeKey(q)) {
          mistakes.push(item);
        }
      }
      if (!correct) {
        mistakes.push({
          ...q,
          selected: option
        });
      }
      return {
        ...previous,
        mistakes: mistakes
      };
    });
  }

  // Next question or finish quiz


  function next() {
    if (!quiz || quiz.selected === null || quiz.retry && quiz.selected !== quiz.questions[quiz.index].answer) {
      return;
    }
    if (quiz.index + 1 < quiz.questions.length) {
      setQuiz({
        ...quiz,
        index: quiz.index + 1,
        selected: null
      });
      return;
    }
    const total = quiz.questions.length;
    const correct = quiz.correct;
    const wrong = total - correct;
    const score = Math.round(correct / total * 100);
    const row = {
      language: quiz.language,
      level: quiz.level,
      correct: correct,
      total: total,
      wrong: wrong,
      score: score,
      date: new Date().toISOString()
    };
    if (!quiz.retry) {
      setSaved(previous => {
        return {
          ...previous,
          history: [...previous.history, row]
        };
      });
    }
    setResult(row);
    setQuiz(null);
  }

  // Reset progress


  function reset() {
    const confirmed = window.confirm(arabic ? 'هل تريد حذف كل تقدمك في التعلم؟' : 'Reset all learning progress?');
    if (confirmed) {
      setSaved(empty());
      setQuiz(null);
      setResult(null);
    }
  }
  return <div className="practice-app">
    <main>
      {/* Introduction */}
      {currentPage === 'practice'
        ? <section className="hero">
          <span className="hero-label">
            {arabic ? 'اكتشف • تعلّم • تدرّب' : 'EXPLORE • LEARN • PRACTICE'}
          </span>
          <h1>{arabic ? 'استكشف Learnify' : 'Explore Learnify'}</h1>
          <p>
            {arabic
              ? 'اختر بلداً واكتشف لغته وابدأ رحلة التعلم.'
              : 'Choose a country, discover its language, and start your learning journey.'}
          </p>
        </section>
        : currentPage === 'quizzes' && quiz
          ? null
          : <section className="hero focused-practice-heading">
            <span className="hero-label">{arabic ? 'مساحة التعلم • Learnify' : 'LEARNIFY • YOUR LEARNING SPACE'}</span>
            <h1>
              {arabic
                ? currentPage === 'quizzes'
                  ? 'الاختبارات'
                  : currentPage === 'review' ? 'مراجعة الأخطاء' : 'تقدمي'
                : currentPage === 'quizzes'
                  ? 'Quizzes'
                  : currentPage === 'review' ? 'Review mistakes' : 'My progress'}
            </h1>
            <p>
              {arabic
                ? currentPage === 'quizzes'
                  ? 'اختر اللغة والمستوى ثم اختبر ما تعلمته.'
                  : currentPage === 'review'
                    ? 'أعد مراجعة أخطائك وعزّز فهمك.'
                    : 'اطّلع على نتائج اختباراتك وسجل تعلمك.'
                : currentPage === 'quizzes'
                  ? 'Choose a language and level, then check what you know.'
                  : currentPage === 'review'
                    ? 'Revisit missed questions and strengthen your understanding.'
                    : 'See your quiz results and learning history.'}
            </p>
          </section>}
      {/* World map */}
      {currentPage === 'practice' && <section id="language-map">
        <h2>{arabic ? 'اختر اللغة' : 'Choose Your Language'}</h2>
        <p>{arabic ? 'اختر بلداً من الخريطة التفاعلية.' : 'Select a country on the interactive map.'}</p>
        <WorldMap
          selected={country}
          onSelect={setCountry}
        />
        <CountryCard
          country={country}
          level={level}
          arabic={arabic}
        />
        <div className="map-legend">
          <span>
            <i style={{
              background: '#3b82f6'
            }} />
            {arabic ? 'اللغات المتاحة' : 'Available Languages'}
          </span>
          <span>
            <i style={{
              background: '#93c5fd'
            }} />
            {arabic ? 'دول تتحدث هذه اللغة' : 'Countries Sharing This Language'}
          </span>
        </div>
      </section>}
      {/* Level selection */}
      {(currentPage === 'practice' || currentPage === 'quizzes' && !quiz) && <section id="language-level">
        {currentPage === 'quizzes' && <label htmlFor="quiz-language-select">{arabic ? 'اختر لغة' : 'Choose a language'}</label>}
        {currentPage === 'quizzes' && <select
          id="quiz-language-select"
          value={country}
          onChange={event => setCountry(event.target.value)}
        >
          {Object.entries(cardDetails).map(([name, detail]) => <option key={name} value={name}>{detail.language}</option>)}
        </select>}
        <h2>{arabic ? 'اختر مستواك' : 'Choose Your Level'}</h2>
        <select
          id="level-select"
          aria-label="Choose Your Level"
          value={level}
          onChange={event => setLevel(event.target.value)}
        >
          {Object.entries(cefrLevels).map(([code, levelInfo]) => <option key={code} value={code}>{code} — {arabic ? arabicCefrLevels[code].label : levelInfo.label}</option>)}
        </select>
        <p className="level-description">
          <strong>{level} — {arabic ? arabicCefrLevels[level].label : cefrLevels[level].label}:</strong>
          {" "}
          {arabic ? arabicCefrLevels[level].description : cefrLevels[level].description}
        </p>
      </section>}
      {/* Learning sections */}
      {currentPage === 'quizzes' && <Quiz
        language={language}
        level={level}
        quiz={quiz}
        result={result}
        start={start}
        answer={answer}
        next={next}
        storageError={storageError}
        arabic={arabic}
      />}
      {currentPage === 'review' && <Review
        mistakes={saved.mistakes}
        start={start}
        arabic={arabic}
      />}
      {currentPage === 'progress' && <Progress
        history={saved.history}
        mistakes={saved.mistakes}
        retryMistakes={() => start(true)}
        reset={reset}
        arabic={arabic}
      />}
    </main>
    <footer>
      <p>{arabic ? 'Learnify — تعلّم بلا حدود.' : 'Learnify — Learn Without Borders.'}</p>
    </footer>
  </div>;
}
