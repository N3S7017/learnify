import React from "react";

function LearningGoals({
  language,
  arabic = false
}) {
  if (arabic) {
    const goals = [
      [
        'عرّف بنفسك واقرأ كلمات ألمانية أساسية.',
        'استخدم الأفعال الناقصة وتحدث عن الماضي والاتجاهات.',
        'عبّر عن رأيك وقارن بين الأشياء واربط الجمل.',
        'استخدم الجمل الموصولة والافتراضات والكتابة الرسمية.'
      ],
      [
        'عرّف بنفسك واستخدم مفردات أساسية.',
        'تحدث عن الأنشطة اليومية والتسوق والماضي.',
        'عبّر عن رأيك واربط أفكارك عن الخطط والتجارب.',
        'تدرّب على القواعد المعقدة والتواصل الرسمي.'
      ],
      [
        'اقرأ الحروف التركية وعرّف بنفسك.',
        'تحدث عن الروتين اليومي والماضي والأماكن.',
        'اربط الأفكار وعبّر عن الرأي والخطط المستقبلية.',
        'تدرّب على الشرط وبناء الجمل الأكثر تعقيداً.'
      ],
      [
        'تعرّف إلى مقاطع الهانغول والتحيات الأساسية.',
        'تحدث عن الحياة اليومية والأماكن والماضي.',
        'اربط الجمل وعبّر عن آرائك وخططك.',
        'تدرّب على أنماط الجمل المعقدة وأساليب الحديث المناسبة.'
      ],
      [
        'عرّف بنفسك واستخدم عبارات إيطالية أساسية.',
        'تحدث عن الأنشطة اليومية والتجارب الماضية.',
        'عبّر عن رأيك واربط أفكارك.',
        'تدرّب على القواعد المتقدمة والتواصل الرسمي.'
      ],
      [
        'عرّف بنفسك وابنِ جملًا بسيطة.',
        'صف روتينك وتجاربك الماضية.',
        'عبّر عن رأيك واربط أفكارك في الحديث.',
        'تدرّب على القواعد المعقدة والكتابة الرسمية.'
      ]
    ];
    const levels = ['A1 — مبتدئ', 'A2 — أساسي', 'B1 — متوسط', 'B2 — فوق المتوسط'];
    return <section className="dash-panel learning-goals">
      <h2>أهداف التعلم</h2>
      {goals[language].map((goal, index) => <div className="goal-item" key={index}>
        <h3>{levels[index]}</h3>
        <p>{goal}</p>
      </div>)}
    </section>;
  }
  if (language === 0) return <section className={"dash-panel learning-goals"}>
    <h2>{"Learning Goals"}</h2>
    <div className={"goal-item"}>
      <h3>{"A1 — Beginner"}</h3>
      <p>{"Introduce yourself and read basic German words."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"A2 — Elementary"}</h3>
      <p>{"Use modal verbs, discuss past events and ask for directions."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B1 — Intermediate"}</h3>
      <p>{"Express opinions, compare things and connect sentences."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B2 — Upper Intermediate"}</h3>
      <p>{"Use relative clauses, hypothetical expressions and formal writing."}</p>
    </div>
  </section>;
  if (language === 1) return <section className={"dash-panel learning-goals"}>
    <h2>{"Learning Goals"}</h2>
    <div className={"goal-item"}>
      <h3>{"A1 — Beginner"}</h3>
      <p>{"Introduce yourself and use basic vocabulary."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"A2 — Elementary"}</h3>
      <p>{"Discuss daily activities, shopping and past events."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B1 — Intermediate"}</h3>
      <p>{"Express opinions and connect ideas about plans and experiences."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B2 — Upper Intermediate"}</h3>
      <p>{"Practice complex grammar and more formal communication."}</p>
    </div>
  </section>;
  if (language === 2) return <section className={"dash-panel learning-goals"}>
    <h2>{"Learning Goals"}</h2>
    <div className={"goal-item"}>
      <h3>{"A1 — Beginner"}</h3>
      <p>{"Read Turkish letters and introduce yourself."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"A2 — Elementary"}</h3>
      <p>{"Talk about daily routines, past events and locations."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B1 — Intermediate"}</h3>
      <p>{"Connect ideas and express opinions and future plans."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B2 — Upper Intermediate"}</h3>
      <p>{"Practice conditional and more complex sentence structures."}</p>
    </div>
  </section>;
  if (language === 3) return <section className={"dash-panel learning-goals"}>
    <h2>{"Learning Goals"}</h2>
    <div className={"goal-item"}>
      <h3>{"A1 — Beginner"}</h3>
      <p>{"Recognize Hangul syllables and basic greetings."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"A2 — Elementary"}</h3>
      <p>{"Talk about everyday activities, locations and past events."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B1 — Intermediate"}</h3>
      <p>{"Connect sentences and express opinions and plans."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B2 — Upper Intermediate"}</h3>
      <p>{"Practice complex sentence patterns and appropriate speech styles."}</p>
    </div>
  </section>;
  if (language === 4) return <section className={"dash-panel learning-goals"}>
    <h2>{"Learning Goals"}</h2>
    <div className={"goal-item"}>
      <h3>{"A1 — Beginner"}</h3>
      <p>{"Introduce yourself and use basic Italian expressions."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"A2 — Elementary"}</h3>
      <p>{"Talk about daily activities and past experiences."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B1 — Intermediate"}</h3>
      <p>{"Express opinions and connect ideas."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B2 — Upper Intermediate"}</h3>
      <p>{"Practice advanced grammar and formal communication."}</p>
    </div>
  </section>;
  if (language === 5) return <section className={"dash-panel learning-goals"}>
    <h2>{"Learning Goals"}</h2>
    <div className={"goal-item"}>
      <h3>{"A1 — Beginner"}</h3>
      <p>{"Introduce yourself and form simple sentences."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"A2 — Elementary"}</h3>
      <p>{"Describe routines and past experiences."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B1 — Intermediate"}</h3>
      <p>{"Express opinions and connect ideas in conversation."}</p>
    </div>
    <div className={"goal-item"}>
      <h3>{"B2 — Upper Intermediate"}</h3>
      <p>{"Practice complex grammar and formal writing."}</p>
    </div>
  </section>;
  return null;
}
export default LearningGoals;
