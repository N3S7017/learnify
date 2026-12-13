import React from "react";

function LanguageInfo({
  language,
  arabic = false,
  facts = false
}) {
  const panels = coursePanels(language, arabic);
  return React.Children.toArray(panels.props.children).filter(panel => React.isValidElement(panel) && panel.props.className.includes("language-info") === facts);
}

function coursePanels(language, arabic) {
  if (arabic) {
    const details = [
      {
        where: 'ألمانيا والنمسا وسويسرا',
        writing: 'الأبجدية اللاتينية مع ä وö وü وß',
        culture: 'تُستخدم Guten Tag للتحية الرسمية، وتُستخدم Sie في المواقف الرسمية وdu مع الأصدقاء.',
        resources: [
          ['Deutsche Welle', 'دروس ألمانية مجانية'],
          ['Goethe-Institut', 'قواعد ومفردات'],
          ['Duolingo', 'تدريب يومي']
        ]
      },
      {
        where: 'إسبانيا ومعظم أمريكا اللاتينية',
        writing: 'الأبجدية اللاتينية مع الحرف ñ',
        culture: 'Hola تحية شائعة. تختلف عبارات المخاطبة والعادات والتعبيرات بين المناطق الناطقة بالإسبانية.',
        resources: [
          ['Instituto Cervantes', 'مصدر للغة والثقافة الإسبانية'],
          ['SpanishDict', 'قاموس وقواعد'],
          ['Duolingo', 'تدريب يومي']
        ]
      },
      {
        where: 'تركيا وقبرص ومجتمعات حول العالم',
        writing: 'الأبجدية اللاتينية مع أحرف تركية خاصة',
        culture: 'تساعد عبارات التحية والضيافة على بدء محادثة ودية في المواقف اليومية.',
        resources: [
          ['Yunus Emre Institute', 'اللغة والثقافة التركية'],
          ['TurkishClass101', 'دروس تركية'],
          ['Duolingo', 'تدريب يومي']
        ]
      },
      {
        where: 'كوريا الجنوبية ومجتمعات حول العالم',
        writing: 'نظام الهانغول للمقاطع الكورية',
        culture: 'تُظهر مستويات الاحترام في اللغة الكورية طبيعة العلاقة والموقف.',
        resources: [
          ['King Sejong Institute', 'دروس كورية'],
          ['Talk To Me In Korean', 'قواعد ومحادثة'],
          ['Duolingo', 'تدريب يومي']
        ]
      },
      {
        where: 'إيطاليا وأجزاء من سويسرا',
        writing: 'الأبجدية اللاتينية',
        culture: 'تتغير التحيات بين المواقف الرسمية وغير الرسمية، وترتبط الثقافة الإيطالية بالطعام والفن.',
        resources: [
          ['Rai Scuola', 'موارد تعلم الإيطالية'],
          ['One World Italiano', 'قواعد وتمارين'],
          ['Duolingo', 'تدريب يومي']
        ]
      },
      {
        where: 'المملكة المتحدة والعديد من دول العالم',
        writing: 'الأبجدية اللاتينية',
        culture: 'تختلف المفردات واللهجات بين البلدان الناطقة بالإنجليزية؛ تساعد التحيات المهذبة في الحديث اليومي.',
        resources: [
          ['BBC Learning English', 'دروس إنجليزية مجانية'],
          ['British Council', 'قواعد واستماع'],
          ['Duolingo', 'تدريب يومي']
        ]
      }
    ];
    const info = details[language];
    return <>
      <section className="dash-panel journey">
        <h2>مسار التعلم</h2>
        <p>A1 — الأساسيات</p>
        <p>A2 — اللغة اليومية</p>
        <p>B1 — التواصل المستقل</p>
        <p>B2 — التواصل المتقدم</p>
      </section>
      <section className="dash-panel resources">
        <h2>مصادر التعلم</h2>
        {info.resources.map(([name, description]) => <div className="resource-item" key={name}>
          <strong>{name}</strong>
          <p>{description}</p>
        </div>)}
      </section>
      <section className="dash-panel language-info">
        <h2>إحصاءات اللغة</h2>
        <div className="stat-row">
          <div>
            <h3>27</h3>
            <p>درساً</p>
          </div>
          <div>
            <h3>4</h3>
            <p>مستويات</p>
          </div>
        </div>
        <p>
          <strong>أماكن التحدث بها: </strong>
          {info.where}
        </p>
        <p>
          <strong>نظام الكتابة: </strong>
          {info.writing}
        </p>
      </section>
      <section className="dash-panel language-info">
        <h2>اللغة والثقافة</h2>
        <p>{info.culture}</p>
      </section>
    </>;
  }
  if (language === 0) return <>
    {" "}
    <section className={"dash-panel journey"}>
      <h2>{"Learning Journey"}</h2>
      <p>{"A1 — Foundations"}</p>
      <p>{"A2 — Everyday language"}</p>
      <p>{"B1 — Independent communication"}</p>
      <p>{"B2 — Advanced communication"}</p>
    </section>
    <section className={"dash-panel resources"}>
      <h2>{"Learning Resources"}</h2>
      <div className={"resource-item"}>
        <a href={"https://learngerman.dw.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Deutsche Welle"}</a>
        <p>{"Free German lessons"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.goethe.de/"} target={"_blank"} rel={"noopener noreferrer"}>{"Goethe-Institut"}</a>
        <p>{"Grammar and vocabulary"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.duolingo.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Duolingo"}</a>
        <p>{"Daily language practice"}</p>
      </div>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language Statistics"}</h2>
      <div className={"stat-row"}>
        <div>
          <h3>{"27"}</h3>
          <p>{"Lessons"}</p>
        </div>
        <div>
          <h3>{"4"}</h3>
          <p>{"Levels"}</p>
        </div>
      </div>
      <p>
        <strong>{"Where spoken:"}</strong>
        {" Germany, Austria and Switzerland"}
      </p>
      <p>
        <strong>{"Writing system:"}</strong>
        {" Latin alphabet with ä, ö, ü and ß"}
      </p>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language & Culture"}</h2>
      <p>
        {"In German-speaking settings, Guten Tag is a polite greeting. Use Sie in formal situations and du with friends."}
      </p>
      <p>{"Christmas markets and regional bread traditions are well-known cultural examples."}</p>
    </section>
    {" "}
  </>;
  if (language === 1) return <>
    {" "}
    <section className={"dash-panel journey"}>
      <h2>{"Learning Journey"}</h2>
      <p>{"A1 — Foundations"}</p>
      <p>{"A2 — Everyday language"}</p>
      <p>{"B1 — Independent communication"}</p>
      <p>{"B2 — Advanced communication"}</p>
    </section>
    <section className={"dash-panel resources"}>
      <h2>{"Learning Resources"}</h2>
      <div className={"resource-item"}>
        <a href={"https://www.cervantes.es/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"Instituto Cervantes"}
        </a>
        <p>{"Spanish language and culture"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.spanishdict.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"SpanishDict"}</a>
        <p>{"Dictionary and grammar"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.duolingo.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Duolingo"}</a>
        <p>{"Daily language practice"}</p>
      </div>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language Statistics"}</h2>
      <div className={"stat-row"}>
        <div>
          <h3>{"27"}</h3>
          <p>{"Lessons"}</p>
        </div>
        <div>
          <h3>{"4"}</h3>
          <p>{"Levels"}</p>
        </div>
      </div>
      <p>
        <strong>{"Where spoken:"}</strong>
        {" Spain and much of Latin America"}
      </p>
      <p>
        <strong>{"Writing system:"}</strong>
        {" Latin alphabet with ñ"}
      </p>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language & Culture"}</h2>
      <p>
        {"Hola is a common greeting. Tú and usted express different degrees of familiarity, depending on the region."}
      </p>
      <p>{"Food, festivals and everyday expressions vary widely across Spanish-speaking countries."}</p>
    </section>
    {" "}
  </>;
  if (language === 2) return <>
    {" "}
    <section className={"dash-panel journey"}>
      <h2>{"Learning Journey"}</h2>
      <p>{"A1 — Foundations"}</p>
      <p>{"A2 — Everyday language"}</p>
      <p>{"B1 — Independent communication"}</p>
      <p>{"B2 — Advanced communication"}</p>
    </section>
    <section className={"dash-panel resources"}>
      <h2>{"Learning Resources"}</h2>
      <div className={"resource-item"}>
        <a href={"https://www.yee.org.tr/"} target={"_blank"} rel={"noopener noreferrer"}>{"Yunus Emre Institute"}</a>
        <p>{"Turkish language and culture"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.turkishclass101.com/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"TurkishClass101"}
        </a>
        <p>{"Turkish lessons"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.duolingo.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Duolingo"}</a>
        <p>{"Daily language practice"}</p>
      </div>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language Statistics"}</h2>
      <div className={"stat-row"}>
        <div>
          <h3>{"27"}</h3>
          <p>{"Lessons"}</p>
        </div>
        <div>
          <h3>{"4"}</h3>
          <p>{"Levels"}</p>
        </div>
      </div>
      <p>
        <strong>{"Where spoken:"}</strong>
        {" Türkiye and Turkish-speaking communities"}
      </p>
      <p>
        <strong>{"Writing system:"}</strong>
        {" 29-letter Latin-based alphabet"}
      </p>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language & Culture"}</h2>
      <p>{"Merhaba means hello. Offering tea is a common gesture of hospitality."}</p>
      <p>{"Turkish cuisine and regional traditions offer useful contexts for everyday vocabulary."}</p>
    </section>
    {" "}
  </>;
  if (language === 3) return <>
    {" "}
    <section className={"dash-panel journey"}>
      <h2>{"Learning Journey"}</h2>
      <p>{"A1 — Foundations"}</p>
      <p>{"A2 — Everyday language"}</p>
      <p>{"B1 — Independent communication"}</p>
      <p>{"B2 — Advanced communication"}</p>
    </section>
    <section className={"dash-panel resources"}>
      <h2>{"Learning Resources"}</h2>
      <div className={"resource-item"}>
        <a href={"https://www.iksi.or.kr/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"King Sejong Institute"}
        </a>
        <p>{"Korean language courses"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://talktomeinkorean.com/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"Talk To Me In Korean"}
        </a>
        <p>{"Korean grammar and vocabulary"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.duolingo.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Duolingo"}</a>
        <p>{"Daily language practice"}</p>
      </div>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language Statistics"}</h2>
      <div className={"stat-row"}>
        <div>
          <h3>{"27"}</h3>
          <p>{"Lessons"}</p>
        </div>
        <div>
          <h3>{"4"}</h3>
          <p>{"Levels"}</p>
        </div>
      </div>
      <p>
        <strong>{"Where spoken:"}</strong>
        {" Korean Peninsula and Korean-speaking communities"}
      </p>
      <p>
        <strong>{"Writing system:"}</strong>
        {" Hangul writing system"}
      </p>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language & Culture"}</h2>
      <p>{"안녕하세요 (annyeonghaseyo) is a polite greeting. Speech endings vary with formality."}</p>
      <p>{"Sharing meals and using respectful forms of address are useful cultural topics."}</p>
    </section>
    {" "}
  </>;
  if (language === 4) return <>
    {" "}
    <section className={"dash-panel journey"}>
      <h2>{"Learning Journey"}</h2>
      <p>{"A1 — Foundations"}</p>
      <p>{"A2 — Everyday language"}</p>
      <p>{"B1 — Independent communication"}</p>
      <p>{"B2 — Advanced communication"}</p>
    </section>
    <section className={"dash-panel resources"}>
      <h2>{"Learning Resources"}</h2>
      <div className={"resource-item"}>
        <a href={"https://oneworlditaliano.com/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"One World Italiano"}
        </a>
        <p>{"Italian lessons and exercises"}</p>
      </div>
      <div className={"resource-item"}>
        <a
          href={"https://italianoperstranieri.loescher.it/"}
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {"Loescher"}
        </a>
        <p>{"Italian learning materials"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://www.duolingo.com/"} target={"_blank"} rel={"noopener noreferrer"}>{"Duolingo"}</a>
        <p>{"Daily language practice"}</p>
      </div>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language Statistics"}</h2>
      <div className={"stat-row"}>
        <div>
          <h3>{"26"}</h3>
          <p>{"Lessons"}</p>
        </div>
        <div>
          <h3>{"4"}</h3>
          <p>{"Levels"}</p>
        </div>
      </div>
      <p>
        <strong>{"Where spoken:"}</strong>
        {" Italy, Switzerland and Italian-speaking communities"}
      </p>
      <p>
        <strong>{"Writing system:"}</strong>
        {" Latin-based alphabet"}
      </p>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language & Culture"}</h2>
      <p>{"Buongiorno is a polite daytime greeting; ciao is informal."}</p>
      <p>{"Regional cuisine and local festivals are important parts of Italian cultural life."}</p>
    </section>
    {" "}
  </>;
  if (language === 5) return <>
    {" "}
    <section className={"dash-panel journey"}>
      <h2>{"Learning Journey"}</h2>
      <p>{"A1 — Foundations"}</p>
      <p>{"A2 — Everyday language"}</p>
      <p>{"B1 — Independent communication"}</p>
      <p>{"B2 — Advanced communication"}</p>
    </section>
    <section className={"dash-panel resources"}>
      <h2>{"Learning Resources"}</h2>
      <div className={"resource-item"}>
        <a href={"https://www.bbc.co.uk/learningenglish/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"BBC Learning English"}
        </a>
        <p>{"English lessons and vocabulary"}</p>
      </div>
      <div className={"resource-item"}>
        <a href={"https://learnenglish.britishcouncil.org/"} target={"_blank"} rel={"noopener noreferrer"}>
          {"British Council"}
        </a>
        <p>{"Grammar and communication"}</p>
      </div>
      <div className={"resource-item"}>
        <a
          href={"https://www.cambridgeenglish.org/learning-english/"}
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {"Cambridge English"}
        </a>
        <p>{"English learning activities"}</p>
      </div>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language Statistics"}</h2>
      <div className={"stat-row"}>
        <div>
          <h3>{"26"}</h3>
          <p>{"Lessons"}</p>
        </div>
        <div>
          <h3>{"4"}</h3>
          <p>{"Levels"}</p>
        </div>
      </div>
      <p>
        <strong>{"Where spoken:"}</strong>
        {" United Kingdom, United States and many other countries"}
      </p>
      <p>
        <strong>{"Writing system:"}</strong>
        {" 26-letter Latin alphabet"}
      </p>
    </section>
    <section className={"dash-panel language-info"}>
      <h2>{"Language & Culture"}</h2>
      <p>{"Hello is a neutral greeting. Please and thank you are useful polite expressions."}</p>
      <p>{"English-speaking communities have diverse accents, customs and regional vocabulary."}</p>
    </section>
    {" "}
  </>;
  return null;
}
export default LanguageInfo;
