import React from "react";
import Alphabet from "../components/Alphabet.jsx";
const german = [
  <>
    {" "}
    <p>{"Level 1 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use alphabet and pronunciation in context."}</div>
    <h2>{"Alphabet and pronunciation"}</h2>
    <div className={"extra-learning"}>
      <h3>{"Start from zero"}</h3>
      <p className={"arabic"}>
        {"الألمانية تكتب من اليسار إلى اليمين، وتبدأ الأسماء بحرف كبير. Ä وÖ وÜ حروف ذات أصوات خاصة، وß يمثل صوت s مهموساً."}
      </p>
      <h3>{"Alphabet"}</h3>
      <Alphabet
        letters={[
          ["A", "آ"],
          ["B", "بيه"],
          ["C", "تسيه"],
          ["D", "ديه"],
          ["E", "إيه"],
          ["F", "إف"],
          ["G", "غيه"],
          ["H", "ها"],
          ["I", "إي"],
          ["J", "يوت"],
          ["K", "كا"],
          ["L", "إل"],
          ["M", "إم"],
          ["N", "إن"],
          ["O", "أو"],
          ["P", "بيه"],
          ["Q", "كو"],
          ["R", "إر"],
          ["S", "إس"],
          ["T", "تيه"],
          ["U", "أوو"],
          ["V", "فاو"],
          ["W", "فيه"],
          ["X", "إكس"],
          ["Y", "إبسيلون"],
          ["Z", "تسِت"],
          ["Ä", "صوت قريب من e"],
          ["Ö", "صوت مدوّر"],
          ["Ü", "صوت مدوّر أمامي"],
          ["ß", "Eszett — s"]
        ]}
      />
      <h3>{"First words"}</h3>
      <p>{"Mama — أم"}</p>
      <p>{"Name — اسم"}</p>
      <p>{"Haus — منزل"}</p>
      <p className={"arabic"}>
        {"اقرأ أسماء الحروف أولاً ثم حاول التعرف عليها داخل الكلمات. بعد ذلك انتقل لقواعد الأصوات التالية؛ اسم الحرف قد يختلف عن صوته داخل الكلمة."}
      </p>
    </div>
    <p className={"rule"}>{"sch sounds like sh"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Schule — مدرسة"}</p>
    <p>{"Schiff — سفينة"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A1 | LESSON 01"}</p>
      <p>{"Read letters and common sound combinations."}</p>
      <p className={"arabic"}>{"تعلم الحروف والأصوات الأساسية."}</p>
      <div className={"rule"}>{"sch = sh; ei = eye; ie = long ee"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Schule"}</p>
        <p className={"arabic"}>{"مدرسة"}</p>
        <p>{"mein"}</p>
        <p className={"arabic"}>{"خاصتي"}</p>
        <p>{"Liebe"}</p>
        <p className={"arabic"}>{"حب"}</p>
      </div>
      {" "}
      <p>{"German uses 26 basic Latin letters, three umlaut letters and the letter ß."}</p>
      {" "}
      <p className={"arabic"}>
        {"\n                    تستخدم الألمانية 26 حرفاً أساسياً بالإضافة إلى ä و ö و ü و ß.\n                "}
      </p>
      {"  "}
      <h3>{"Pronunciation Rules"}</h3>
      {" "}
      <table>
        <tbody>
          {" "}
          <tr>
            {" "}
            <th>{"Letter"}</th>
            {" "}
            <th>{"Sound"}</th>
            {" "}
            <th>{"Example"}</th>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"W"}</td>
            {" "}
            <td>{"English V"}</td>
            {" "}
            <td>{"Wasser"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"J"}</td>
            {" "}
            <td>{"English Y"}</td>
            {" "}
            <td>{"Ja"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Z"}</td>
            {" "}
            <td>{"ts"}</td>
            {" "}
            <td>{"Zeit"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Sch"}</td>
            {" "}
            <td>{"sh"}</td>
            {" "}
            <td>{"Schule"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ei"}</td>
            {" "}
            <td>{"English eye"}</td>
            {" "}
            <td>{"Mein"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ie"}</td>
            {" "}
            <td>{"Long ee"}</td>
            {" "}
            <td>{"Liebe"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"ß"}</td>
            {" "}
            <td>{"s"}</td>
            {" "}
            <td>{"Straße"}</td>
            {" "}
          </tr>
          {" "}
        </tbody>
      </table>
      {" "}
      <h3>{"Vocabulary Cards"}</h3>
      {" "}
      <div className={"card-row"}>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"Hallo"}</h3>
          {" "}
          <p>{"Hello"}</p>
          {" "}
          <p>{"مرحباً"}</p>
          {" "}
          <p>{"Hallo, Anna!"}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"Danke"}</h3>
          {" "}
          <p>{"Thank you"}</p>
          {" "}
          <p>{"شكراً"}</p>
          {" "}
          <p>{"Danke für deine Hilfe."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"Bitte"}</h3>
          {" "}
          <p>{"Please"}</p>
          {" "}
          <p>{"من فضلك"}</p>
          {" "}
          <p>{"Ein Wasser, bitte."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"Guten Morgen"}</h3>
          {" "}
          <p>{"Good morning"}</p>
          {" "}
          <p>{"صباح الخير"}</p>
          {" "}
          <p>{"Guten Morgen, Adam!"}</p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <h3>{"Real-life Conversation"}</h3>
      {" "}
      <div className={"conversation"}>
        {" "}
        <p>
          <strong>{"Anna:"}</strong>
          {" Hallo! Wie geht es dir?"}
        </p>
        {" "}
        <p className={"arabic"}>{"مرحباً، كيف حالك؟"}</p>
        {" "}
        <p>
          <strong>{"Adam:"}</strong>
          {" Mir geht es gut, danke."}
        </p>
        {" "}
        <p className={"arabic"}>{"أنا بخير، شكراً."}</p>
        {" "}
        <p>
          <strong>{"Anna:"}</strong>
          {" Auf Wiedersehen!"}
        </p>
        {" "}
        <p className={"arabic"}>{"إلى اللقاء!"}</p>
        {" "}
      </div>
      {" "}
      <h3>{"German Articles – der, die, das"}</h3>
      {" "}
      <p>{"German nouns have three grammatical genders."}</p>
      {" "}
      <p className={"arabic"}>{"الأسماء الألمانية لها ثلاثة أجناس نحوية."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"der Mann – The man – الرجل"}</p>
        {" "}
        <p>{"die Frau – The woman – المرأة"}</p>
        {" "}
        <p>{"das Buch – The book – الكتاب"}</p>
        {" "}
        <p>{"das Kind – The child – الطفل"}</p>
        {" "}
      </div>
      {" "}
    </article>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الحروف الألمانية 26 حرفاً، وتضاف إليها Ä Ö Ü وß. الحرف W يشبه v الإنجليزية، وV غالباً مثل f. الحروف المركبة تُقرأ كوحدة واحدة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Wasser"}</h3>
            <p>{"ماء"}</p>
          </div>
          <div className="word-card">
            <h3>{"Vater"}</h3>
            <p>{"أب"}</p>
          </div>
          <div className="word-card">
            <h3>{"Zeit"}</h3>
            <p>{"وقت"}</p>
          </div>
          <div className="word-card">
            <h3>{"Buch"}</h3>
            <p>{"كتاب"}</p>
          </div>
          <div className="word-card">
            <h3>{"schön"}</h3>
            <p>{"جميل"}</p>
          </div>
          <div className="word-card">
            <h3>{"Straße"}</h3>
            <p>{"شارع"}</p>
          </div>
          <div className="word-card">
            <h3>{"Haus"}</h3>
            <p>{"منزل"}</p>
          </div>
          <div className="word-card">
            <h3>{"Deutsch"}</h3>
            <p>{"ألماني"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"اقرأ ei مثل آي وie مثل إي طويلة. لا تخلط بين mein وLiebe."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use greetings and introductions in context."}</div>
    <h2>{"Greetings and introductions"}</h2>
    <p className={"rule"}>{"Use Guten Morgen in the morning"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Guten Morgen — صباح الخير"}</p>
    <p>{"Gute Nacht — تصبح على خير"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A1 | LESSON 02"}</p>
      <p>{"Use heißen and sein to introduce yourself."}</p>
      <p className={"arabic"}>{"عرّف عن نفسك باستخدام الأفعال الأساسية."}</p>
      <div className={"rule"}>{"Ich heiße ... / Ich bin ..."}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich heiße Adam."}</p>
        <p className={"arabic"}>{"اسمي آدم."}</p>
        <p>{"Ich bin Student."}</p>
        <p className={"arabic"}>{"أنا طالب."}</p>
        <p>{"Woher kommst du?"}</p>
        <p className={"arabic"}>{"من أين أنت؟"}</p>
      </div>
    </article>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"استخدم du مع الأصدقاء وSie في المواقف الرسمية. للتعريف بنفسك استخدم ich heiße ثم اسمك، وich komme aus ثم بلدك."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Guten Tag!"}</h3>
            <p>{"نهارك سعيد"}</p>
          </div>
          <div className="word-card">
            <h3>{"Wie heißen Sie?"}</h3>
            <p>{"ما اسم حضرتك؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich heiße Lina."}</h3>
            <p>{"اسمي لينا"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich komme aus Palästina."}</h3>
            <p>{"أنا من فلسطين"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich wohne in Nablus."}</h3>
            <p>{"أسكن في نابلس"}</p>
          </div>
          <div className="word-card">
            <h3>{"Freut mich."}</h3>
            <p>{"تشرفت بمعرفتك"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"استخدم Wie geht es Ihnen? رسمياً وWie geht es dir? مع الأصدقاء."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use numbers and colors in context."}</div>
    <h2>{"Numbers and colors"}</h2>
    <p className={"rule"}>{"Learn numbers before prices"}</p>
    <h3>{"Examples"}</h3>
    <p>{"eins — واحد"}</p>
    <p>{"zwei — اثنان"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A1 | LESSON 03"}</p>
      <h2>{"Articles, numbers and colors"}</h2>
      <p>{"Learn nouns with their articles; use numbers before plural nouns."}</p>
      <p className={"arabic"}>{"احفظ الاسم مع أداة التعريف واستخدم الأرقام مع الجمع."}</p>
      <div className={"rule"}>{"der / die / das"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Das ist ein Buch."}</p>
        <p className={"arabic"}>{"هذا كتاب."}</p>
        <p>{"Ich habe zwei Bücher."}</p>
        <p className={"arabic"}>{"لدي كتابان."}</p>
        <p>{"Die Tasche ist rot."}</p>
        <p className={"arabic"}>{"الحقيبة حمراء."}</p>
      </div>
    </article>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"احفظ الأعداد من صفر إلى عشرة، ثم تعلم العشرات. بعد العدد اثنين أو أكثر نستخدم عادة صيغة الجمع."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"null, eins, zwei, drei"}</h3>
            <p>{"صفر، واحد، اثنان، ثلاثة"}</p>
          </div>
          <div className="word-card">
            <h3>{"vier, fünf, sechs"}</h3>
            <p>{"أربعة، خمسة، ستة"}</p>
          </div>
          <div className="word-card">
            <h3>{"sieben, acht, neun, zehn"}</h3>
            <p>{"سبعة، ثمانية، تسعة، عشرة"}</p>
          </div>
          <div className="word-card">
            <h3>{"zwanzig"}</h3>
            <p>{"عشرون"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich habe drei Bücher."}</h3>
            <p>{"لدي ثلاثة كتب"}</p>
          </div>
          <div className="word-card">
            <h3>{"Das Auto ist blau."}</h3>
            <p>{"السيارة زرقاء"}</p>
          </div>
          <div className="word-card">
            <h3>{"Die Tasche ist grün."}</h3>
            <p>{"الحقيبة خضراء"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"في 21 نقول einundzwanzig: الواحد قبل العشرين."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use articles and present tense in context."}</div>
    <h2>{"Articles and present tense"}</h2>
    <p className={"rule"}>{"Nouns use der, die or das"}</p>
    <h3>{"Examples"}</h3>
    <p>{"der Tisch — الطاولة"}</p>
    <p>{"die Tür — الباب"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A1 | LESSON 05"}</p>
      <h2>{"Present tense and pronouns"}</h2>
      <p>{"Conjugate regular verbs according to the subject."}</p>
      <p className={"arabic"}>{"صرّف الفعل حسب الفاعل."}</p>
      <div className={"rule"}>{"ich lerne / du lernst / er lernt"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Wir lernen Deutsch."}</p>
        <p className={"arabic"}>{"نتعلم الألمانية."}</p>
        <p>{"Du wohnst in Berlin."}</p>
        <p className={"arabic"}>{"تسكن في برلين."}</p>
      </div>
      {" "}
      <p>{"German verbs change according to the subject."}</p>
      {" "}
      <p className={"arabic"}>{"يتغير تصريف الفعل حسب الفاعل."}</p>
      {" "}
      <h3>{"Personal Pronouns"}</h3>
      {" "}
      <table>
        <tbody>
          {" "}
          <tr>
            {" "}
            <th>{"German"}</th>
            {" "}
            <th>{"Arabic"}</th>
            {" "}
            <th>{"lernen"}</th>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"ich"}</td>
            {" "}
            <td>{"أنا"}</td>
            {" "}
            <td>{"lerne"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"du"}</td>
            {" "}
            <td>{"أنت"}</td>
            {" "}
            <td>{"lernst"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"er / sie / es"}</td>
            {" "}
            <td>{"هو / هي / ضمير المحايد"}</td>
            {" "}
            <td>{"lernt"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"wir"}</td>
            {" "}
            <td>{"نحن"}</td>
            {" "}
            <td>{"lernen"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"ihr"}</td>
            {" "}
            <td>{"أنتم"}</td>
            {" "}
            <td>{"lernt"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"sie / Sie"}</td>
            {" "}
            <td>{"هم / حضرتك"}</td>
            {" "}
            <td>{"lernen"}</td>
            {" "}
          </tr>
          {" "}
        </tbody>
      </table>
      {" "}
      <h3>{"When Do We Use It?"}</h3>
      {" "}
      <p>{"Use the present tense for habits, facts and current activities."}</p>
      {" "}
      <p className={"arabic"}>{"نستخدم المضارع للتعبير عن العادات والحقائق والأحداث الحالية."}</p>
      {" "}
      <div className={"rule"}>{"\n                    Subject + Verb + Other Information\n                "}</div>
      {" "}
      <h3>{"Practical Examples"}</h3>
      {" "}
      <div className={"example"}>
        {" "}
        <h3>{"Positive"}</h3>
        {" "}
        <p>{"Ich lerne Deutsch."}</p>
        {" "}
        <p className={"arabic"}>{"أنا أتعلم الألمانية."}</p>
        {" "}
      </div>
      {" "}
      <div className={"example"}>
        {" "}
        <h3>{"Negative"}</h3>
        {" "}
        <p>{"Ich lerne heute nicht."}</p>
        {" "}
        <p className={"arabic"}>{"أنا لا أدرس اليوم."}</p>
        {" "}
      </div>
      {" "}
      <div className={"example"}>
        {" "}
        <h3>{"Question"}</h3>
        {" "}
        <p>{"Lernst du Deutsch?"}</p>
        {" "}
        <p className={"arabic"}>{"هل تتعلم الألمانية؟"}</p>
        {" "}
      </div>
      {" "}
      <h3>{"Numbers and Colors"}</h3>
      {" "}
      <p>{"Numbers and colors help us describe everyday objects."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"eins – One – واحد"}</p>
        {" "}
        <p>{"zwei – Two – اثنان"}</p>
        {" "}
        <p>{"drei – Three – ثلاثة"}</p>
        {" "}
        <p>{"rot – Red – أحمر"}</p>
        {" "}
        <p>{"blau – Blue – أزرق"}</p>
        {" "}
        <p>{"grün – Green – أخضر"}</p>
        {" "}
      </div>
      {" "}
      <h3>{"More Examples"}</h3>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich habe zwei Bücher."}</p>
        {" "}
        <p className={"arabic"}>{"لدي كتابان."}</p>
        {" "}
        <p>{"Das Auto ist rot."}</p>
        {" "}
        <p className={"arabic"}>{"السيارة حمراء."}</p>
        {" "}
        <p>{"Meine Tasche ist blau."}</p>
        {" "}
        <p className={"arabic"}>{"حقيبتي زرقاء."}</p>
        {" "}
      </div>
      {" "}
    </article>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"احفظ كل اسم مع أداة التعريف. في حالة الفاعل نستخدم der للمذكر وdie للمؤنث وdas للمحايد. الفعل المصرف يأتي في الموقع الثاني في الجملة الخبرية الرئيسية."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"der Tisch"}</h3>
            <p>{"الطاولة"}</p>
          </div>
          <div className="word-card">
            <h3>{"die Lampe"}</h3>
            <p>{"المصباح"}</p>
          </div>
          <div className="word-card">
            <h3>{"das Fenster"}</h3>
            <p>{"النافذة"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich lerne Deutsch."}</h3>
            <p>{"أتعلم الألمانية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Du lernst Deutsch."}</h3>
            <p>{"أنت تتعلم الألمانية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Wir wohnen hier."}</h3>
            <p>{"نسكن هنا"}</p>
          </div>
          <div className="word-card">
            <h3>{"Heute lerne ich."}</h3>
            <p>{"اليوم أدرس"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"تبدأ الأسماء بحرف كبير، حتى داخل الجملة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use questions and negation in context."}</div>
    <h2>{"Questions and negation"}</h2>
    <p className={"rule"}>{"Verb agrees with subject"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich lerne — أنا أتعلم"}</p>
    <p>{"Du lernst — أنت تتعلم"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A1 | LESSON 06"}</p>
      <p>{"Start yes/no questions with the verb. Use kein to negate an indefinite noun."}</p>
      <p className={"arabic"}>{"ابدأ سؤال نعم أو لا بالفعل واستخدم kein لنفي الاسم النكرة."}</p>
      <div className={"rule"}>{"Verb + subject?"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Hast du ein Buch?"}</p>
        <p className={"arabic"}>{"هل لديك كتاب؟"}</p>
        <p>{"Ich habe kein Buch."}</p>
        <p className={"arabic"}>{"ليس لدي كتاب."}</p>
        <p>{"Ich komme heute nicht."}</p>
        <p className={"arabic"}>{"لن آتي اليوم."}</p>
      </div>
    </article>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"في سؤال نعم أو لا يأتي الفعل أولاً. مع كلمات السؤال مثل wo وwas يأتي الفعل بعدها. استخدم kein لنفي الاسم النكرة وnicht لنفي الفعل أو الصفة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Lernst du Deutsch?"}</h3>
            <p>{"هل تتعلم الألمانية؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Wo wohnst du?"}</h3>
            <p>{"أين تسكن؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Was trinkst du?"}</h3>
            <p>{"ماذا تشرب؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich trinke keinen Kaffee."}</h3>
            <p>{"لا أشرب القهوة"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ich bin nicht müde."}</h3>
            <p>{"لست متعباً"}</p>
          </div>
          <div className="word-card">
            <h3>{"Nein, ich habe kein Auto."}</h3>
            <p>{"لا، ليس لدي سيارة"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تقل Ich habe nicht ein Auto في النفي العادي؛ استخدم kein Auto."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use family in context."}</div>
    <h2>{"Family"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"الأسماء تكتب بحرف كبير، واستخدم mein مع المذكر والمحايد وmeine مع المؤنث."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Das ist mein Bruder. — هذا أخي."}</p>
      <p>{"Das ist meine Schwester. — هذه أختي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use daily routine in context."}</div>
    <h2>{"Daily routine"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"الفعل المصرف يأتي في الموقع الثاني في الجملة الخبرية."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ich lerne morgens. — أدرس صباحاً."}</p>
      <p>{"Heute arbeite ich. — اليوم أعمل."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use separable verbs in context."}</div>
    <h2>{"Separable verbs"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تنفصل البادئة في المضارع وتذهب للنهاية."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ich stehe früh auf. — أستيقظ مبكراً."}</p>
      <p>{"Er ruft mich an. — يتصل بي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use modal verbs in context."}</div>
    <h2>{"Modal verbs"}</h2>
    <p className={"rule"}>{"Infinitive goes at the end"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich kann schwimmen — أستطيع السباحة"}</p>
    <p>{"Ich muss lernen — يجب أن أدرس"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A2 | LESSON 03"}</p>
      <p>{"Conjugate the modal verb and put the infinitive at the end."}</p>
      <p className={"arabic"}>{"صرّف الفعل الناقص وضع المصدر في النهاية."}</p>
      <div className={"rule"}>{"Subject + modal + infinitive"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich muss morgen arbeiten."}</p>
        <p className={"arabic"}>{"يجب أن أعمل غداً."}</p>
        <p>{"Kannst du mir helfen?"}</p>
        <p className={"arabic"}>{"هل تستطيع مساعدتي؟"}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past tense in context."}</div>
    <h2>{"Past tense"}</h2>
    <p className={"rule"}>{"Perfekt uses haben or sein plus participle"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich habe gelernt — تعلمت"}</p>
    <p>{"Ich bin gegangen — ذهبت"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A2 | LESSON 04"}</p>
      <h2>{"Past tense – Perfekt"}</h2>
      <p>{"Use haben or sein with a past participle."}</p>
      <p className={"arabic"}>{"استخدم haben أو sein مع التصريف الثالث."}</p>
      <div className={"rule"}>{"haben / sein + Partizip II"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich habe gestern gearbeitet."}</p>
        <p className={"arabic"}>{"عملت أمس."}</p>
        <p>{"Wir sind nach Hause gegangen."}</p>
        <p className={"arabic"}>{"ذهبنا إلى المنزل."}</p>
      </div>
      {" "}
      <p>{"Perfekt is commonly used to describe completed past events in conversation."}</p>
      {" "}
      <p className={"arabic"}>{"يستخدم هذا الزمن للتعبير عن الأحداث التي انتهت في الماضي."}</p>
      {" "}
      <h3>{"Sentence Structure"}</h3>
      {" "}
      <div className={"rule"}>
        {"\n                    Subject + haben / sein + Other Information + Past Participle\n                "}
      </div>
      {" "}
      <h3>{"Examples"}</h3>
      {" "}
      <table>
        <tbody>
          {" "}
          <tr>
            {" "}
            <th>{"German"}</th>
            {" "}
            <th>{"Arabic"}</th>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ich habe Deutsch gelernt."}</td>
            {" "}
            <td>{"تعلمت الألمانية."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ich habe Fußball gespielt."}</td>
            {" "}
            <td>{"لعبت كرة القدم."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ich bin nach Hause gegangen."}</td>
            {" "}
            <td>{"ذهبت إلى المنزل."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Wir haben Pizza gegessen."}</td>
            {" "}
            <td>{"أكلنا البيتزا."}</td>
            {" "}
          </tr>
          {" "}
        </tbody>
      </table>
      {" "}
      <h3>{"Vocabulary"}</h3>
      {" "}
      <div className={"card-row"}>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"gestern"}</h3>
          {" "}
          <p>{"Yesterday – أمس"}</p>
          {" "}
          <p>{"Ich habe gestern gelernt."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"gespielt"}</h3>
          {" "}
          <p>{"Played – لعب"}</p>
          {" "}
          <p>{"Er hat Fußball gespielt."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"gegessen"}</h3>
          {" "}
          <p>{"Eaten – أكل"}</p>
          {" "}
          <p>{"Wir haben Brot gegessen."}</p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <h3>{"Modal Verbs"}</h3>
      {" "}
      <p>{"Modal verbs express ability, necessity and desire."}</p>
      {" "}
      <p className={"arabic"}>{"تستخدم الأفعال الناقصة للتعبير عن القدرة والضرورة والرغبة."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich kann Deutsch sprechen."}</p>
        {" "}
        <p className={"arabic"}>{"أستطيع التحدث بالألمانية."}</p>
        {" "}
        <p>{"Du musst heute lernen."}</p>
        {" "}
        <p className={"arabic"}>{"يجب عليك الدراسة اليوم."}</p>
        {" "}
        <p>{"Wir wollen reisen."}</p>
        {" "}
        <p className={"arabic"}>{"نريد السفر."}</p>
        {" "}
      </div>
      {" "}
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use dative in context."}</div>
    <h2>{"Dative"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"بعد mit يأتي الداتيف."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ich fahre mit dem Bus. — أذهب بالحافلة."}</p>
      <p>{"Ich spreche mit der Lehrerin. — أتحدث مع المعلمة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use directions in context."}</div>
    <h2>{"Directions"}</h2>
    <p className={"rule"}>{"Use dative after mit"}</p>
    <h3>{"Examples"}</h3>
    <p>{"mit dem Bus — بالحافلة"}</p>
    <p>{"mit der Bahn — بالقطار"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A2 | LESSON 06"}</p>
      <h2>{"Shopping and ordering food"}</h2>
      <p>{"Use polite requests and ask about prices."}</p>
      <p className={"arabic"}>{"اطلب الطعام بطريقة مهذبة واسأل عن الأسعار."}</p>
      <div className={"rule"}>{"Ich möchte ... / Wie viel kostet ...?"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich möchte einen Tee."}</p>
        <p className={"arabic"}>{"أريد شاياً."}</p>
        <p>{"Was kostet das Brot?"}</p>
        <p className={"arabic"}>{"كم سعر الخبز؟"}</p>
      </div>
      {" "}
      <p>{"Learn useful expressions for restaurants and shops."}</p>
      {" "}
      <p className={"arabic"}>{"تعلم العبارات المستخدمة في المطاعم والمتاجر."}</p>
      {" "}
      <h3>{"Useful Vocabulary"}</h3>
      {" "}
      <div className={"card-row"}>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"das Brot"}</h3>
          {" "}
          <p>{"Bread – خبز"}</p>
          {" "}
          <p>{"Ich kaufe Brot."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"das Wasser"}</h3>
          {" "}
          <p>{"Water – ماء"}</p>
          {" "}
          <p>{"Ich trinke Wasser."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"der Preis"}</h3>
          {" "}
          <p>{"Price – السعر"}</p>
          {" "}
          <p>{"Der Preis ist gut."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"die Rechnung"}</h3>
          {" "}
          <p>{"Bill – الفاتورة"}</p>
          {" "}
          <p>{"Die Rechnung, bitte."}</p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <h3>{"At the Restaurant"}</h3>
      {" "}
      <div className={"conversation"}>
        {" "}
        <p>
          <strong>{"Waiter:"}</strong>
          {" Was möchten Sie?"}
        </p>
        {" "}
        <p className={"arabic"}>{"ماذا ترغب أن تطلب؟"}</p>
        {" "}
        <p>
          <strong>{"Customer:"}</strong>
          {" Ich möchte einen Kaffee, bitte."}
        </p>
        {" "}
        <p className={"arabic"}>{"أريد قهوة من فضلك."}</p>
        {" "}
        <p>
          <strong>{"Customer:"}</strong>
          {" Wie viel kostet das?"}
        </p>
        {" "}
        <p className={"arabic"}>{"كم سعر ذلك؟"}</p>
        {" "}
        <p>
          <strong>{"Waiter:"}</strong>
          {" Das kostet drei Euro."}
        </p>
        {" "}
        <p className={"arabic"}>{"السعر ثلاثة يورو."}</p>
        {" "}
      </div>
      {" "}
      <h3>{"Common Prepositions"}</h3>
      {" "}
      <p>{"Prepositions describe places and relationships."}</p>
      {" "}
      <p className={"arabic"}>{"تستخدم حروف الجر للتعبير عن المكان والعلاقات."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich bin in der Schule."}</p>
        {" "}
        <p className={"arabic"}>{"أنا في المدرسة."}</p>
        {" "}
        <p>{"Das Buch liegt auf dem Tisch."}</p>
        {" "}
        <p className={"arabic"}>{"الكتاب على الطاولة."}</p>
        {" "}
        <p>{"Ich trinke Kaffee ohne Zucker."}</p>
        {" "}
        <p className={"arabic"}>{"أشرب القهوة بدون سكر."}</p>
        {" "}
      </div>
      {" "}
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use shopping in context."}</div>
    <h2>{"Shopping"}</h2>
    <p className={"rule"}>{"Use möchte for polite requests"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich möchte Brot — أريد خبزا"}</p>
    <p>{"Was kostet das? — كم ثمن هذا؟"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"A2 | LESSON 07"}</p>
      <h2>{"Cases and directions"}</h2>
      <p>{"Use dative for static location and accusative for direction with in."}</p>
      <p className={"arabic"}>{"مع in نستخدم الداتيف للموقع والأكوزاتيف للاتجاه."}</p>
      <div className={"rule"}>{"in der Schule / in die Schule"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich bin in der Schule."}</p>
        <p className={"arabic"}>{"أنا في المدرسة."}</p>
        <p>{"Ich gehe in die Schule."}</p>
        <p className={"arabic"}>{"أذهب إلى المدرسة."}</p>
        <p>{"Ich fahre mit dem Bus."}</p>
        <p className={"arabic"}>{"أذهب بالحافلة."}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use travel in context."}</div>
    <h2>{"Travel"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم nach مع معظم أسماء المدن."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ich fahre nach Berlin. — أسافر إلى برلين."}</p>
      <p>{"Wann fährt der Zug? — متى ينطلق القطار؟"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use subordinate clauses in context."}</div>
    <h2>{"Subordinate clauses"}</h2>
    <p className={"rule"}>{"weil sends the verb to the end"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich bleibe, weil es regnet — أبقى لأن المطر يهطل"}</p>
    <p>{"Ich weiß, dass er kommt — أعلم أنه قادم"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B1 | LESSON 01"}</p>
      <p>{"With weil and dass the finite verb normally comes last."}</p>
      <p className={"arabic"}>{"يأتي الفعل المصرف في نهاية الجملة التابعة."}</p>
      <div className={"rule"}>{"weil / dass + subject + ... + verb"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich bleibe zu Hause, weil ich krank bin."}</p>
        <p className={"arabic"}>{"أبقى في المنزل لأنني مريض."}</p>
        <p>{"Ich hoffe, dass du morgen kommst."}</p>
        <p className={"arabic"}>{"آمل أن تأتي غداً."}</p>
      </div>
      {" "}
      <p>{"Conjunctions connect ideas and explain reasons."}</p>
      {" "}
      <p className={"arabic"}>{"تستخدم أدوات الربط لربط الأفكار والتعبير عن الأسباب."}</p>
      {" "}
      <div className={"rule"}>
        {"\n                    After weil and dass, the conjugated verb usually goes to the end of the subordinate clause.\n                "}
      </div>
      {" "}
      <h3>{"Using weil – Because"}</h3>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich lerne Deutsch, weil ich in Deutschland studieren möchte."}</p>
        {" "}
        <p className={"arabic"}>{"أتعلم الألمانية لأنني أرغب بالدراسة في ألمانيا."}</p>
        {" "}
      </div>
      {" "}
      <h3>{"Using dass – That"}</h3>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich denke, dass Deutsch interessant ist."}</p>
        {" "}
        <p className={"arabic"}>{"أعتقد أن الألمانية ممتعة."}</p>
        {" "}
      </div>
      {" "}
      <h3>{"Vocabulary"}</h3>
      {" "}
      <div className={"card-row"}>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"weil"}</h3>
          {" "}
          <p>{"Because – لأن"}</p>
          {" "}
          <p>{"Ich bleibe hier, weil es regnet."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"dass"}</h3>
          {" "}
          <p>{"That – أن"}</p>
          {" "}
          <p>{"Ich weiß, dass du lernst."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"aber"}</h3>
          {" "}
          <p>{"But – لكن"}</p>
          {" "}
          <p>{"Deutsch ist schwer, aber interessant."}</p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <h3>{"Future Tense – Futur I"}</h3>
      {" "}
      <p>{"Use werden with an infinitive to express future events."}</p>
      {" "}
      <p className={"arabic"}>{"نستخدم werden مع الفعل بصيغة المصدر للتعبير عن المستقبل."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich werde morgen lernen."}</p>
        {" "}
        <p className={"arabic"}>{"سأدرس غداً."}</p>
        {" "}
        <p>{"Wir werden nach Berlin reisen."}</p>
        {" "}
        <p className={"arabic"}>{"سنسافر إلى برلين."}</p>
        {" "}
        <p>{"Er wird morgen arbeiten."}</p>
        {" "}
        <p className={"arabic"}>{"سيعمل غداً."}</p>
        {" "}
      </div>
      {" "}
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use future in context."}</div>
    <h2>{"Future"}</h2>
    <p className={"rule"}>{"werden plus infinitive"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich werde reisen — سأسافر"}</p>
    <p>{"Wir werden lernen — سندرس"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B1 | LESSON 02"}</p>
      <h2>{"Future plans"}</h2>
      <p>{"Use werden with an infinitive for predictions and intentions."}</p>
      <p className={"arabic"}>{"استخدم werden مع المصدر للتوقعات والنوايا."}</p>
      <div className={"rule"}>{"werden + infinitive"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Ich werde nächstes Jahr in Deutschland studieren."}</p>
        <p className={"arabic"}>{"سأدرس في ألمانيا العام المقبل."}</p>
        <p>{"Wir werden früher kommen."}</p>
        <p className={"arabic"}>{"سنأتي مبكراً."}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use comparison in context."}</div>
    <h2>{"Comparison"}</h2>
    <p className={"rule"}>{"Use als after comparative"}</p>
    <h3>{"Examples"}</h3>
    <p>{"größer als ich — أكبر مني"}</p>
    <p>{"besser als früher — أفضل من قبل"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B1 | LESSON 03"}</p>
      <h2>{"Comparisons"}</h2>
      <p>{"Use -er with als and am ...sten for superlatives."}</p>
      <p className={"arabic"}>{"استخدم صيغة المقارنة مع als وصيغة التفضيل."}</p>
      <div className={"rule"}>{"größer als / am größten"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Der Zug ist schneller als der Bus."}</p>
        <p className={"arabic"}>{"القطار أسرع من الحافلة."}</p>
        <p>{"Dieses Angebot ist am günstigsten."}</p>
        <p className={"arabic"}>{"هذا العرض هو الأرخص."}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use opinions in context."}</div>
    <h2>{"Opinions"}</h2>
    <p className={"rule"}>{"Use meiner Meinung nach"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Meiner Meinung nach ist das gut — برأيي هذا جيد"}</p>
    <p>{"Ich denke, dass es hilft — أعتقد أنه يساعد"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B1 | LESSON 04"}</p>
      <h2>{"Expressing opinions"}</h2>
      <p>{"Support your opinion with a reason and respond politely."}</p>
      <p className={"arabic"}>{"ادعم رأيك بسبب ورد بطريقة مهذبة."}</p>
      <div className={"rule"}>{"Meiner Meinung nach ..."}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Meiner Meinung nach ist Online-Lernen sinnvoll, weil es flexibel ist."}</p>
        <p className={"arabic"}>{"في رأيي التعلم عبر الإنترنت مفيد لأنه مرن."}</p>
        <p>{"Ich stimme dir teilweise zu."}</p>
        <p className={"arabic"}>{"أتفق معك جزئياً."}</p>
      </div>
      {" "}
      <p>{"Learn how to express opinions and disagree politely."}</p>
      {" "}
      <p className={"arabic"}>{"تعلم التعبير عن الرأي والموافقة والاختلاف بطريقة مهذبة."}</p>
      {" "}
      <h3>{"Useful Expressions"}</h3>
      {" "}
      <table>
        <tbody>
          {" "}
          <tr>
            {" "}
            <th>{"German"}</th>
            {" "}
            <th>{"Arabic"}</th>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ich denke, dass ..."}</td>
            {" "}
            <td>{"أعتقد أن..."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Meiner Meinung nach ..."}</td>
            {" "}
            <td>{"في رأيي..."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ich stimme dir zu."}</td>
            {" "}
            <td>{"أنا أتفق معك."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Ich bin anderer Meinung."}</td>
            {" "}
            <td>{"لدي رأي مختلف."}</td>
            {" "}
          </tr>
          {" "}
        </tbody>
      </table>
      {" "}
      <h3>{"Conversation"}</h3>
      {" "}
      <div className={"conversation"}>
        {" "}
        <p>
          <strong>{"Anna:"}</strong>
          {" Was denkst du über Online-Lernen?"}
        </p>
        {" "}
        <p className={"arabic"}>{"ما رأيك بالتعلم عبر الإنترنت؟"}</p>
        {" "}
        <p>
          <strong>{"Adam:"}</strong>
          {" Ich denke, dass Online-Lernen praktisch ist."}
        </p>
        {" "}
        <p className={"arabic"}>{"أعتقد أن التعلم عبر الإنترنت عملي."}</p>
        {" "}
        <p>
          <strong>{"Anna:"}</strong>
          {" Ich stimme dir zu."}
        </p>
        {" "}
        <p className={"arabic"}>{"أنا أتفق معك."}</p>
        {" "}
      </div>
      {" "}
      <h3>{"Comparative and Superlative"}</h3>
      {" "}
      <p>{"Use comparative forms to compare things and superlative forms to express the highest degree."}</p>
      {" "}
      <p className={"arabic"}>{"تستخدم المقارنة للمقارنة بين الأشياء والتفضيل للتعبير عن أعلى درجة."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Berlin ist größer als Bonn."}</p>
        {" "}
        <p className={"arabic"}>{"برلين أكبر من بون."}</p>
        {" "}
        <p>{"Ein Auto ist schneller als ein Fahrrad."}</p>
        {" "}
        <p className={"arabic"}>{"السيارة أسرع من الدراجة."}</p>
        {" "}
        <p>{"Anna läuft am schnellsten."}</p>
        {" "}
        <p className={"arabic"}>{"آنا تركض بأعلى سرعة."}</p>
        {" "}
      </div>
      {" "}
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use narration in context."}</div>
    <h2>{"Narration"}</h2>
    <p className={"rule"}>{"Use time connectors"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Zuerst lernte ich — درست أولا"}</p>
    <p>{"Danach ging ich heim — ثم ذهبت للبيت"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B1 | LESSON 05"}</p>
      <h2>{"Narrating experiences"}</h2>
      <p>{"Combine past events with time connectors."}</p>
      <p className={"arabic"}>{"اربط أحداث الماضي باستخدام أدوات الزمن."}</p>
      <div className={"rule"}>{"zuerst / danach / schließlich"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Zuerst habe ich gelernt, danach bin ich spazieren gegangen."}</p>
        <p className={"arabic"}>{"درست أولاً ثم ذهبت للتنزه."}</p>
        <p>{"Schließlich habe ich die Prüfung bestanden."}</p>
        <p className={"arabic"}>{"وفي النهاية نجحت في الامتحان."}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use indirect questions in context."}</div>
    <h2>{"Indirect questions"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"في السؤال غير المباشر يأتي الفعل في النهاية."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Weißt du, wo er wohnt? — هل تعرف أين يسكن؟"}</p>
      <p>{"Ich weiß nicht, ob er kommt. — لا أعرف إن كان سيأتي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use infinitive clauses in context."}</div>
    <h2>{"Infinitive clauses"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تأتي zu قبل المصدر في تراكيب عديدة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ich versuche, Deutsch zu lernen. — أحاول تعلم الألمانية."}</p>
      <p>{"Es ist wichtig, pünktlich zu sein. — من المهم الالتزام بالوقت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use relative clauses in context."}</div>
    <h2>{"Relative clauses"}</h2>
    <p className={"rule"}>{"Relative pronoun agrees with case"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Das ist der Mann, den ich kenne — هذا الرجل الذي أعرفه"}</p>
    <p>{"Das Buch, das ich lese, ist neu — الكتاب الذي أقرأه جديد"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B2 | LESSON 01"}</p>
      <h2>{"Relative clauses and cases"}</h2>
      <p>{"Choose the relative pronoun according to gender and its role in the clause."}</p>
      <p className={"arabic"}>{"اختر ضمير الوصل حسب الجنس ووظيفته في الجملة."}</p>
      <div className={"rule"}>{"der / den / dem"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Das ist der Mann, dem ich geholfen habe."}</p>
        <p className={"arabic"}>{"هذا الرجل الذي ساعدته."}</p>
        <p>{"Der Kurs, den ich besucht habe, war hilfreich."}</p>
        <p className={"arabic"}>{"الدورة التي حضرتها كانت مفيدة."}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use hypotheticals in context."}</div>
    <h2>{"Hypotheticals"}</h2>
    <p className={"rule"}>{"Use würde plus infinitive"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich würde reisen — كنت سأسافر"}</p>
    <p>{"Wenn ich Zeit hätte, würde ich lesen — لو كان لدي وقت لقرأت"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B2 | LESSON 02"}</p>
      <h2>{"Hypothetical situations"}</h2>
      <p>{"Use Konjunktiv II for unreal conditions and polite requests."}</p>
      <p className={"arabic"}>{"استخدم صيغة الافتراض للشروط غير الواقعية والطلبات المهذبة."}</p>
      <div className={"rule"}>{"Wenn ... hätte, würde ..."}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Wenn ich mehr Zeit hätte, würde ich einen Sprachkurs besuchen."}</p>
        <p className={"arabic"}>{"لو كان لدي وقت أكثر لحضرت دورة لغة."}</p>
        <p>{"Könnten Sie mir erklären, wie das funktioniert?"}</p>
        <p className={"arabic"}>{"هل يمكن أن تشرح لي كيف يعمل هذا؟"}</p>
      </div>
      {" "}
      <p>{"Konjunktiv II is used for wishes, hypothetical situations and polite requests."}</p>
      {" "}
      <p className={"arabic"}>{"يستخدم للتعبير عن الأمنيات والمواقف الافتراضية والطلبات المهذبة."}</p>
      {" "}
      <h3>{"Common Forms"}</h3>
      {" "}
      <table>
        <tbody>
          {" "}
          <tr>
            {" "}
            <th>{"Normal Form"}</th>
            {" "}
            <th>{"Konjunktiv II"}</th>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"haben"}</td>
            {" "}
            <td>{"hätte"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"sein"}</td>
            {" "}
            <td>{"wäre"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"können"}</td>
            {" "}
            <td>{"könnte"}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"werden"}</td>
            {" "}
            <td>{"würde"}</td>
            {" "}
          </tr>
          {" "}
        </tbody>
      </table>
      {" "}
      <h3>{"Practical Examples"}</h3>
      {" "}
      <div className={"example"}>
        {" "}
        <h3>{"Wish"}</h3>
        {" "}
        <p>{"Ich hätte gern mehr Zeit."}</p>
        {" "}
        <p className={"arabic"}>{"أتمنى لو كان لدي وقت أكثر."}</p>
        {" "}
      </div>
      {" "}
      <div className={"example"}>
        {" "}
        <h3>{"Polite Request"}</h3>
        {" "}
        <p>{"Könnten Sie mir helfen?"}</p>
        {" "}
        <p className={"arabic"}>{"هل يمكن أن تساعدني؟"}</p>
        {" "}
      </div>
      {" "}
      <div className={"example"}>
        {" "}
        <h3>{"Hypothetical Situation"}</h3>
        {" "}
        <p>{"Wenn ich mehr Geld hätte, würde ich reisen."}</p>
        {" "}
        <p className={"arabic"}>{"لو كان لدي مال أكثر، لسافرت."}</p>
        {" "}
      </div>
      {" "}
      <h3>{"Relative Clauses"}</h3>
      {" "}
      <p>{"Relative clauses provide additional information about a noun."}</p>
      {" "}
      <p className={"arabic"}>{"تستخدم الجمل الموصولة لإضافة معلومات عن الاسم."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Das ist der Mann, der hier arbeitet."}</p>
        {" "}
        <p className={"arabic"}>{"هذا هو الرجل الذي يعمل هنا."}</p>
        {" "}
        <p>{"Das ist das Buch, das ich lese."}</p>
        {" "}
        <p className={"arabic"}>{"هذا هو الكتاب الذي أقرؤه."}</p>
        {" "}
        <p>{"Das ist die Frau, die Deutsch spricht."}</p>
        {" "}
        <p className={"arabic"}>{"هذه هي المرأة التي تتحدث الألمانية."}</p>
        {" "}
      </div>
      {" "}
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use passive in context."}</div>
    <h2>{"Passive"}</h2>
    <p className={"rule"}>{"werden plus participle"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Das Haus wird gebaut — يتم بناء المنزل"}</p>
    <p>{"Der Brief wurde geschrieben — كُتبت الرسالة"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B2 | LESSON 03"}</p>
      <h2>{"Passive voice"}</h2>
      <p>{"Use werden with the participle; change werden to express tense."}</p>
      <p className={"arabic"}>{"استخدم werden مع التصريف الثالث وغيّر زمن werden حسب الحاجة."}</p>
      <div className={"rule"}>{"wird gebaut / wurde gebaut"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Die Brücke wurde letztes Jahr gebaut."}</p>
        <p className={"arabic"}>{"بُني الجسر العام الماضي."}</p>
        <p>{"Die Ergebnisse werden morgen veröffentlicht."}</p>
        <p className={"arabic"}>{"ستنشر النتائج غداً."}</p>
      </div>
      {" "}
      <p>{"The passive voice focuses on an action rather than the person performing it."}</p>
      {" "}
      <p className={"arabic"}>{"يركز المبني للمجهول على الحدث بدلاً من الشخص الذي يقوم به."}</p>
      {" "}
      <h3>{"Grammar Rule"}</h3>
      {" "}
      <div className={"rule"}>{"\n                    Subject + werden + Past Participle\n                "}</div>
      {" "}
      <h3>{"Active and Passive Examples"}</h3>
      {" "}
      <table>
        <tbody>
          {" "}
          <tr>
            {" "}
            <th>{"Type"}</th>
            {" "}
            <th>{"German"}</th>
            {" "}
            <th>{"Arabic"}</th>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Active"}</td>
            {" "}
            <td>{"Der Lehrer erklärt die Regel."}</td>
            {" "}
            <td>{"يشرح المعلم القاعدة."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Passive"}</td>
            {" "}
            <td>{"Die Regel wird erklärt."}</td>
            {" "}
            <td>{"تُشرح القاعدة."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Active"}</td>
            {" "}
            <td>{"Die Firma baut das Haus."}</td>
            {" "}
            <td>{"تبني الشركة المنزل."}</td>
            {" "}
          </tr>
          {" "}
          <tr>
            {" "}
            <td>{"Passive"}</td>
            {" "}
            <td>{"Das Haus wird gebaut."}</td>
            {" "}
            <td>{"يُبنى المنزل."}</td>
            {" "}
          </tr>
          {" "}
        </tbody>
      </table>
      {" "}
      <h3>{"Vocabulary"}</h3>
      {" "}
      <div className={"card-row"}>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"erklären"}</h3>
          {" "}
          <p>{"Explain – يشرح"}</p>
          {" "}
          <p>{"Die Regel wird erklärt."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"bauen"}</h3>
          {" "}
          <p>{"Build – يبني"}</p>
          {" "}
          <p>{"Das Haus wird gebaut."}</p>
          {" "}
        </div>
        {" "}
        <div className={"word-card"}>
          {" "}
          <h3>{"schreiben"}</h3>
          {" "}
          <p>{"Write – يكتب"}</p>
          {" "}
          <p>{"Der Brief wird geschrieben."}</p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      <h3>{"Advanced Connecting Words"}</h3>
      {" "}
      <p>{"Obwohl means although, while trotzdem means nevertheless."}</p>
      {" "}
      <p className={"arabic"}>{"تستخدم هذه الكلمات للتعبير عن التناقض بين الأفكار."}</p>
      {" "}
      <div className={"example"}>
        {" "}
        <p>{"Ich gehe spazieren, obwohl es regnet."}</p>
        {" "}
        <p className={"arabic"}>{"أذهب للتنزه رغم أن الجو ماطر."}</p>
        {" "}
        <p>{"Es regnet. Trotzdem gehe ich spazieren."}</p>
        {" "}
        <p className={"arabic"}>{"الجو ماطر، ومع ذلك أذهب للتنزه."}</p>
        {" "}
        <p>{"Obwohl Deutsch schwer ist, lerne ich weiter."}</p>
        {" "}
        <p className={"arabic"}>{"رغم أن الألمانية صعبة، أواصل تعلمها."}</p>
        {" "}
      </div>
      {" "}
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advanced connectors in context."}</div>
    <h2>{"Advanced connectors"}</h2>
    <p className={"rule"}>{"obwohl introduces contrast"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Obwohl es regnet, gehe ich raus — رغم المطر أخرج"}</p>
    <p>{"Es regnet, trotzdem gehe ich raus — تمطر ومع ذلك أخرج"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B2 | LESSON 04"}</p>
      <p>{"Use obwohl for concession and trotzdem to introduce a contrasting main clause."}</p>
      <p className={"arabic"}>{"استخدم obwohl للتنازل و trotzdem لربط جملة رئيسية متناقضة."}</p>
      <div className={"rule"}>{"obwohl ... verb / trotzdem + verb"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Obwohl die Aufgabe schwierig war, hat sie sie gelöst."}</p>
        <p className={"arabic"}>{"رغم صعوبة المهمة فقد حلتها."}</p>
        <p>{"Die Kosten sind hoch. Trotzdem lohnt sich die Investition."}</p>
        <p className={"arabic"}>{"التكاليف مرتفعة ومع ذلك يستحق الاستثمار."}</p>
      </div>
    </article>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past perfect in context."}</div>
    <h2>{"Past perfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم hatte أو war مع اسم المفعول لحدث سبق حدثاً ماضياً."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ich hatte gegessen, bevor er kam. — كنت قد أكلت قبل مجيئه."}</p>
      <p>{"Sie war gegangen, bevor ich ankam. — كانت قد غادرت قبل وصولي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use formal writing in context."}</div>
    <h2>{"Formal writing"}</h2>
    <p className={"rule"}>{"Use polite formal requests"}</p>
    <h3>{"Examples"}</h3>
    <p>{"Ich bitte Sie um Hilfe — أطلب مساعدتكم"}</p>
    <p>{"Vielen Dank für Ihre Antwort — شكرا لردكم"}</p>
    <article className={"lesson"}>
      <p className={"lesson-type"}>{"B2 | LESSON 09"}</p>
      <h2>{"Formal writing and argumentation"}</h2>
      <p>{"Structure an argument with a claim, evidence, contrast and conclusion."}</p>
      <p className={"arabic"}>{"نظّم حجتك باستخدام رأي ودليل ومقارنة واستنتاج."}</p>
      <div className={"rule"}>{"einerseits / andererseits / daher"}</div>
      <h3>{"Examples"}</h3>
      <div className={"example"}>
        <p>{"Einerseits bietet digitales Lernen viele Vorteile, andererseits fehlt oft der persönliche Kontakt."}</p>
        <p className={"arabic"}>
          {"من جهة يوفر التعلم الرقمي مزايا كثيرة ومن جهة أخرى غالباً ما يغيب التواصل الشخصي."}
        </p>
        <p>{"Daher wäre es sinnvoll, beide Lernformen zu kombinieren."}</p>
        <p className={"arabic"}>{"لذلك من المفيد الجمع بين طريقتي التعلم."}</p>
      </div>
    </article>
    {" "}
  </>
];
export default german;
