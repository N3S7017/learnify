import React from "react";
import Alphabet from "../components/Alphabet.jsx";
const english = [
  <>
    {" "}
    <p>{"Level 1 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use alphabet and sounds in context."}</div>
    <h2>{"Alphabet and sounds"}</h2>
    <div className={"extra-learning"}>
      <h3>{"Start from zero"}</h3>
      <p className={"arabic"}>{"الإنجليزية لها 26 حرفاً. أسماء الحروف ليست دائماً أصواتها داخل الكلمات."}</p>
      <h3>{"Alphabet"}</h3>
      <Alphabet
        letters={[
          ["A", "إيه"],
          ["B", "بي"],
          ["C", "سي"],
          ["D", "دي"],
          ["E", "إي"],
          ["F", "إف"],
          ["G", "جي"],
          ["H", "إيتش"],
          ["I", "آي"],
          ["J", "جاي"],
          ["K", "كاي"],
          ["L", "إل"],
          ["M", "إم"],
          ["N", "إن"],
          ["O", "أو"],
          ["P", "پي"],
          ["Q", "كيو"],
          ["R", "آر"],
          ["S", "إس"],
          ["T", "تي"],
          ["U", "يو"],
          ["V", "ڤي"],
          ["W", "دبل يو"],
          ["X", "إكس"],
          ["Y", "واي"],
          ["Z", "زي (أمريكي)"]
        ]}
      />
      <h3>{"First words"}</h3>
      <p>{"cat — قطة"}</p>
      <p>{"book — كتاب"}</p>
      <p>{"sun — شمس"}</p>
      <p className={"arabic"}>
        {"اقرأ أسماء الحروف أولاً ثم حاول التعرف عليها داخل الكلمات. بعد ذلك انتقل لقواعد الأصوات التالية؛ اسم الحرف قد يختلف عن صوته داخل الكلمة."}
      </p>
    </div>
    <p className={"rule"}>{"Letters and sounds are not always identical"}</p>
    <h3>{"Examples"}</h3>
    <p>{"city — مدينة"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"تحتوي الإنجليزية على 26 حرفاً. اسم الحرف ليس دائماً صوته داخل الكلمة. الحروف المتحركة a e i o u لها أصوات متعددة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"A B C D E F G"}</h3>
            <p>{"الحروف الأولى"}</p>
          </div>
          <div className="word-card">
            <h3>{"H I J K L M N"}</h3>
            <p>{"مجموعة الحروف الثانية"}</p>
          </div>
          <div className="word-card">
            <h3>{"O P Q R S T U"}</h3>
            <p>{"مجموعة الحروف الثالثة"}</p>
          </div>
          <div className="word-card">
            <h3>{"V W X Y Z"}</h3>
            <p>{"الحروف الأخيرة"}</p>
          </div>
          <div className="word-card">
            <h3>{"cat / cake"}</h3>
            <p>{"قط / كعكة"}</p>
          </div>
          <div className="word-card">
            <h3>{"ship / shop"}</h3>
            <p>{"سفينة / متجر"}</p>
          </div>
          <div className="word-card">
            <h3>{"think / this"}</h3>
            <p>{"يفكر / هذا"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"تدرب على الفرق بين ship وsheep؛ طول الحركة ونوعها يغيران المعنى."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use greetings and introductions in context."}</div>
    <h2>{"Greetings and introductions"}</h2>
    <p className={"rule"}>{"Use polite everyday greetings"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Good morning — صباح الخير"}</p>
    <p>{"Nice to meet you — سعيد بلقائك"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"استخدم Hello أو Hi للتحية. للتعريف بالنفس استخدم My name is أو I am. الفعل be يتغير حسب الضمير."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Good morning."}</h3>
            <p>{"صباح الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"My name is Omar."}</h3>
            <p>{"اسمي عمر"}</p>
          </div>
          <div className="word-card">
            <h3>{"I am a student."}</h3>
            <p>{"أنا طالب"}</p>
          </div>
          <div className="word-card">
            <h3>{"Where are you from?"}</h3>
            <p>{"من أين أنت؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"I am from Palestine."}</h3>
            <p>{"أنا من فلسطين"}</p>
          </div>
          <div className="word-card">
            <h3>{"Nice to meet you."}</h3>
            <p>{"تشرفت بمعرفتك"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تحذف am في I am a student."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use numbers in context."}</div>
    <h2>{"Numbers"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تستخدم الأعداد الأساسية للكمية والترتيبية للترتيب."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"I have three books. — لدي ثلاثة كتب."}</p>
      <p>{"This is my first lesson. — هذا درسي الأول."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use articles in context."}</div>
    <h2>{"Articles"}</h2>
    <p className={"rule"}>{"Use a before consonant sounds and an before vowel sounds"}</p>
    <h3>{"Examples"}</h3>
    <p>{"a book — كتاب"}</p>
    <p>{"an apple — تفاحة"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"نستخدم a قبل صوت ساكن وan قبل صوت متحرك، وthe عندما يكون الشيء محدداً أو معروفاً."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"a book"}</h3>
            <p>{"كتاب"}</p>
          </div>
          <div className="word-card">
            <h3>{"an apple"}</h3>
            <p>{"تفاحة"}</p>
          </div>
          <div className="word-card">
            <h3>{"an hour"}</h3>
            <p>{"ساعة"}</p>
          </div>
          <div className="word-card">
            <h3>{"a university"}</h3>
            <p>{"جامعة"}</p>
          </div>
          <div className="word-card">
            <h3>{"The book is on the table."}</h3>
            <p>{"الكتاب على الطاولة"}</p>
          </div>
          <div className="word-card">
            <h3>{"I have two books."}</h3>
            <p>{"لدي كتابان"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"الاختيار بين a وan يعتمد على الصوت وليس شكل الحرف."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use present simple in context."}</div>
    <h2>{"Present simple"}</h2>
    <p className={"rule"}>{"Add s with he or she"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I work — أعمل"}</p>
    <p>{"She works — هي تعمل"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"نستخدم المضارع البسيط للعادات والحقائق. نضيف s أو es للفعل مع he وshe وit في الجملة المثبتة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"I study English."}</h3>
            <p>{"أدرس الإنجليزية"}</p>
          </div>
          <div className="word-card">
            <h3>{"She studies English."}</h3>
            <p>{"هي تدرس الإنجليزية"}</p>
          </div>
          <div className="word-card">
            <h3>{"He goes to school."}</h3>
            <p>{"يذهب إلى المدرسة"}</p>
          </div>
          <div className="word-card">
            <h3>{"We play football."}</h3>
            <p>{"نلعب كرة القدم"}</p>
          </div>
          <div className="word-card">
            <h3>{"They live here."}</h3>
            <p>{"يسكنون هنا"}</p>
          </div>
          <div className="word-card">
            <h3>{"The sun rises in the east."}</h3>
            <p>{"تشرق الشمس من الشرق"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"مع study تصبح studies عند he أو she أو it."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use questions and negation in context."}</div>
    <h2>{"Questions and negation"}</h2>
    <p className={"rule"}>{"Use do or does with base verb"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Do you study? — هل تدرس؟"}</p>
    <p>{"He does not work — هو لا يعمل"}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"استخدم do أو does في أسئلة المضارع البسيط ونفيه مع الأفعال العادية. بعد does يعود الفعل إلى المصدر. أما be فلا يحتاج do."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Do you speak English?"}</h3>
            <p>{"هل تتحدث الإنجليزية؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Does she work here?"}</h3>
            <p>{"هل تعمل هنا؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"I do not drink coffee."}</h3>
            <p>{"لا أشرب القهوة"}</p>
          </div>
          <div className="word-card">
            <h3>{"He does not play football."}</h3>
            <p>{"لا يلعب كرة القدم"}</p>
          </div>
          <div className="word-card">
            <h3>{"Are you ready?"}</h3>
            <p>{"هل أنت جاهز؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"I am not tired."}</h3>
            <p>{"لست متعباً"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تقل Does she works? الصحيح Does she work?"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use family in context."}</div>
    <h2>{"Family"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم my وyour قبل الاسم."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"My sister is a student. — أختي طالبة."}</p>
      <p>{"Your brother is kind. — أخوك لطيف."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use present continuous in context."}</div>
    <h2>{"Present continuous"}</h2>
    <p className={"rule"}>{"Use am/is/are plus ing"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I am reading — أنا أقرأ الآن"}</p>
    <p>{"They are working — هم يعملون الآن"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past simple in context."}</div>
    <h2>{"Past simple"}</h2>
    <p className={"rule"}>{"Regular verbs add ed; irregular verbs change"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I walked — مشيت"}</p>
    <p>{"She went — ذهبت"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past continuous in context."}</div>
    <h2>{"Past continuous"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"was أو were مع ing لوصف حدث مستمر في الماضي."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"I was reading. — كنت أقرأ."}</p>
      <p>{"They were playing when I arrived. — كانوا يلعبون عندما وصلت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use modal verbs in context."}</div>
    <h2>{"Modal verbs"}</h2>
    <p className={"rule"}>{"Use can or must with base verb"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I can swim — أستطيع السباحة"}</p>
    <p>{"You must study — يجب أن تدرس"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use prepositions in context."}</div>
    <h2>{"Prepositions"}</h2>
    <p className={"rule"}>{"Use at for times and in for months"}</p>
    <h3>{"Examples"}</h3>
    <p>{"at six — عند السادسة"}</p>
    <p>{"in May — في مايو"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use countability in context."}</div>
    <h2>{"Countability"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"many للمعدود وmuch لغير المعدود."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"How many apples? — كم تفاحة؟"}</p>
      <p>{"How much water? — كم من الماء؟"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use shopping in context."}</div>
    <h2>{"Shopping"}</h2>
    <p className={"rule"}>{"Use polite requests"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Could I have tea? — هل يمكنني الحصول على شاي؟"}</p>
    <p>{"How much is it? — كم ثمنه؟"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use future plans in context."}</div>
    <h2>{"Future plans"}</h2>
    <p className={"rule"}>{"Use going to for intentions"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I am going to travel — أنوي السفر"}</p>
    <p>{"We will help — سنساعد"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use present perfect in context."}</div>
    <h2>{"Present perfect"}</h2>
    <p className={"rule"}>{"Use have plus past participle"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I have finished — لقد انتهيت"}</p>
    <p>{"She has arrived — لقد وصلت"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use comparison in context."}</div>
    <h2>{"Comparison"}</h2>
    <p className={"rule"}>{"Use comparative and superlative forms"}</p>
    <h3>{"Examples"}</h3>
    <p>{"better than before — أفضل من قبل"}</p>
    <p>{"the most useful — الأكثر فائدة"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use opinions in context."}</div>
    <h2>{"Opinions"}</h2>
    <p className={"rule"}>{"Support an opinion with reasons"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I agree because it helps — أوافق لأنه يساعد"}</p>
    <p>{"In my view, it is fair — برأيي هو عادل"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use narration in context."}</div>
    <h2>{"Narration"}</h2>
    <p className={"rule"}>{"Past continuous sets background"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I was reading when he called — كنت أقرأ عندما اتصل"}</p>
    <p>{"While we waited, it rained — بينما انتظرنا هطل المطر"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use gerunds and infinitives in context."}</div>
    <h2>{"Gerunds and infinitives"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"enjoy يتبعه ing وwant يتبعه to."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"I enjoy reading. — أستمتع بالقراءة."}</p>
      <p>{"I want to travel. — أريد السفر."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use relative clauses in context."}</div>
    <h2>{"Relative clauses"}</h2>
    <p className={"rule"}>{"Use who for people and which for things"}</p>
    <h3>{"Examples"}</h3>
    <p>{"The woman who called — المرأة التي اتصلت"}</p>
    <p>{"The book which I bought — الكتاب الذي اشتريته"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use passive voice in context."}</div>
    <h2>{"Passive voice"}</h2>
    <p className={"rule"}>{"Use be plus past participle"}</p>
    <h3>{"Examples"}</h3>
    <p>{"The letter was written — كُتبت الرسالة"}</p>
    <p>{"The bridge is being built — يتم بناء الجسر"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use reported speech in context."}</div>
    <h2>{"Reported speech"}</h2>
    <p className={"rule"}>{"Report earlier speech with tense changes when appropriate"}</p>
    <h3>{"Examples"}</h3>
    <p>{"He said he was tired — قال إنه متعب"}</p>
    <p>{"She said she could help — قالت إنها تستطيع المساعدة"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use conditionals in context."}</div>
    <h2>{"Conditionals"}</h2>
    <p className={"rule"}>{"Second conditional uses if plus past and would"}</p>
    <h3>{"Examples"}</h3>
    <p>{"If I had time, I would read — لو كان لدي وقت لقرأت"}</p>
    <p>{"If I knew, I would tell you — لو علمت لأخبرتك"}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past perfect in context."}</div>
    <h2>{"Past perfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"had مع التصريف الثالث لحدث سبق آخر."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"I had eaten before he arrived. — كنت قد أكلت قبل وصوله."}</p>
      <p>{"She had already left. — كانت قد غادرت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use formal writing in context."}</div>
    <h2>{"Formal writing"}</h2>
    <p className={"rule"}>{"Use clear formal requests and connectors"}</p>
    <h3>{"Examples"}</h3>
    <p>{"I would appreciate your reply — أقدر ردكم"}</p>
    <p>{"However, further evidence is needed — مع ذلك نحتاج أدلة إضافية"}</p>
    {" "}
  </>
];
export default english;
