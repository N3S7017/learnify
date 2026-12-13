import { storage } from "../../account/storage.js";
import React, { Children, cloneElement, isValidElement, useEffect, useState } from "react";
import Alphabet from "./Alphabet.jsx";
import german from "../content/german.jsx";
import spanish from "../content/spanish.jsx";
import turkish from "../content/turkish.jsx";
import korean from "../content/korean.jsx";
import italian from "../content/italian.jsx";
import english from "../content/english.jsx";
const lessons = [german, spanish, turkish, korean, italian, english];
const courseNames = ["German", "Spanish", "Turkish", "Korean", "Italian", "English"];
const speechLocales = {
  German: "de-DE",
  Spanish: "es-ES",
  Turkish: "tr-TR",
  Korean: "ko-KR",
  Italian: "it-IT",
  English: "en-US"
};

function speak(text, courseIndex) {
  if (typeof window === "undefined" || !window.speechSynthesis || !text?.trim()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.trim());
  utterance.lang = speechLocales[courseNames[courseIndex]] || "en-US";
  window.speechSynthesis.speak(utterance);
}

function phrase(node, index, arabic) {
  const [word, translation] = plainText(node).split(" — ");
  const meaning = arabic ? translation : englishWordMeanings[courseNames[index]]?.[word];
  return <div className="practice-line" key={node.key}>
    <Speakable text={word} courseIndex={index} />
    {meaning && <details>
      <summary>{arabic ? "اعرض المعنى" : "Reveal meaning"}</summary>
      {meaning}
    </details>}
  </div>;
}

function Speakable({
  text,
  courseIndex
}) {
  const [hidden, setHidden] = useState(false);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const normalize = value => value.normalize("NFC").toLocaleLowerCase(speechLocales[courseNames[courseIndex]]).replace(/[.,!?،؟¡¿]/g, "").trim().replace(/\s+/g, " ");
  const ar = typeof document !== "undefined" && document.documentElement.dir === "rtl";
  return <span className="listen-line" dir="ltr">
    <button
      className="lesson-speakable"
      type="button"
      onClick={() => speak(text, courseIndex)}
      aria-label={hidden ? ar ? "استمع" : "Listen" : `Hear ${text}`}
      title="Hear pronunciation"
    >
      {hidden ? ar ? "استمع" : "Listen" : text}
      <span aria-hidden="true"> 🔊</span>
    </button>
    <button
      type="button"
      className="recall"
      onClick={() => {
        setHidden(!hidden);
        setAnswer("");
        setChecked(false);
      }}
    >
      {hidden ? ar ? "أظهر النص" : "Show text" : ar ? "أخفِ النص" : "Hide text"}
    </button>
    {hidden && <span className="dictation">
      <input
        aria-label={ar ? "اكتب ما تسمعه" : "Type what you hear"}
        placeholder={ar ? "اكتب ما تسمعه" : "Type what you hear"}
        value={answer}
        autoComplete="off"
        spellCheck={false}
        onChange={event => {
          setAnswer(event.target.value);
          setChecked(false);
        }}
        onKeyDown={event => {
          if (event.key === "Enter" && answer.trim()) setChecked(true);
        }}
      />
      <button type="button" disabled={!answer.trim()} onClick={() => setChecked(true)}>
        {ar ? "تحقق" : "Check"}
      </button>
      <small role="status">
        {checked && (normalize(answer) === normalize(text)
          ? ar ? "إجابة صحيحة!" : "Correct!"
          : ar ? "استمع مرة أخرى وحاول مجدداً" : "Listen again and retry.")}
      </small>
    </span>}
  </span>;
}

function speakableCard(node, children, courseIndex) {
  const items = Children.toArray(children).map(child => {
    if (!isValidElement(child) || child.type !== "h3") return child;
    const text = plainText(child.props.children).trim();
    return cloneElement(child, {
      key: child.key || "speakable-word"
    }, <Speakable text={text} courseIndex={courseIndex} />);
  });
  return cloneElement(node, {}, items);
}

function speakableExamples(node, children, courseIndex) {
  const items = Children.toArray(children).map(child => {
    if (!isValidElement(child)) return child;
    if (child.type === "p" && !(child.props.className || "").split(/\s+/).includes("arabic")) {
      const text = plainText(child.props.children).trim();
      const parts = text.match(/^(.+?)\s+[—–]\s+(.+)$/);
      const replacement = <Speakable text={(parts?.[1] || text).trim()} courseIndex={courseIndex} />;
      return cloneElement(child, {}, parts ? <>{replacement} — {parts[2]}</> : replacement);
    }
    return child;
  });
  return cloneElement(node, {}, items);
}

function arabicParts(node, courseIndex) {
  if (Array.isArray(node)) return Children.toArray(node).map(child => arabicParts(child, courseIndex)).filter(Boolean);
  if (!isValidElement(node)) return null;
  const classes = (node.props.className || "").split(/\s+/);
  if (classes.includes("arabic")) return node;
  if (node.type === "p" && plainText(node).includes(" — ")) return phrase(node, courseIndex, true);
  if (classes.includes("word-card")) return speakableCard(node, node.props.children, courseIndex);
  if (["example", "conversation"].some(name => classes.includes(name))) return speakableExamples(node, node.props.children, courseIndex);
  if (classes.includes("card-row")) return cloneElement(node, {}, Children.map(node.props.children, child => isValidElement(child) ? speakableCard(child, child.props.children, courseIndex) : null));
  if (node.type === "table") return node;
  if (node.type === Alphabet) {
    return cloneElement(node, {
      arabic: true,
      courseIndex
    });
  }
  const children = arabicParts(node.props.children, courseIndex);
  if (!children || Array.isArray(children) && children.length === 0) return null;
  return cloneElement(node, {}, children);
}
const englishWordMeanings = {
  Italian: {
    casa: "house",
    mano: "hand",
    sole: "sun",
    ciao: "hello / goodbye",
    cena: "dinner",
    chi: "who",
    gelato: "ice cream",
    gatto: "cat",
    gnocchi: "potato dumplings",
    scuola: "school"
  },
  Spanish: {
    casa: "house",
    mesa: "table",
    mano: "hand",
    hola: "hello",
    niño: "child"
  },
  German: {
    "Guten Morgen": "Good morning",
    "Gute Nacht": "Good night",
    Wasser: "water",
    Vater: "father",
    Zeit: "time",
    Buch: "book",
    schön: "beautiful",
    Straße: "street",
    Deutsch: "German",
    Mama: "mom",
    Name: "name",
    Haus: "house",
    Schule: "school",
    Schiff: "ship"
  },
  Turkish: {
    ev: "house",
    su: "water",
    el: "hand",
    çay: "tea",
    şeker: "sugar"
  },
  English: {
    cat: "cat",
    book: "book",
    sun: "sun"
  }
};
const englishWordPronunciations = {
  Italian: {
    ciao: "chow",
    casa: "KAH-sah",
    chi: "kee",
    gelato: "jeh-LAH-toh",
    gatto: "GAHT-toh",
    gnocchi: "NYOHK-kee",
    scuola: "SKWOH-lah",
    mano: "MAH-noh",
    sole: "SOH-leh"
  }
};
const atomicClasses = [
  "word-card",
  "card-row",
  "first-word-grid",
  "alphabet",
  "example",
  "conversation",
  "vocabulary-list",
  "letter-result"
];
const arabicSectionLabels = {
  "Shopping and Ordering Food": "التسوق وطلب الطعام",
  "Start from zero": "ابدأ من الصفر",
  Alphabet: "الأبجدية",
  "First words": "الكلمات الأولى",
  Examples: "أمثلة",
  "Detailed explanation": "شرح مفصل",
  "Important note": "ملاحظة مهمة",
  "Pronunciation Rules": "قواعد النطق",
  "Vocabulary Cards": "بطاقات المفردات",
  "Real-life Conversation": "محادثة من الحياة اليومية",
  "Basic Consonants": "الحروف الساكنة",
  "Basic Vowels": "حروف العلة",
  Explanation: "الشرح",
  "German Articles – der, die, das": "أدوات التعريف الألمانية"
};

function plainText(node) {
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (typeof node === "string" || typeof node === "number") return String(node);
  return isValidElement(node) ? node.props.text || plainText(node.props.children) : "";
}

function hasSectionHeading(node, insideAtomic = false) {
  if (Array.isArray(node)) return node.some(child => hasSectionHeading(child, insideAtomic));
  if (!isValidElement(node)) return false;
  const classes = (node.props.className || "").split(/\s+/);
  if (classes.some(name => atomicClasses.includes(name))) return false;
  if (node.type === "h3") return true;
  return hasSectionHeading(node.props.children, insideAtomic);
}

function splitLessonSections(content) {
  const intro = [];
  const sections = [];
  let current = null;
  const append = node => current ? current.content.push(node) : intro.push(node);
  const visit = node => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (!isValidElement(node)) {
      if (node != null && node !== false) append(node);
      return;
    }
    const classes = (node.props.className || "").split(/\s+/);
    if (classes.some(name => atomicClasses.includes(name))) {
      append(node);
      return;
    }
    if (node.type === "h3") {
      current = {
        title: plainText(node.props.children).trim(),
        content: []
      };
      sections.push(current);
      return;
    }
    if (hasSectionHeading(node.props.children)) {
      Children.toArray(node.props.children).forEach(visit);
      return;
    }
    append(node);
  };
  visit(content);
  return {
    intro,
    sections: sections.map(section => ({
      ...section,
      content: section.title === "Detailed explanation"
        ? section.content.filter(node => !isValidElement(node) || !(node.props.className || "").split(/\s+/).includes("first-word-grid"))
        : section.content
    }))
  };
}

function englishParts(node, courseIndex) {
  if (Array.isArray(node)) return Children.toArray(node).map(child => englishParts(child, courseIndex)).filter(Boolean);
  if (typeof node === "string") {
    const vocab = node.match(/^\s*([^—–-]+?)\s*[—–-]\s*[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]+\s*$/);
    if (vocab) {
      const word = vocab[1].trim();
      const meaning = englishWordMeanings[courseNames[courseIndex]]?.[word];
      return meaning ? `${word} — ${meaning}` : word;
    }
    const clean = node.replace(/[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]+/g, "").replace(/Arabic meaning/gi, "Meaning").replace(/\s*[–—-]\s*$/g, "").trim();
    return clean || null;
  }
  if (!isValidElement(node)) return node;
  const classes = (node.props.className || "").split(/\s+/);
  if (classes.includes("arabic")) return null;
  if (node.type === "p" && plainText(node).includes(" — ")) return phrase(node, courseIndex, false);
  if (node.type === Alphabet) {
    return cloneElement(node, {
      arabic: false,
      courseIndex
    });
  }
  if (["example", "conversation"].some(name => classes.includes(name))) return speakableExamples(node, englishParts(node.props.children, courseIndex), courseIndex);
  if (["example", "card-row", "word-card", "conversation", "vocabulary-list"].some(name => classes.includes(name))) {
    const children = englishParts(node.props.children, courseIndex);
    if (classes.includes("word-card")) {
      const word = plainText(Children.toArray(node.props.children).find(child => isValidElement(child) && child.type === "h3")?.props?.children).trim();
      const hasEnglishDetails = Children.toArray(node.props.children).some(child => isValidElement(child) && child.type === "p" && !/[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/.test(plainText(child.props.children)));
      const languageName = courseNames[courseIndex];
      const meaning = englishWordMeanings[languageName]?.[word];
      const pronunciation = englishWordPronunciations[languageName]?.[word];
      const speakable = speakableCard(node, children, courseIndex);
      if (!hasEnglishDetails && (meaning || pronunciation)) {
        return cloneElement(speakable, {}, [
          ...Children.toArray(speakable.props.children),
          ...(meaning ? [<p key="english-meaning">Meaning: {meaning}</p>] : []),
          ...(pronunciation ? [<p key="english-pronunciation">Pronunciation: {pronunciation}</p>] : [])
        ]);
      }
      return speakable;
    }
    return cloneElement(node, {}, children);
  }
  if (node.type === "table") return node;
  const children = englishParts(node.props.children, courseIndex);
  if (!children || Array.isArray(children) && children.length === 0) return null;
  return cloneElement(node, {}, children);
}

function LessonContent({
  language,
  lesson,
  arabic = false,
  title = ""
}) {
  const bookmark = "learnify-part-" + language + "-" + lesson;
  const [savedPart, setPartIndex] = useState(() => Number(storage.getItem(bookmark)) || 0);
  useEffect(() => storage.setItem(bookmark, String(savedPart)), [bookmark, savedPart]);
  if (lessons[language]) {
    const content = lessons[language][lesson] || null;
    const {
      intro,
      sections: raw
    } = splitLessonSections(content);
    const sections = [];
    for (const part of raw) {
      const nodes = part.content.filter(node => node?.props?.className !== "lesson-type" && node?.type !== "h2");
      const visible = arabic ? arabicParts(nodes, language) : englishParts(nodes, language);
      if (!visible.some(node => node?.type === Alphabet || plainText(node).trim())) continue;
      const existing = sections.find(section => section.title === part.title);
      if (existing) existing.content.push(...nodes);else sections.push({
        title: part.title,
        content: nodes
      });
    }
    if (!sections.length) return <div className="lesson-material">
      {arabic ? arabicParts(content, language) : englishParts(content, language)}
    </div>;
    const partIndex = sections[savedPart] ? savedPart : 0;
    const activeSection = sections[partIndex] || sections[0];
    const material = arabic
      ? arabicParts(activeSection.content, language)
      : englishParts(activeSection.content, language);
    const introContent = arabic
      ? arabicParts(intro, language)
      : englishParts(intro.filter(node => !plainText(node).startsWith("Learning goal:")), language);
    return <>
      {arabic
        ? <>
          <h2 className="arabic-lesson-title" dir="rtl">{title}</h2>
          <p className="arabic-lesson-intro" dir="rtl">شرح الدرس بالعربية، مع أمثلة ومفردات باللغة التي تتعلمها.</p>
        </>
        : null}
      <div className="lesson-material" dir={arabic ? "rtl" : "ltr"}>
        {introContent?.length > 0 && <div className="lesson-section-intro">{introContent}</div>}
        <nav className="lesson-part-tabs" aria-label={arabic ? "أجزاء الدرس" : "Lesson parts"}>
          {sections.map((section, index) => <button
            key={`${section.title}-${index}`}
            type="button"
            aria-pressed={index === partIndex}
            onClick={() => setPartIndex(index)}
          >
            {arabic ? arabicSectionLabels[section.title] || section.title : section.title}
          </button>)}
        </nav>
        <section key={partIndex} className="lesson-part-content">
          <h3>{arabic ? arabicSectionLabels[activeSection.title] || activeSection.title : activeSection.title}</h3>
          {[
            "Shopping and Ordering Food",
            "Examples",
            "First words",
            "Real-life Conversation",
            "Detailed explanation",
            "Vocabulary Cards",
            "Practical Examples",
            "More Examples"
          ].includes(activeSection.title) && <p className="practice-tip">
            {arabic
              ? "استمع وكرّر، ثم أخفِ النص واكتب ما تسمعه. أظهر النص لتراجع إجابتك."
              : "Listen and repeat. Hide the text, write what you hear, then reveal it to check."}
          </p>}
          {material}
          {sections.length > 1 && <div className="step-controls">
            <button disabled={!partIndex} onClick={() => setPartIndex(partIndex - 1)}>
              {arabic ? "السابق" : "Previous"}
            </button>
            <span aria-live="polite">{partIndex + 1} / {sections.length}</span>
            <button disabled={partIndex === sections.length - 1} onClick={() => setPartIndex(partIndex + 1)}>
              {arabic ? "التالي" : "Next"}
            </button>
          </div>}
        </section>
      </div>
    </>;
  }
  return null;
}
export default LessonContent;
