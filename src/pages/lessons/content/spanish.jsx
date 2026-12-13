import { shoppingPractice } from "../shopping.jsx";
import React from "react";
import Alphabet from "../components/Alphabet.jsx";
const spanish = [
  <>
    {" "}
    <p>{"Level 1 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use alphabet and pronunciation in context."}</div>
    <h2>{"Alphabet and pronunciation"}</h2>
    <div className={"extra-learning"}>
      <h3>{"Start from zero"}</h3>
      <p className={"arabic"}>
        {"تكتب الإسبانية من اليسار إلى اليمين. Ñ حرف مستقل، وأسماء الحروف هنا تقريبية وفق نطق شائع في أمريكا اللاتينية."}
      </p>
      <h3>{"Alphabet"}</h3>
      <Alphabet
        letters={[
          ["A", "آ"],
          ["B", "بي"],
          ["C", "سي"],
          ["D", "دي"],
          ["E", "إيه"],
          ["F", "إفي"],
          ["G", "خي"],
          ["H", "آتشي"],
          ["I", "إي"],
          ["J", "خوتا"],
          ["K", "كا"],
          ["L", "إلي"],
          ["M", "إمي"],
          ["N", "إني"],
          ["Ñ", "إنيي"],
          ["O", "أو"],
          ["P", "بي"],
          ["Q", "كو"],
          ["R", "إري"],
          ["S", "إسي"],
          ["T", "تي"],
          ["U", "أوو"],
          ["V", "أوبي"],
          ["W", "دوبلي أوبي"],
          ["X", "إكيس"],
          ["Y", "يي"],
          ["Z", "سيتا"]
        ]}
      />
      <h3>{"First words"}</h3>
      <p>{"casa — منزل"}</p>
      <p>{"mesa — طاولة"}</p>
      <p>{"mano — يد"}</p>
      <p className={"arabic"}>
        {"اقرأ أسماء الحروف أولاً ثم حاول التعرف عليها داخل الكلمات. بعد ذلك انتقل لقواعد الأصوات التالية؛ اسم الحرف قد يختلف عن صوته داخل الكلمة."}
      </p>
    </div>
    <h3>{"Spanish Alphabet and Greetings"}</h3>
    <p>{"The Spanish alphabet contains 27 letters, including ñ."}</p>
    <p className={"arabic"}>{"تتكون الأبجدية الإسبانية من 27 حرفاً، بما فيها الحرف ñ."}</p>
    <h3>{"Pronunciation Rules"}</h3>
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
          <td>{"H"}</td>
          {" "}
          <td>{"Silent"}</td>
          {" "}
          <td>{"Hola"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"Ñ"}</td>
          {" "}
          <td>{"ny"}</td>
          {" "}
          <td>{"Niño"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"J"}</td>
          {" "}
          <td>{"Strong h / kh"}</td>
          {" "}
          <td>{"Jamón"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"Ch"}</td>
          {" "}
          <td>{"ch"}</td>
          {" "}
          <td>{"Chocolate"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"Ll"}</td>
          {" "}
          <td>{"Often English y"}</td>
          {" "}
          <td>{"Llave"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"RR"}</td>
          {" "}
          <td>{"Rolled r"}</td>
          {" "}
          <td>{"Perro"}</td>
          {" "}
        </tr>
        {" "}
      </tbody>
    </table>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"تتكون الأبجدية الإسبانية من 27 حرفاً ومنها ñ. الحرف h صامت عادة، وj صوت حلقي، وll يختلف نطقه حسب المنطقة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"hola"}</h3>
            <p>{"مرحباً"}</p>
          </div>
          <div className="word-card">
            <h3>{"niño"}</h3>
            <p>{"طفل"}</p>
          </div>
          <div className="word-card">
            <h3>{"jamón"}</h3>
            <p>{"لحم مقدد"}</p>
          </div>
          <div className="word-card">
            <h3>{"casa"}</h3>
            <p>{"منزل"}</p>
          </div>
          <div className="word-card">
            <h3>{"queso"}</h3>
            <p>{"جبن"}</p>
          </div>
          <div className="word-card">
            <h3>{"guitarra"}</h3>
            <p>{"غيتار"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تنطق h في hola."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use greetings and vocabulary in context."}</div>
    <h2>{"Greetings and vocabulary"}</h2>
    <h3>{"Vocabulary Cards"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Hola"}</h3>
        {" "}
        <p>{"Hello"}</p>
        {" "}
        <p>{"مرحباً"}</p>
        {" "}
        <p>{"Hola, María!"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Gracias"}</h3>
        {" "}
        <p>{"Thank you"}</p>
        {" "}
        <p>{"شكراً"}</p>
        {" "}
        <p>{"Muchas gracias."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Por favor"}</h3>
        {" "}
        <p>{"Please"}</p>
        {" "}
        <p>{"من فضلك"}</p>
        {" "}
        <p>{"Agua, por favor."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Buenos días"}</h3>
        {" "}
        <p>{"Good morning"}</p>
        {" "}
        <p>{"صباح الخير"}</p>
        {" "}
        <p>{"Buenos días, Ana."}</p>
        {" "}
      </div>
      {" "}
    </div>
    <h3>{"Real-life Conversation"}</h3>
    <div className={"conversation"}>
      {" "}
      <p>
        <strong>{"Ana:"}</strong>
        {" ¡Hola! ¿Cómo estás?"}
      </p>
      {" "}
      <p className={"arabic"}>{"مرحباً، كيف حالك؟"}</p>
      {" "}
      <p>
        <strong>{"Carlos:"}</strong>
        {" Estoy bien, gracias."}
      </p>
      {" "}
      <p className={"arabic"}>{"أنا بخير، شكراً."}</p>
      {" "}
      <p>
        <strong>{"Ana:"}</strong>
        {" ¡Hasta luego!"}
      </p>
      {" "}
      <p className={"arabic"}>{"أراك لاحقاً!"}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"استخدم tú مع الأصدقاء وusted في المواقف الرسمية. للتعريف بنفسك استخدم Me llamo ثم اسمك."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Buenos días"}</h3>
            <p>{"صباح الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"Buenas tardes"}</h3>
            <p>{"مساء الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"Me llamo Ana."}</h3>
            <p>{"اسمي آنا"}</p>
          </div>
          <div className="word-card">
            <h3>{"¿Cómo estás?"}</h3>
            <p>{"كيف حالك؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"Estoy bien, gracias."}</h3>
            <p>{"أنا بخير شكراً"}</p>
          </div>
          <div className="word-card">
            <h3>{"Mucho gusto."}</h3>
            <p>{"تشرفت بمعرفتك"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"ضع علامة الاستفهام المقلوبة في بداية السؤال."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use numbers and colors in context."}</div>
    <h2>{"Numbers and colors"}</h2>
    <h3>{"Numbers and Colors"}</h3>
    <div className={"example"}>
      {" "}
      <p>{"uno – One – واحد"}</p>
      {" "}
      <p>{"dos – Two – اثنان"}</p>
      {" "}
      <p>{"tres – Three – ثلاثة"}</p>
      {" "}
      <p>{"rojo – Red – أحمر"}</p>
      {" "}
      <p>{"azul – Blue – أزرق"}</p>
      {" "}
      <p>{"verde – Green – أخضر"}</p>
      {" "}
    </div>
    <h3>{"More Examples"}</h3>
    <div className={"example"}>
      {" "}
      <p>{"Tengo dos libros."}</p>
      {" "}
      <p className={"arabic"}>{"لدي كتابان."}</p>
      {" "}
      <p>{"El coche es rojo."}</p>
      {" "}
      <p className={"arabic"}>{"السيارة حمراء."}</p>
      {" "}
      <p>{"La mochila es azul."}</p>
      {" "}
      <p className={"arabic"}>{"الحقيبة زرقاء."}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"تتوافق صفات الألوان الشائعة مع جنس الاسم وعدده. تعلم الأعداد أولاً ثم استخدمها لوصف الأشياء والأسعار."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"uno, dos, tres"}</h3>
            <p>{"واحد، اثنان، ثلاثة"}</p>
          </div>
          <div className="word-card">
            <h3>{"cuatro, cinco, seis"}</h3>
            <p>{"أربعة، خمسة، ستة"}</p>
          </div>
          <div className="word-card">
            <h3>{"siete, ocho, nueve, diez"}</h3>
            <p>{"سبعة، ثمانية، تسعة، عشرة"}</p>
          </div>
          <div className="word-card">
            <h3>{"una casa blanca"}</h3>
            <p>{"منزل أبيض"}</p>
          </div>
          <div className="word-card">
            <h3>{"dos libros rojos"}</h3>
            <p>{"كتابان أحمران"}</p>
          </div>
          <div className="word-card">
            <h3>{"¿Cuánto cuesta?"}</h3>
            <p>{"كم السعر؟"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"انتبه إلى الفرق بين un libro وuna mesa."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use articles in context."}</div>
    <h2>{"Articles"}</h2>
    <h3>{"Definite Articles – el and la"}</h3>
    <p>{"Spanish nouns are generally masculine or feminine."}</p>
    <p className={"arabic"}>{"تستخدم el مع الأسماء المذكرة و la مع الأسماء المؤنثة في المفرد عادةً."}</p>
    <div className={"example"}>
      {" "}
      <p>{"el libro – The book – الكتاب"}</p>
      {" "}
      <p>{"la casa – The house – المنزل"}</p>
      {" "}
      <p>{"el coche – The car – السيارة"}</p>
      {" "}
      <p>{"la escuela – The school – المدرسة"}</p>
      {" "}
    </div>
    <h3>{"Personal Pronouns and Present Tense"}</h3>
    <p>{"Spanish verbs change according to the subject."}</p>
    <p className={"arabic"}>{"يتغير تصريف الفعل الإسباني حسب الفاعل."}</p>
    <h3>{"Personal Pronouns"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Spanish"}</th>
          {" "}
          <th>{"Arabic"}</th>
          {" "}
          <th>{"hablar – To speak"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"yo"}</td>
          {" "}
          <td>{"أنا"}</td>
          {" "}
          <td>{"hablo"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"tú"}</td>
          {" "}
          <td>{"أنت"}</td>
          {" "}
          <td>{"hablas"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"él / ella"}</td>
          {" "}
          <td>{"هو / هي"}</td>
          {" "}
          <td>{"habla"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"nosotros"}</td>
          {" "}
          <td>{"نحن"}</td>
          {" "}
          <td>{"hablamos"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"vosotros"}</td>
          {" "}
          <td>{"أنتم"}</td>
          {" "}
          <td>{"habláis"}</td>
          {" "}
        </tr>
        {" "}
        <tr>
          {" "}
          <td>{"ellos / ellas"}</td>
          {" "}
          <td>{"هم / هن"}</td>
          {" "}
          <td>{"hablan"}</td>
          {" "}
        </tr>
        {" "}
      </tbody>
    </table>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>{"الأسماء لها جنس نحوي. el وla للمفرد وlos وlas للجمع. أدوات النكرة un وuna."}</p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"el libro"}</h3>
            <p>{"الكتاب"}</p>
          </div>
          <div className="word-card">
            <h3>{"la mesa"}</h3>
            <p>{"الطاولة"}</p>
          </div>
          <div className="word-card">
            <h3>{"los libros"}</h3>
            <p>{"الكتب"}</p>
          </div>
          <div className="word-card">
            <h3>{"las mesas"}</h3>
            <p>{"الطاولات"}</p>
          </div>
          <div className="word-card">
            <h3>{"un perro"}</h3>
            <p>{"كلب"}</p>
          </div>
          <div className="word-card">
            <h3>{"una casa"}</h3>
            <p>{"منزل"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"احفظ جنس الاسم مع الكلمة؛ ليست كل الأسماء المنتهية بـ a مؤنثة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use sentence structure in context."}</div>
    <h2>{"Sentence structure"}</h2>
    <h3>{"Sentence Structure"}</h3>
    <div className={"rule"}>
      {"\n                    Subject + Conjugated Verb + Other Information\n                "}
    </div>
    <h3>{"Practical Examples"}</h3>
    <div className={"example"}>
      {" "}
      <h3>{"Positive"}</h3>
      {" "}
      <p>{"Yo hablo español."}</p>
      {" "}
      <p className={"arabic"}>{"أنا أتحدث الإسبانية."}</p>
      {" "}
    </div>
    <div className={"example"}>
      {" "}
      <h3>{"Negative"}</h3>
      {" "}
      <p>{"Yo no hablo español."}</p>
      {" "}
      <p className={"arabic"}>{"أنا لا أتحدث الإسبانية."}</p>
      {" "}
    </div>
    <div className={"example"}>
      {" "}
      <h3>{"Question"}</h3>
      {" "}
      <p>{"¿Hablas español?"}</p>
      {" "}
      <p className={"arabic"}>{"هل تتحدث الإسبانية؟"}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"في المضارع تتغير نهاية الفعل حسب الفاعل. مع hablar نقول hablo وhablas وhabla. يمكن حذف الضمير عندما يكون واضحاً."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Yo hablo español."}</h3>
            <p>{"أتحدث الإسبانية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Tú hablas inglés."}</h3>
            <p>{"تتحدث الإنجليزية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Ella habla árabe."}</h3>
            <p>{"تتحدث العربية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Nosotros hablamos español."}</h3>
            <p>{"نتحدث الإسبانية"}</p>
          </div>
          <div className="word-card">
            <h3>{"No hablo francés."}</h3>
            <p>{"لا أتحدث الفرنسية"}</p>
          </div>
          <div className="word-card">
            <h3>{"¿Hablas español?"}</h3>
            <p>{"هل تتحدث الإسبانية؟"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"ضع no قبل الفعل للنفي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use family in context."}</div>
    <h2>{"Family"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم mi للمفرد وmis للجمع."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Mi hermana estudia. — أختي تدرس."}</p>
      <p>{"Mis padres trabajan. — والداي يعملان."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use daily routine in context."}</div>
    <h2>{"Daily routine"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"الأفعال الانعكاسية تستخدم me وte وse."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Me levanto temprano. — أستيقظ مبكراً."}</p>
      <p>{"Se acuesta tarde. — ينام متأخراً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 1 of 7"}</p>
    <div className={"rule"}>
      {"Learning goal: understand and use expressing ability and necessity in context."}
    </div>
    <h2>{"Expressing Ability and Necessity"}</h2>
    <h3>{"Expressing Ability and Necessity"}</h3>
    <p>{"Use poder for ability and tener que for necessity."}</p>
    <p className={"arabic"}>{"نستخدم poder للتعبير عن القدرة و tener que للتعبير عن الضرورة."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Puedo hablar español."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع التحدث بالإسبانية."}</p>
      {" "}
      <p>{"Tengo que estudiar."}</p>
      {" "}
      <p className={"arabic"}>{"يجب علي الدراسة."}</p>
      {" "}
      <p>{"Quiero viajar."}</p>
      {" "}
      <p className={"arabic"}>{"أريد السفر."}</p>
      {" "}
    </div>
    <h3>{"Shopping and Ordering Food"}</h3>
    {shoppingPractice("Spanish")}
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use common prepositions in context."}</div>
    <h2>{"Common Prepositions"}</h2>
    <h3>{"Common Prepositions"}</h3>
    <p>{"Prepositions describe places and relationships."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Estoy en casa."}</p>
      {" "}
      <p className={"arabic"}>{"أنا في المنزل."}</p>
      {" "}
      <p>{"El libro está sobre la mesa."}</p>
      {" "}
      <p className={"arabic"}>{"الكتاب على الطاولة."}</p>
      {" "}
      <p>{"Café sin azúcar."}</p>
      {" "}
      <p className={"arabic"}>{"قهوة بدون سكر."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 3 of 7"}</p>
    <div className={"rule"}>
      {"Learning goal: understand and use past tense – pretérito indefinido in context."}
    </div>
    <h2>{"Past Tense – Pretérito Indefinido"}</h2>
    <h3>{"Past Tense – Pretérito Indefinido"}</h3>
    <p>{"This tense describes completed actions in the past."}</p>
    <p className={"arabic"}>{"يستخدم هذا الزمن للتعبير عن الأحداث المكتملة في الماضي."}</p>
    <h3>{"Verb Conjugation"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Pronoun"}</th>
          {" "}
          <th>{"hablar"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"yo"}</td>
          <td>{"hablé"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"tú"}</td>
          <td>{"hablaste"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"él / ella"}</td>
          <td>{"habló"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"nosotros"}</td>
          <td>{"hablamos"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"vosotros"}</td>
          <td>{"hablasteis"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ellos / ellas"}</td>
          <td>{"hablaron"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use imperfect in context."}</div>
    <h2>{"Imperfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"يصف الماضي المعتاد أو الخلفية."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"De niño jugaba mucho. — كنت ألعب كثيراً طفلاً."}</p>
      <p>{"Hacía frío. — كان الجو بارداً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use direct objects in context."}</div>
    <h2>{"Direct objects"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"lo وla يحلان محل المفعول المباشر المفرد."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Lo veo. — أراه."}</p>
      <p>{"La conozco. — أعرفها."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use shopping and food vocabulary in context."}</div>
    <h2>{"Shopping and food vocabulary"}</h2>
    <h3>{"Useful Vocabulary"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"el pan"}</h3>
        {" "}
        <p>{"Bread – خبز"}</p>
        {" "}
        <p>{"Compro pan."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"el agua"}</h3>
        {" "}
        <p>{"Water – ماء"}</p>
        {" "}
        <p>{"Bebo agua."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"el precio"}</h3>
        {" "}
        <p>{"Price – السعر"}</p>
        {" "}
        <p>{"El precio es bueno."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"la cuenta"}</h3>
        {" "}
        <p>{"Bill – الفاتورة"}</p>
        {" "}
        <p>{"La cuenta, por favor."}</p>
        {" "}
      </div>
      {" "}
    </div>
    <h3>{"At the Restaurant"}</h3>
    <div className={"conversation"}>
      {" "}
      <p>
        <strong>{"Waiter:"}</strong>
        {" ¿Qué desea?"}
      </p>
      {" "}
      <p className={"arabic"}>{"ماذا ترغب؟"}</p>
      {" "}
      <p>
        <strong>{"Customer:"}</strong>
        {" Quiero un café, por favor."}
      </p>
      {" "}
      <p className={"arabic"}>{"أريد قهوة من فضلك."}</p>
      {" "}
      <p>
        <strong>{"Customer:"}</strong>
        {" ¿Cuánto cuesta?"}
      </p>
      {" "}
      <p className={"arabic"}>{"كم سعره؟"}</p>
      {" "}
      <p>
        <strong>{"Waiter:"}</strong>
        {" Cuesta tres euros."}
      </p>
      {" "}
      <p className={"arabic"}>{"سعره ثلاثة يورو."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use travel in context."}</div>
    <h2>{"Travel"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم en لوسيلة النقل."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Voy en tren. — أذهب بالقطار."}</p>
      <p>{"¿Dónde está la estación? — أين المحطة؟"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use connecting sentences in context."}</div>
    <h2>{"Connecting Sentences"}</h2>
    <h3>{"Connecting Sentences"}</h3>
    <p>{"Conjunctions help connect ideas and explain reasons."}</p>
    <p className={"arabic"}>{"تساعد أدوات الربط على ربط الأفكار والتعبير عن الأسباب."}</p>
    <h3>{"Common Conjunctions"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"porque"}</h3>
        {" "}
        <p>{"Because – لأن"}</p>
        {" "}
        <p>{"Estudio porque me gusta."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"pero"}</h3>
        {" "}
        <p>{"But – لكن"}</p>
        {" "}
        <p>{"Es difícil, pero interesante."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"y"}</h3>
        {" "}
        <p>{"And – و"}</p>
        {" "}
        <p>{"Estudio y trabajo."}</p>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use present perfect in context."}</div>
    <h2>{"Present perfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"haber في المضارع مع اسم المفعول."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"He terminado. — لقد انتهيت."}</p>
      <p>{"Hemos comido. — لقد أكلنا."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use comparative and superlative in context."}</div>
    <h2>{"Comparative and Superlative"}</h2>
    <h3>{"Comparative and Superlative"}</h3>
    <p>{"Use más que to compare and el más or la más to express the highest degree."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Madrid es más grande que Toledo."}</p>
      {" "}
      <p className={"arabic"}>{"مدريد أكبر من طليطلة."}</p>
      {" "}
      <p>{"Este libro es mejor que el otro."}</p>
      {" "}
      <p className={"arabic"}>{"هذا الكتاب أفضل من الآخر."}</p>
      {" "}
      <p>{"Ana es la más rápida del grupo."}</p>
      {" "}
      <p className={"arabic"}>{"آنا هي الأسرع في المجموعة."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use expressing your opinion in context."}</div>
    <h2>{"Expressing Your Opinion"}</h2>
    <h3>{"Expressing Your Opinion"}</h3>
    <p>{"Learn how to express opinions and agree politely."}</p>
    <p className={"arabic"}>{"تعلم التعبير عن الرأي والموافقة بطريقة مهذبة."}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use indirect questions in context."}</div>
    <h2>{"Indirect questions"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تحتفظ أدوات الاستفهام بنبرتها في السؤال غير المباشر."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"No sé dónde vive. — لا أعرف أين يسكن."}</p>
      <p>{"Dime cuándo llegas. — أخبرني متى تصل."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advice in context."}</div>
    <h2>{"Advice"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم deberías للنصيحة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Deberías descansar. — ينبغي أن ترتاح."}</p>
      <p>{"Deberías estudiar más. — ينبغي أن تدرس أكثر."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use cause and result in context."}</div>
    <h2>{"Cause and result"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"porque للسبب وpor eso للنتيجة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Estudio porque tengo un examen. — أدرس لأن لدي امتحاناً."}</p>
      <p>{"Llueve, por eso me quedo. — تمطر لذلك أبقى."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use the subjunctive – subjuntivo in context."}</div>
    <h2>{"The Subjunctive – Subjuntivo"}</h2>
    <h3>{"The Subjunctive – Subjuntivo"}</h3>
    <p>{"The subjunctive is often used to express wishes, doubts and emotions."}</p>
    <p className={"arabic"}>{"يستخدم هذا الأسلوب للتعبير عن الأمنيات والشكوك والمشاعر."}</p>
    <h3>{"Common Verb Forms"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Infinitive"}</th>
          {" "}
          <th>{"Subjunctive – yo"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"hablar"}</td>
          <td>{"hable"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"comer"}</td>
          <td>{"coma"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"vivir"}</td>
          <td>{"viva"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ser"}</td>
          <td>{"sea"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use imperfect subjunctive in context."}</div>
    <h2>{"Imperfect subjunctive"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"يستخدم بعد رغبة في الماضي وفي الشرط الافتراضي."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Quería que vinieras. — أردت أن تأتي."}</p>
      <p>{"Si tuviera tiempo, viajaría. — لو لدي وقت لسافرت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use passive voice in context."}</div>
    <h2>{"Passive Voice"}</h2>
    <h3>{"Passive Voice"}</h3>
    <p>{"The passive voice focuses on the action or the thing affected by it."}</p>
    <p className={"arabic"}>{"يركز المبني للمجهول على الحدث أو الشيء الذي وقع عليه الفعل."}</p>
    <h3>{"Grammar Rule"}</h3>
    <div className={"rule"}>{"\n                    Subject + ser + Past Participle\n                "}</div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advanced connecting words in context."}</div>
    <h2>{"Advanced Connecting Words"}</h2>
    <h3>{"Advanced Connecting Words"}</h3>
    <p>{"Aunque means although, and sin embargo means however."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Aunque estoy cansado, sigo estudiando."}</p>
      {" "}
      <p className={"arabic"}>{"رغم أنني متعب، أواصل الدراسة."}</p>
      {" "}
      <p>{"Es difícil. Sin embargo, me gusta."}</p>
      {" "}
      <p className={"arabic"}>{"إنه صعب، ومع ذلك يعجبني."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past perfect in context."}</div>
    <h2>{"Past perfect"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"había مع اسم المفعول لحدث أسبق."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ya había comido. — كنت قد أكلت."}</p>
      <p>{"Habían salido antes. — كانوا قد خرجوا سابقاً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use argumentation in context."}</div>
    <h2>{"Argumentation"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم por un lado وpor otro للموازنة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Por un lado es útil; por otro, es caro. — من جهة مفيد ومن جهة غال."}</p>
      <p>{"En conclusión, vale la pena. — في الختام يستحق العناء."}</p>
    </div>
    {" "}
  </>
];
export default spanish;
