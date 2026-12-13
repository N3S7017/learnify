import "./Quiz.css";
import React from "react";
import { localizeQuizQuestion, localizeAnswer } from "./quizHelpers.js";

export default function Quiz({
    language,
    level,
    quiz,
    result,
    start,
    answer,
    next,
    storageError,
    arabic
}) {
    const q = quiz?.questions[quiz.index];

    function getAnswerClass(option) {
        if (quiz.selected === null) {
            return '';
        }

        // In mistake-retry mode, keep the right choice hidden until the learner finds it.
        if (quiz.retry && quiz.selected !== q.answer) {
            return option === quiz.selected ? 'wrong' : '';
        }

        if (option === q.answer) {
            return 'correct';
        }

        if (option === quiz.selected) {
            return 'wrong';
        }

        return '';
    }

    function getFeedback() {
        if (quiz.selected === null) {
            return '';
        }

        if (quiz.selected === q.answer) {
            return arabic ? 'إجابة صحيحة!' : 'Correct answer!';
        }

        if (quiz.retry) {
            return arabic ? 'ليست هذه الإجابة. جرّب خياراً آخر.' : 'Not quite. Try another option.';
        }

        return arabic ? `الإجابة الصحيحة: ${localizeAnswer(q.answer, true)}` : 'Correct answer: ' + q.answer;
    }

    function getProgress() {
        let answered = quiz.index;

        if (quiz.selected !== null && (!quiz.retry || quiz.selected === q.answer)) {
            answered++;
        }

        return answered / quiz.questions.length * 100;
    }

    function nextButtonText() {
        if (quiz.index === quiz.questions.length - 1) {
            return 'Finish Quiz';
        }

        return 'Next Question';
    }

    return (
        <section id="quizzes">

            {!q && <><h2>{arabic ? 'اختبارات' : 'Quizzes'}</h2><p>{arabic ? 'اختبر معرفتك باللغة.' : 'Test your language knowledge.'}</p></>}

            {!quiz && (
                <div id="quiz-setup">
                    <p id="quiz-selection">
                        {language} • {level}
                    </p>

                    <button
                        id="start-quiz"
                        onClick={() => start(false)}
                    >
                        {arabic ? 'ابدأ الاختبار' : 'Start Quiz'}
                    </button>
                </div>
            )}

            {q && (
                <div id="quiz-container">

                    <p id="quiz-counter">
                        {arabic ? `السؤال ${quiz.index + 1} من ${quiz.questions.length}` : `Question ${quiz.index + 1} of ${quiz.questions.length}`}
                        {' • '}{q.language} • {q.level}
                    </p>

                    <progress
                        id="quiz-progress"
                        max="100"
                        value={getProgress()}
                    />

                    <h3 id="quiz-question">
                        {localizeQuizQuestion(q.question, arabic)}
                    </h3>

                    <div id="quiz-options">
                        {q.options.map(option => (
                            <button
                                key={option}
                                disabled={quiz.selected !== null && (!quiz.retry || quiz.selected === q.answer || option === quiz.selected)}
                                className={getAnswerClass(option)}
                                onClick={() => answer(option)}
                            >
                                {localizeAnswer(option, arabic)}
                            </button>
                        ))}
                    </div>

                    <p
                        id="quiz-feedback"
                        aria-live="polite"
                        style={{
                            color: quiz.selected === q.answer
                                ? '#166534'
                                : '#991b1b'
                        }}
                    >
                        {getFeedback()}
                    </p>

                    <button
                        id="next-question"
                        disabled={quiz.selected === null || (quiz.retry && quiz.selected !== q.answer)}
                        onClick={next}
                    >
                        {arabic ? (quiz.index === quiz.questions.length - 1 ? 'إنهاء الاختبار' : 'السؤال التالي') : nextButtonText()}
                    </button>

                </div>
            )}

            {!quiz && result && (
                <div id="quiz-result">

                    <h3 id="quiz-score">
                        {arabic ? `نتيجتك: ${result.score}%${storageError ? ' — تعذّر حفظ التقدم.' : ''}` : `Your Score: ${result.score}%`}
                        {storageError
                            ? ' — Progress could not be saved.'
                            : ''}
                    </h3>

                    <p id="correct-answers">
                        {arabic ? `الإجابات الصحيحة: ${result.correct}` : `Correct Answers: ${result.correct}`}
                    </p>

                    <p id="wrong-answers">
                        {arabic ? `الإجابات الخاطئة: ${result.wrong}` : `Wrong Answers: ${result.wrong}`}
                    </p>

                    <button
                        id="restart-quiz"
                        onClick={() => start(false)}
                    >
                        {arabic ? 'أعد الاختبار' : 'Restart Quiz'}
                    </button>
                    {' '}
                    <a href="/review">
                        {arabic ? 'راجع الأخطاء' : 'Review Mistakes'}
                    </a>

                </div>
            )}

        </section>
    );
}
