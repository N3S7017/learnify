import { Resume } from "./Resume.jsx";
import './Home.css';
import { useNavigate } from 'react-router-dom';
import { languages as languageOptions } from '../languages/languagesData.js';
import { useLanguagePreference } from '../../context/LanguagePreferenceContext.jsx';
const preferredOptions = languageOptions.filter(({
  id
}) => id === 'english' || id === 'arabic');

function Home() {
  const navigate = useNavigate();
  const {
    language: preferredLanguage,
    setLanguage
  } = useLanguagePreference();
  const isArabic = preferredLanguage === 'arabic';
  return <div className="app home-page">
    <Resume />
    {/* Languages Section */}
    <section className="languages" id="languages">
      <div className="section-heading">
        <span>{isArabic ? 'ابدأ رحلتك' : 'YOUR LEARNING PREFERENCE'}</span>
        <h2>{isArabic ? 'اختر اللغة التي تعرفها' : 'Choose the Language You Know'}</h2>
        <p>
          {isArabic
            ? 'سنستخدمها كلغة أساسية للتعلم والشرح.'
            : 'Choose the language you understand best for learning and explanations.'}
        </p>
      </div>
      <div className="language-grid">
        {preferredOptions.map(item => <button
          type="button"
          key={item.id}
          className={`language-card ${preferredLanguage === item.id ? 'is-selected' : ''}`}
          aria-pressed={preferredLanguage === item.id}
          onClick={() => setLanguage(item.id)}
        >
          <h3 lang={item.id === "arabic" ? "ar" : "en"}>{item.nativeName}</h3>
          <p aria-hidden="true">{item.id === "arabic" ? "SA" : "GB"}</p>
          <small>
            {preferredLanguage === item.id
              ? isArabic ? 'اللغة المختارة' : 'Selected'
              : isArabic ? 'اختر هذه اللغة' : 'Use this language'}
          </small>
        </button>)}
      </div>
    </section>
    {/* Hero Section */}
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="welcome-tag">
          {isArabic ? '🌍 رحلتك تبدأ هنا' : '🌍 YOUR JOURNEY STARTS HERE'}
        </span>
        <h1>
          {isArabic ? 'تعلّم لغة جديدة.' : 'Learn a New Language.'}
          <span>{isArabic ? ' وافتح عالماً جديداً.' : ' Open a New World.'}</span>
        </h1>
        <p>
          {isArabic
            ? 'اكتشف ثقافات جديدة وتواصل مع الناس وابنِ مستقبلك بتعلّم لغة جديدة مع Learnify.'
            : 'Discover new cultures, connect with people, and build your future by learning a new language with Learnify.'}
        </p>
        <div className="hero-buttons">
          <button className="start-btn" onClick={() => navigate('/languages')}>
            {isArabic ? 'ابدأ التعلم ←' : 'Start Learning →'}
          </button>
          <button className="explore-btn" onClick={() => navigate('/languages')}>
            {isArabic ? 'استكشف اللغات' : 'Explore Languages'}
          </button>
        </div>
        <div className="stats">
          <div>
            <h3>9</h3>
            <p>{isArabic ? 'لغة' : 'Languages'}</p>
          </div>
          <div>
            <h3>5K+</h3>
            <p>{isArabic ? 'متعلم' : 'Learners'}</p>
          </div>
          <div>
            <h3>100%</h3>
            <p>{isArabic ? 'رحلة تعلم' : 'Learning Journey'}</p>
          </div>
        </div>
      </div>
      <div className="hero-image">
        <div className="globe">🌎</div>
        <div className="floating-card card-one">
            🇬🇧 English
          </div>
        <div className="floating-card card-two">
            🇪🇸 Spanish
          </div>
        <div className="floating-card card-three">
            🇫🇷 French
          </div>
      </div>
    </section>
    {/* Features Section */}
    <section className="features" id="features">
      <div className="section-heading">
        <span>{isArabic ? 'لماذا Learnify؟' : 'WHY LEARNIFY?'}</span>
        <h2>{isArabic ? 'تعلّم بذكاء، لا بمشقة' : 'Learn Smarter, Not Harder'}</h2>
      </div>
      <div className="feature-grid">
        <div className="feature-card">
          <div>📚</div>
          <h3>{isArabic ? 'دروس سهلة' : 'Easy Lessons'}</h3>
          <p>{isArabic ? 'دروس واضحة تناسب جميع المتعلمين.' : 'Simple lessons designed for every learner.'}</p>
        </div>
        <div className="feature-card">
          <div>🎯</div>
          <h3>{isArabic ? 'تابع تقدمك' : 'Track Progress'}</h3>
          <p>{isArabic ? 'تابع رحلة تعلمك واستمر في التحسن.' : 'Follow your learning journey and improve.'}</p>
        </div>
        <div className="feature-card">
          <div>🏆</div>
          <h3>{isArabic ? 'اختبر نفسك' : 'Test Yourself'}</h3>
          <p>
            {isArabic
              ? 'مارس مهاراتك من خلال اختبارات تفاعلية.'
              : 'Practice your skills with interactive quizzes.'}
          </p>
        </div>
      </div>
    </section>
    {/* Footer */}
    <footer className="footer">
      <h2>Learn<span>ify.</span></h2>
      <p>{isArabic ? 'تعلّم اليوم. تواصل غداً.' : 'Learn today. Connect tomorrow.'}</p>
      <p>{isArabic ? '© 2026 Learnify. جميع الحقوق محفوظة.' : '© 2026 Learnify. All rights reserved.'}</p>
    </footer>
  </div>;
}
export default Home;
