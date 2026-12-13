import React from 'react';
import Progress from './Progress.jsx';

function LessonBoard({
  data,
  level,
  levels,
  completed,
  levelCount,
  start,
  status,
  openLesson,
  onBack
}) {
  const first = start(level);
  const last = first + data.sizes[level];
  return <>
    <button onClick={onBack}>
                Back to levels
            </button>
    <h1>Lessons Progress</h1>
    <p>{levels[level]} — Complete lessons in order</p>
    <Progress
      completed={levelCount(level)}
      total={data.sizes[level]}
    />
    <div className="tiles">
      {data.titles.map((title, i) => {
        if (i >= first && i < last) {
          return <div className="tile" key={i}>
            <h2>{i - first + 1}</h2>
            <p>{status(i)}</p>
            <h3>{title}</h3>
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
    </div>
  </>;
}
export default LessonBoard;
