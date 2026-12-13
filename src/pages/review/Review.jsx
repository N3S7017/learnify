import "./Review.css";
import React from "react";
import { localizeQuizQuestion, localizeAnswer, mistakeKey } from "../quizzes/quizHelpers.js";

export default function Review({ mistakes, start, arabic }) {
    const groups = mistakes.reduce((result, question) => {
        const key = `${question.language}::${question.level}`;
        if (!result.has(key)) result.set(key, { language: question.language, level: question.level, questions: [] });
        result.get(key).questions.push(question);
        return result;
    }, new Map());

    return (
        <section id="review">

            <h2>{arabic ? 'مراجعة الأخطاء' : 'Review'}</h2>

            <p>
                {arabic ? 'راجع أخطاءك وعزّز معرفتك.' : 'Review your mistakes and strengthen your knowledge.'}
            </p>

            <div id="review-list">
                {[...groups.values()].map((group) => (
                    <details className="review-group" key={`${group.language}-${group.level}`}>
                        <summary className="review-group-heading">{group.language} • {group.level} <span>({group.questions.length})</span></summary>
                        <div className="review-group-questions">
                            {group.questions.map((q, index) => (
                                <article className="review-item" key={`${mistakeKey(q)}-${index}`}>
                                    <h4>{localizeQuizQuestion(q.question, arabic)}</h4>
                                    <p>{arabic ? 'إجابتك:' : 'Your answer:'} {localizeAnswer(q.selected, arabic)}</p>
                                    <p>{arabic ? 'الإجابة الصحيحة:' : 'Correct answer:'} {localizeAnswer(q.answer, arabic)}</p>
                                </article>
                            ))}
                        </div>
                    </details>
                ))}
            </div>

            {mistakes.length === 0 && (
                <p id="review-empty">
                    {arabic ? 'لا توجد أخطاء للمراجعة بعد.' : 'No mistakes to review yet.'}
                </p>
            )}

            <button
                id="retry-mistakes"
                disabled={mistakes.length === 0}
                onClick={() => start(true)}
            >
                {arabic ? 'تدرّب على الأخطاء' : 'Practice Mistakes'}
            </button>

        </section>
    );
}
