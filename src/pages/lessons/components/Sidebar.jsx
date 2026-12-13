import React from 'react';
import { languages } from '../data.ts';

function Sidebar({
  language,
  page,
  onLanguage,
  onCultures,
  learnerLanguage = 'english'
}) {
  const showingCulture = page === 'cultures' || page === 'country';
  const arabic = learnerLanguage === 'arabic';
  return <section className="course-language-picker" aria-label="Choose a course language">
    <div className="course-picker-heading">
      <div>
        <p className="course-picker-eyebrow">{arabic ? 'مساحة التعلم' : 'YOUR LEARNING SPACE'}</p>
        <h2>{arabic ? 'اختر اللغة التي تريد تعلمها' : 'Choose a language'}</h2>
      </div>
      <button
        type="button"
        className={`course-culture-button ${showingCulture ? 'is-active' : ''}`}
        onClick={onCultures}
      >
        {arabic ? 'استكشف الثقافات' : 'Explore cultures'}
      </button>
    </div>
    <div className="course-language-options" role="group" aria-label="Available courses">
      {languages.map((item, index) => <button
        key={item.name}
        type="button"
        aria-pressed={language === index && !showingCulture}
        className={`course-language-option ${language === index && !showingCulture ? 'is-active' : ''}`}
        onClick={() => onLanguage(index)}
      >
        {item.name}
      </button>)}
    </div>
  </section>;
}
export default Sidebar;
