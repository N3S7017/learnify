import React, { useRef, useState } from "react";
const courseNames = ["German", "Spanish", "Turkish", "Korean", "Italian", "English"];
const englishPronunciation = {
  Italian: {
    A: "ah",
    B: "bee",
    C: "cheh",
    D: "dee",
    E: "eh",
    F: "effe",
    G: "jeh",
    H: "akka",
    I: "ee",
    L: "elle",
    M: "emme",
    N: "enne",
    O: "oh",
    P: "pee",
    Q: "koo",
    R: "erreh",
    S: "esseh",
    T: "tee",
    U: "oo",
    V: "vee",
    Z: "dzeh-tah"
  },
  German: {
    A: "ah",
    B: "beh",
    C: "tseh",
    D: "deh",
    E: "eh",
    F: "eff",
    G: "geh",
    H: "hah",
    I: "ee",
    J: "yot",
    K: "kah",
    L: "ell",
    M: "emm",
    N: "enn",
    O: "oh",
    P: "peh",
    Q: "koo",
    R: "err",
    S: "ess",
    T: "teh",
    U: "oo",
    V: "fow",
    W: "veh",
    X: "iks",
    Y: "üpsilon",
    Z: "tset",
    Ä: "eh, as in bed",
    Ö: "say ay with rounded lips",
    Ü: "say ee with rounded lips",
    ß: "ess-tset (sharp s)"
  },
  Spanish: {
    A: "ah",
    B: "beh",
    C: "seh",
    D: "deh",
    E: "eh",
    F: "eh-feh",
    G: "heh",
    H: "ah-cheh",
    I: "ee",
    J: "hoh-tah",
    K: "kah",
    L: "eh-leh",
    M: "eh-meh",
    N: "eh-neh",
    Ñ: "eh-nyeh",
    O: "oh",
    P: "peh",
    Q: "koo",
    R: "eh-rreh",
    S: "eh-seh",
    T: "teh",
    U: "oo",
    V: "oo-veh",
    W: "doh-bleh oo-veh",
    X: "eh-kees",
    Y: "yeh",
    Z: "seh-tah"
  },
  Turkish: {
    A: "ah",
    B: "beh",
    C: "jeh",
    Ç: "cheh",
    D: "deh",
    E: "eh",
    F: "feh",
    G: "geh",
    Ğ: "soft g",
    H: "heh",
    I: "uh (dotless)",
    İ: "ee",
    J: "zheh",
    K: "keh",
    L: "leh",
    M: "meh",
    N: "neh",
    O: "oh",
    Ö: "rounded eh",
    P: "peh",
    R: "reh",
    S: "seh",
    Ş: "sheh",
    T: "teh",
    U: "oo",
    Ü: "rounded ee",
    V: "veh",
    Y: "yeh",
    Z: "zeh"
  },
  English: {
    A: "ay",
    B: "bee",
    C: "see",
    D: "dee",
    E: "ee",
    F: "eff",
    G: "jee",
    H: "aych",
    I: "eye",
    J: "jay",
    K: "kay",
    L: "ell",
    M: "emm",
    N: "enn",
    O: "oh",
    P: "pee",
    Q: "cue",
    R: "ar",
    S: "ess",
    T: "tee",
    U: "you",
    V: "vee",
    W: "double-you",
    X: "ex",
    Y: "why",
    Z: "zee"
  }
};

function names(symbols, readings) {
  const words = readings.split(" ");
  return Object.fromEntries([...symbols].map((symbol, i) => [symbol, words[i]]));
}
const latin = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const readings = [
  names(latin + "ÄÖÜß", "ah beh zeh deh eh eff geh ha ih jot ka ell emm enn oh peh kuh err ess teh uh vau weh ix Ypsilon zett äh öh üh Eszett"),
  names(latin + "Ñ", "a be ce de e efe ge hache i jota ka ele eme ene o pe cu erre ese te u uve doble_uve equis ye zeta eñe"),
  names("ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ", "a be ce çe de e fe ge yumuşak_ge he ı i je ke le me ne o ö pe re se şe te u ü ve ye ze"),
  names("ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ", "기역 니은 디귿 리을 미음 비읍 시옷 이응 지읒 치읓 키읔 티읕 피읖 히읗 아 야 어 여 오 요 우 유 으 이"),
  names(latin, "a bi ci di e effe gi acca i i_lunga cappa elle emme enne o pi cu erre esse ti u vi doppia_vu ics ipsilon zeta"),
  names(latin, "ay bee see dee ee eff gee aitch eye jay kay ell em en oh pee cue are ess tee you vee double_you ex why zee")
];
const locales = ["de-DE", "es-ES", "tr-TR", "ko-KR", "it-IT", "en-US"];

// Only phonetic spellings go to the fallback voice, never instructional text.
const fallbackNames = {
  German: { Ä: "eh", Ö: "er", Ü: "ew", ß: "ess tset", Y: "oopsilon" },
  Turkish: { Ğ: "yoo moo shak geh", I: "uh", Ö: "er", Ü: "ew" },
  Korean: names(
    "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ",
    "gee-yuck nee-eun dee-geut ree-eul mee-eum bee-eup shee-ot ee-eung jee-eut chee-eut kee-euk tee-eut pee-eup hee-eut ah yah uh yuh oh yoh oo yoo eu ee"
  )
};

function Alphabet({
  letters,
  arabic = false,
  courseIndex = 0
}) {
  const [selected, setSelected] = useState(0);
  const selectedLetter = letters[selected];
  const englishReading = englishPronunciation[courseNames[courseIndex]]?.[selectedLetter[0]];
  const pronunciation = arabic ? selectedLetter[1] : englishReading ?? selectedLetter[1];
  const request = useRef(0);
  const [notice, setNotice] = useState("");

  function speakLetter(letter) {
    const synth = window.speechSynthesis;
    const locale = locales[courseIndex];
    const id = ++request.current;
    const unavailable = arabic ? "تعذر تشغيل الصوت على هذا الجهاز." : "Audio could not play on this device.";
    if (!synth || !window.SpeechSynthesisUtterance) return setNotice(unavailable);

    synth.cancel();
    const voices = synth.getVoices();
    const findVoice = code => voices.find(v => v.lang === code) ??
      voices.find(v => v.lang.toLowerCase().split(/[-_]/)[0] === code.slice(0, 2));
    const native = findVoice(locale);
    const english = findVoice("en-US");
    const course = courseNames[courseIndex];
    const fallback = fallbackNames[course]?.[letter] ?? englishPronunciation[course]?.[letter];
    const canRetry = locale !== "en-US" && Boolean(fallback);

    function play(approximate) {
      if (id !== request.current) return;
      const voice = approximate ? english : native;
      const text = approximate ? fallback : readings[courseIndex][letter].replaceAll("_", " ");
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = voice?.lang ?? (approximate ? "en-US" : locale);
      if (voice) utterance.voice = voice;
      utterance.rate = 0.85;
      function failed() {
        if (id !== request.current) return;
        if (!approximate && canRetry) play(true);
        else setNotice(unavailable);
      }
      utterance.onerror = event => {
        if (!["interrupted", "canceled"].includes(event.error)) failed();
      };
      setNotice(approximate
        ? (arabic ? "نطق تقريبي بصوت إنجليزي" : "Approximation using an English voice")
        : "");
      try {
        synth.speak(utterance);
      } catch {
        failed();
      }
    }

    play(!native && voices.length > 0 && canRetry);
  }
  return <div className="alphabet">
    <div className="letter-row" dir="ltr">
      {letters.map((letter, index) => <button
        key={`${letter[0]}-${index}`}
        type="button"
        className={selected === index ? "letter-selected" : "letter-button"}
        aria-pressed={selected === index}
        onClick={() => {
          setSelected(index);
          speakLetter(letter[0]);
        }}
      >
        {letter[0]}
      </button>)}
    </div>
    <div className="letter-result">
      <h3>{selectedLetter[0]}</h3>
      {courseIndex === 0 && selectedLetter[0] === "W" && <p>{arabic ? "اسم الحرف Weh وصوته مثل v في Wasser" : "Weh · /v/ as in Wasser"}</p>}
      <small role="status">{notice}</small>
      <p>{arabic ? 'النطق التقريبي:' : 'Approximate pronunciation:'} {pronunciation}</p>
    </div>
  </div>;
}
export default Alphabet;
