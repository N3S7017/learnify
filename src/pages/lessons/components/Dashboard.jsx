import React from 'react';
import Progress from './Progress.jsx';
import LanguageInfo from './LanguageInfo.jsx';
import LearningGoals from './LearningGoals.jsx';

function Dashboard({
  data,
  language,
  completed,
  total,
  searchText,
  query,
  results,
  changeSearch,
  runSearch,
  status,
  openLesson,
  levels,
  types,
  levelCount,
  chooseLevel
}) {
  return <>
    <div className="top-heading">
      <h1>{data.name} Learning Dashboard</h1>
      <div className="top-search">
        <input
          id="lessonSearch"
          aria-label="Search lessons"
          value={searchText}
          placeholder="Search lessons..."
          onChange={event => changeSearch(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              runSearch();
            }
          }}
        />
        <button onClick={runSearch}>
                        Search
                    </button>
      </div>
    </div>
    <p className="intro">
                Your language learning journey
            </p>
    {/* Search Results */}
    {query.trim() !== '' && <section className="dash-panel">
      <p>{results.length} lessons found</p>
      {data.titles.map((title, i) => {
        if (results.indexOf(title) !== -1) {
          return <div className="resource-item" key={i}>
            <p>{title} — {status(i)}</p>
            <button
              disabled={i > completed}
              onClick={() => openLesson(i)}
            >
                                        Open Lesson
                                    </button>
          </div>;
        }
        return null;
      })}
    </section>}
    <div className="dash-layout">
      {/* Progress */}
      <div className="dash-side">
        <section className="dash-panel progress-panel">
          <h2>Level Progress</h2>
          <div className="progress-circle">
            <p>{Math.round(completed * 100 / total)}%</p>
          </div>
          <Progress completed={completed} total={total} />
        </section>
        <LanguageInfo language={language} />
      </div>
      {/* Learning Levels */}
      <div className="dash-main">
        <section className="dash-panel learning-tools">
          <h2>Continue Learning</h2>
          <p>
            {completed < total
              ? data.titles[completed]
              : 'All lessons completed!'}
          </p>
          <button
            disabled={completed === total}
            onClick={() => openLesson(completed)}
          >
                            Continue Lesson
                        </button>
        </section>
        <h2>Your Levels</h2>
        {levels.map((name, j) => <section key={j} className={'dash-panel level' + j}>
          <h2>{name}</h2>
          <p className="types">{types[j]}</p>
          <Progress
            completed={levelCount(j)}
            total={data.sizes[j]}
          />
          <button onClick={() => chooseLevel(j)}>
                                View Lessons
                            </button>
        </section>)}
        <LearningGoals language={language} />
      </div>
    </div>
  </>;
}
export default Dashboard;
