import React from "react";
import Alphabet from "../components/Alphabet.jsx";
const italian = [
  <>
    {" "}
    <p>{"Level 1 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use alphabet and sounds in context."}</div>
    <h2>{"Alphabet and sounds"}</h2>
    <div className={"extra-learning"}>
      <h3>{"Start from zero"}</h3>
      <p>
        {"Italian uses 21 letters in its traditional alphabet. J, K, W, X, and Y mostly appear in words borrowed from other languages."}
      </p>
      <p className={"arabic"}>{"الأبجدية الإيطالية الأساسية 21 حرفاً، وتظهر J K W X Y في الكلمات الأجنبية."}</p>
      <h3>{"Alphabet"}</h3>
      <Alphabet
        letters={[
          ["A", "آ"],
          ["B", "بي"],
          ["C", "تشي"],
          ["D", "دي"],
          ["E", "إيه"],
          ["F", "إفّي"],
          ["G", "جي"],
          ["H", "أكّا"],
          ["I", "إي"],
          ["L", "إلّي"],
          ["M", "إمّي"],
          ["N", "إنّي"],
          ["O", "أو"],
          ["P", "پي"],
          ["Q", "كو"],
          ["R", "إرّي"],
          ["S", "إسّي"],
          ["T", "تي"],
          ["U", "أوو"],
          ["V", "ڤي"],
          ["Z", "زيتا"]
        ]}
      />
      <h3>{"First words"}</h3>
      <div className="first-word-grid">
        <div className="word-card">
          <h3>casa</h3>
          <p>Pronunciation: KAH-sah</p>
          <p>Meaning: house</p>
          <p className="arabic">منزل</p>
        </div>
        <div className="word-card">
          <h3>mano</h3>
          <p>Pronunciation: MAH-noh</p>
          <p>Meaning: hand</p>
          <p className="arabic">يد</p>
        </div>
        <div className="word-card">
          <h3>sole</h3>
          <p>Pronunciation: SOH-leh</p>
          <p>Meaning: sun</p>
          <p className="arabic">شمس</p>
        </div>
      </div>
      <p className={"arabic"}>
        {"اقرأ أسماء الحروف أولاً ثم حاول التعرف عليها داخل الكلمات. بعد ذلك انتقل لقواعد الأصوات التالية؛ اسم الحرف قد يختلف عن صوته داخل الكلمة."}
      </p>
    </div>
    <p className={"rule"}>{"c before e or i sounds like ch"}</p>
    <h3>{"Examples"}</h3>
    <p>{"ciao — مرحبا"}</p>
    <p>{"cena — عشاء"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الأبجدية الإيطالية التقليدية 21 حرفاً وتظهر خمسة حروف إضافية في الكلمات الأجنبية. c قبل e أو i مثل تش، وch قبل e أو i مثل ك."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"ciao"}</h3>
            <p>{"مرحباً"}</p>
          </div>
          <div className="word-card">
            <h3>{"casa"}</h3>
            <p>{"منزل"}</p>
          </div>
          <div className="word-card">
            <h3>{"chi"}</h3>
            <p>{"من"}</p>
          </div>
          <div className="word-card">
            <h3>{"gelato"}</h3>
            <p>{"مثلجات"}</p>
          </div>
          <div className="word-card">
            <h3>{"gatto"}</h3>
            <p>{"قط"}</p>
          </div>
          <div className="word-card">
            <h3>{"gnocchi"}</h3>
            <p>{"نوع من المعكرونة"}</p>
          </div>
          <div className="word-card">
            <h3>{"scuola"}</h3>
            <p>{"مدرسة"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"انتبه إلى الحروف المضاعفة مثل notte؛ طول الصامت مهم."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use greetings in context."}</div>
    <h2>{"Greetings"}</h2>
    <p className={"rule"}>{"Use buongiorno in daytime"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Buongiorno — صباح الخير"}</p>
    <p>{"Buonasera — مساء الخير"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"استخدم Ciao في المواقف غير الرسمية وBuongiorno للتحية المهذبة. Mi chiamo للتعريف بالاسم."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Buongiorno"}</h3>
            <p>{"صباح الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"Buonasera"}</h3>
            <p>{"مساء الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"Mi chiamo Sara."}</h3>
            <p>{"اسمي سارة"}</p>
          </div>
          <div className="word-card">
            <h3>{"Come stai?"}</h3>
            <p>{"كيف حالك؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Sto bene, grazie."}</h3>
            <p>{"أنا بخير شكراً"}</p>
          </div>
          <div className="word-card">
            <h3>{"Piacere."}</h3>
            <p>{"تشرفت بمعرفتك"}</p>
          </div>
          <div className="word-card">
            <h3>{"Arrivederci"}</h3>
            <p>{"إلى اللقاء"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"Come sta? صيغة مهذبة عند مخاطبة شخص واحد."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use numbers in context."}</div>
    <h2>{"Numbers"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تتغير صيغة uno حسب السياق."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ho due libri. — لدي كتابان."}</p>
      <p>{"Costa dieci euro. — يكلف عشرة يورو."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use articles in context."}</div>
    <h2>{"Articles"}</h2>
    <p className={"rule"}>{"il and la mark gender"}</p>
    <h3>{"Examples"}</h3>
    <p>{"il libro — الكتاب"}</p>
    <p>{"la casa — المنزل"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"تتغير أداة التعريف حسب الجنس والعدد والصوت الأول. il وlo للمذكر وla للمؤنث وl’ قبل الحركة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"il libro"}</h3>
            <p>{"الكتاب"}</p>
          </div>
          <div className="word-card">
            <h3>{"lo studente"}</h3>
            <p>{"الطالب"}</p>
          </div>
          <div className="word-card">
            <h3>{"la casa"}</h3>
            <p>{"المنزل"}</p>
          </div>
          <div className="word-card">
            <h3>{"l’amica"}</h3>
            <p>{"الصديقة"}</p>
          </div>
          <div className="word-card">
            <h3>{"i libri"}</h3>
            <p>{"الكتب"}</p>
          </div>
          <div className="word-card">
            <h3>{"gli studenti"}</h3>
            <p>{"الطلاب"}</p>
          </div>
          <div className="word-card">
            <h3>{"le case"}</h3>
            <p>{"المنازل"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"أداة النكرة un للمذكر وuna للمؤنث، مع وجود صيغ أخرى حسب الصوت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use present tense in context."}</div>
    <h2>{"Present tense"}</h2>
    <p className={"rule"}>{"Regular -are verbs change endings"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Io parlo — أنا أتكلم"}</p>
    <p>{"Tu parli — أنت تتكلم"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الأفعال المنتهية بـ are مثل parlare تتغير نهاياتها حسب الفاعل. يمكن حذف الضمير إذا كان التصريف واضحاً."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"io parlo"}</h3>
            <p>{"أنا أتحدث"}</p>
          </div>
          <div className="word-card">
            <h3>{"tu parli"}</h3>
            <p>{"أنت تتحدث"}</p>
          </div>
          <div className="word-card">
            <h3>{"lui parla"}</h3>
            <p>{"هو يتحدث"}</p>
          </div>
          <div className="word-card">
            <h3>{"noi parliamo"}</h3>
            <p>{"نحن نتحدث"}</p>
          </div>
          <div className="word-card">
            <h3>{"voi parlate"}</h3>
            <p>{"أنتم تتحدثون"}</p>
          </div>
          <div className="word-card">
            <h3>{"loro parlano"}</h3>
            <p>{"هم يتحدثون"}</p>
          </div>
          <div className="word-card">
            <h3>{"Studio italiano."}</h3>
            <p>{"أدرس الإيطالية"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تستخدم المصدر parlare بدلاً من الفعل المصرف في الجملة البسيطة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use questions and negation in context."}</div>
    <h2>{"Questions and negation"}</h2>
    <p className={"rule"}>{"Put non before the verb"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Non capisco — لا أفهم"}</p>
    <p>{"Dove abiti? — أين تسكن؟"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"ضع non قبل الفعل للنفي. يمكن تكوين سؤال نعم أو لا بتغيير نبرة الصوت. كلمات السؤال تشمل dove وcome وquanto."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Parli italiano?"}</h3>
            <p>{"هل تتحدث الإيطالية؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Non parlo inglese."}</h3>
            <p>{"لا أتحدث الإنجليزية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Dove abiti?"}</h3>
            <p>{"أين تسكن؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Come ti chiami?"}</h3>
            <p>{"ما اسمك؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Quanto costa?"}</h3>
            <p>{"كم السعر؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Non ho una macchina."}</h3>
            <p>{"ليس لدي سيارة"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تضف فعلاً مساعداً مثل do الإنجليزية لتكوين السؤال الإيطالي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use family in context."}</div>
    <h2>{"Family"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"مع أسماء الأقارب المفردة غالباً يحذف التعريف قبل الملكية."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Mia madre lavora. — أمي تعمل."}</p>
      <p>{"Mio fratello studia. — أخي يدرس."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use daily routines in context."}</div>
    <h2>{"Daily routines"}</h2>
    <p className={"rule"}>{"Reflexive verbs use mi or ti"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Mi sveglio — أستيقظ"}</p>
    <p>{"Mi preparo — أستعد"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use modal verbs in context."}</div>
    <h2>{"Modal verbs"}</h2>
    <p className={"rule"}>{"Use potere or dovere plus infinitive"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Posso entrare? — هل يمكنني الدخول؟"}</p>
    <p>{"Devo studiare — يجب أن أدرس"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past tense in context."}</div>
    <h2>{"Past tense"}</h2>
    <p className={"rule"}>{"Passato prossimo uses avere or essere"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ho mangiato — أكلت"}</p>
    <p>{"Sono andato — ذهبت"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use imperfect in context."}</div>
    <h2>{"Imperfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"يصف العادة أو الخلفية في الماضي."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Da piccolo giocavo. — كنت ألعب طفلاً."}</p>
      <p>{"Faceva freddo. — كان الجو بارداً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use prepositions in context."}</div>
    <h2>{"Prepositions"}</h2>
    <p className={"rule"}>{"Use a for cities and in for countries"}</p>
    <h3>{"Examples"}</h3>
    <p>{"a Roma — في روما"}</p>
    <p>{"in Italia — في إيطاليا"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use object pronouns in context."}</div>
    <h2>{"Object pronouns"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"lo وla للمفعول المباشر."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Lo vedo. — أراه."}</p>
      <p>{"La conosco. — أعرفها."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use shopping in context."}</div>
    <h2>{"Shopping"}</h2>
    <p className={"rule"}>{"Use vorrei politely"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Vorrei un caffè — أريد قهوة"}</p>
    <p>{"Quanto costa? — كم الثمن؟"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use future in context."}</div>
    <h2>{"Future"}</h2>
    <p className={"rule"}>{"Use future endings"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Parlerò — سأتكلم"}</p>
    <p>{"Andremo — سنذهب"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use comparison in context."}</div>
    <h2>{"Comparison"}</h2>
    <p className={"rule"}>{"Use più ... di"}</p>
    <h3>{"Examples"}</h3>
    <p>{"più grande di me — أكبر مني"}</p>
    <p>{"meno caro — أقل تكلفة"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use narration in context."}</div>
    <h2>{"Narration"}</h2>
    <p className={"rule"}>{"Connect events with poi and mentre"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Poi sono uscito — ثم خرجت"}</p>
    <p>{"Mentre studiavo, pioveva — بينما كنت أدرس كانت تمطر"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use opinions in context."}</div>
    <h2>{"Opinions"}</h2>
    <p className={"rule"}>{"Use secondo me"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Secondo me è utile — برأيي مفيد"}</p>
    <p>{"Penso che sia vero — أعتقد أنه صحيح"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use indirect questions in context."}</div>
    <h2>{"Indirect questions"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم dove وquando في الأسئلة غير المباشرة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Non so dove abita. — لا أعرف أين يسكن."}</p>
      <p>{"Dimmi quando arrivi. — أخبرني متى تصل."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use cause and result in context."}</div>
    <h2>{"Cause and result"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"perché للسبب وquindi للنتيجة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Studio perché ho un esame. — أدرس لأن لدي امتحاناً."}</p>
      <p>{"Piove, quindi resto a casa. — تمطر لذلك أبقى في البيت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use conditional in context."}</div>
    <h2>{"Conditional"}</h2>
    <p className={"rule"}>{"Use conditional for hypothetical actions"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Viaggerei — كنت سأسافر"}</p>
    <p>{"Vorrei sapere — أود أن أعرف"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use subjunctive in context."}</div>
    <h2>{"Subjunctive"}</h2>
    <p className={"rule"}>{"Use congiuntivo after doubt or desire"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Spero che venga — آمل أن يأتي"}</p>
    <p>{"Dubito che sia vero — أشك أنه صحيح"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use relative clauses in context."}</div>
    <h2>{"Relative clauses"}</h2>
    <p className={"rule"}>{"che links a noun to a clause"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Il libro che leggo — الكتاب الذي أقرأه"}</p>
    <p>{"La persona che conosco — الشخص الذي أعرفه"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use passive in context."}</div>
    <h2>{"Passive"}</h2>
    <p className={"rule"}>{"essere plus participle"}</p>
    <h3>{"Examples"}</h3>
    <p>{"La lettera è stata scritta — كُتبت الرسالة"}</p>
    <p>{"Il ponte viene costruito — يتم بناء الجسر"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past perfect in context."}</div>
    <h2>{"Past perfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"imperfetto من الفعل المساعد مع اسم المفعول."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Avevo già mangiato. — كنت قد أكلت."}</p>
      <p>{"Era già partita. — كانت قد غادرت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use formal writing in context."}</div>
    <h2>{"Formal writing"}</h2>
    <p className={"rule"}>{"Use formal Lei"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Le scrivo per informazioni — أكتب لكم للاستفسار"}</p>
    <p>{"La ringrazio — أشكركم"}</p>
    {" "}
  </>
];
export default italian;
