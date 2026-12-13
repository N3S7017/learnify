import React from 'react';
import LessonContent from './LessonContent.jsx';

function LessonPage({
  language,
  lesson,
  openLesson,
  finish,
  onBack
}) {
  return <div className="lesson">
    <button onClick={onBack}>
                Back to lessons
            </button>
    <LessonContent language={language} lesson={lesson} />
    <div className="lesson-navigation">
      <button
        disabled={lesson === 0}
        onClick={() => openLesson(lesson - 1)}
      >
                    Previous Lesson
                </button>
      <button onClick={() => finish(false)}>
                    Mark as Completed
                </button>
      <button onClick={() => finish(true)}>
                    Complete &amp; Next
                </button>
    </div>
  </div>;
}
export default LessonPage;
