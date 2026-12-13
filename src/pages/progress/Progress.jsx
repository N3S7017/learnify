import "./Progress.css";
import React from "react";
import { Link } from "react-router-dom";

function average(rows) {
    if (rows.length === 0) {
        return 0;
    }

    let sum = 0;

    for (const row of rows) {
        sum += row.score;
    }

    return Math.round(sum / rows.length);
}

export default function Progress({ history, mistakes, reset, retryMistakes, arabic }) {
    let totalCorrect = 0;
    let totalMistakes = 0;

    const languages = [];

    for (const item of history) {
        totalCorrect += item.correct;
        totalMistakes += item.wrong;

        if (!languages.includes(item.language)) {
            languages.push(item.language);
        }
    }

    const stats = [
        [
            arabic ? 'الاختبارات المكتملة' : 'Completed Quizzes',
            history.length,
            'completed-quizzes'
        ],
        [
            arabic ? 'متوسط النتيجة' : 'Average Score',
            average(history) + '%',
            'average-score'
        ],
        [
            arabic ? 'الإجابات الصحيحة' : 'Correct Answers',
            totalCorrect,
            'total-correct'
        ],
        [
            arabic ? 'الأخطاء' : 'Mistakes',
            totalMistakes,
            'total-mistakes'
        ]
    ];

    function languageAverage(language) {
        const rows = [];

        for (const item of history) {
            if (item.language === language) {
                rows.push(item);
            }
        }

        return average(rows);
    }

    const recentHistory = [...history].reverse();

    return (
        <section id="progress">

            <h2>{arabic ? 'تقدمي' : 'My Progress'}</h2>

            <p>
                {arabic ? 'تابع رحلتك التعليمية وإنجازاتك.' : 'Track your learning journey and achievements.'}
            </p>

            <div className="progress-stats">

                {stats.map(stat => (
                    <article
                        className="stat-card"
                        key={stat[2]}
                    >
                        <h3>{stat[0]}</h3>
                        <span id={stat[2]}>{stat[1]}</span>
                    </article>
                ))}

            </div>

            <div className="language-progress">

                <h3>{arabic ? 'التقدم في اللغات' : 'Language Progress'}</h3>

                <div id="language-progress-list">

                    {languages.length === 0 && (
                        <p>{arabic ? 'لم يُسجل تقدم في أي لغة بعد.' : 'No language progress recorded yet.'}</p>
                    )}

                    {languages.map(language => {
                        const score = languageAverage(language);

                        return (
                            <div
                                className="language-progress-item"
                                key={language}
                            >
                                <strong>
                                    {language} — {score}%
                                </strong>

                                <progress
                                    max="100"
                                    value={score}
                                    aria-label={`${language} average score`}
                                />
                                <Link className="progress-continue-link" to={`/lessons?language=${encodeURIComponent(language)}`}>
                                    {arabic ? `تابع تعلم ${language}` : `Continue learning ${language}`}
                                </Link>
                            </div>
                        );
                    })}

                </div>

            </div>

            <div className="quiz-history">

                <h3>{arabic ? 'سجل الاختبارات' : 'Quiz History'}</h3>

                <table>
                    <thead>
                        <tr>
                            <th>{arabic ? 'اللغة' : 'Language'}</th>
                            <th>{arabic ? 'المستوى' : 'Level'}</th>
                            <th>{arabic ? 'النتيجة' : 'Score'}</th>
                            <th>{arabic ? 'التاريخ' : 'Date'}</th>
                        </tr>
                    </thead>

                    <tbody id="quiz-history-body">

                        {history.length === 0 && (
                            <tr>
                                <td colSpan="4">
                                    {arabic ? 'لا توجد اختبارات مكتملة بعد.' : 'No completed quizzes yet.'}
                                </td>
                            </tr>
                        )}

                        {recentHistory.map((item, index) => (
                            <tr key={`${item.date}-${index}`}>
                                <td>{item.language}</td>
                                <td>{item.level}</td>
                                <td>{item.score}%</td>

                                <td>
                                    {new Date(item.date).toLocaleDateString(arabic ? 'ar' : undefined)}
                                </td>
                            </tr>
                        ))}

                    </tbody>
                </table>

            </div>

            {mistakes.length > 0 && (
                <div className="mistake-retry-action">
                    <button type="button" onClick={retryMistakes}>
                        {arabic ? 'أعد حل الأسئلة الخاطئة' : 'Try missed questions again'}
                    </button>
                </div>
            )}

            <button
                id="reset-progress"
                onClick={reset}
            >
                {arabic ? 'إعادة تعيين التقدم' : 'Reset Progress'}
            </button>

        </section>
    );
}
