import { shoppingPractice } from "../shopping.jsx";
import React from "react";
import Alphabet from "../components/Alphabet.jsx";
const turkish = [
  <>
    {" "}
    <p>{"Level 1 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use alphabet and pronunciation in context."}</div>
    <h2>{"Alphabet and pronunciation"}</h2>
    <div className={"extra-learning"}>
      <h3>{"Start from zero"}</h3>
      <p className={"arabic"}>
        {"التركية لها 29 حرفاً. انتبه للفرق بين I وİ، ولا يوجد Q أو W أو X في الأبجدية التركية الأساسية."}
      </p>
      <h3>{"Alphabet"}</h3>
      <Alphabet
        letters={[
          ["A", "آ"],
          ["B", "بي"],
          ["C", "جي"],
          ["Ç", "تشي"],
          ["D", "دي"],
          ["E", "إيه"],
          ["F", "في"],
          ["G", "غي"],
          ["Ğ", "يموشاك غي"],
          ["H", "هي"],
          ["I", "صوت غير موجود بالعربية"],
          ["İ", "إي"],
          ["J", "ژي"],
          ["K", "كي"],
          ["L", "لي"],
          ["M", "مي"],
          ["N", "ني"],
          ["O", "أو"],
          ["Ö", "صوت مدور"],
          ["P", "پي"],
          ["R", "ري"],
          ["S", "سي"],
          ["Ş", "شي"],
          ["T", "تي"],
          ["U", "أوو"],
          ["Ü", "صوت مدور"],
          ["V", "ڤي"],
          ["Y", "يي"],
          ["Z", "زي"]
        ]}
      />
      <h3>{"First words"}</h3>
      <p>{"ev — منزل"}</p>
      <p>{"su — ماء"}</p>
      <p>{"el — يد"}</p>
      <p className={"arabic"}>
        {"اقرأ أسماء الحروف أولاً ثم حاول التعرف عليها داخل الكلمات. بعد ذلك انتقل لقواعد الأصوات التالية؛ اسم الحرف قد يختلف عن صوته داخل الكلمة."}
      </p>
    </div>
    <h3>{"Turkish Alphabet and Greetings"}</h3>
    <p>{"The Turkish alphabet contains 29 letters."}</p>
    <p className={"arabic"}>{"تتكون الأبجدية التركية من 29 حرفاً."}</p>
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
          <td>{"C"}</td>
          <td>{"English j"}</td>
          <td>{"Cam"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"Ç"}</td>
          <td>{"ch"}</td>
          <td>{"Çay"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"Ş"}</td>
          <td>{"sh"}</td>
          <td>{"Şeker"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"Ğ"}</td>
          <td>{"Often lengthens a vowel"}</td>
          <td>{"Dağ"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"İ"}</td>
          <td>{"ee"}</td>
          <td>{"İki"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"Ö"}</td>
          <td>{"Rounded e"}</td>
          <td>{"Göz"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"Ü"}</td>
          <td>{"Rounded i"}</td>
          <td>{"Üç"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الأبجدية التركية 29 حرفاً. انتبه إلى الفرق بين i وı، وبين o وö، وبين u وü. الحرف ş مثل ش وç مثل تش."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"çay"}</h3>
            <p>{"شاي"}</p>
          </div>
          <div className="word-card">
            <h3>{"şeker"}</h3>
            <p>{"سكر"}</p>
          </div>
          <div className="word-card">
            <h3>{"gün"}</h3>
            <p>{"يوم"}</p>
          </div>
          <div className="word-card">
            <h3>{"ışık"}</h3>
            <p>{"ضوء"}</p>
          </div>
          <div className="word-card">
            <h3>{"göl"}</h3>
            <p>{"بحيرة"}</p>
          </div>
          <div className="word-card">
            <h3>{"merhaba"}</h3>
            <p>{"مرحباً"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"الحرف ğ غالباً يطيل الحركة السابقة ولا ينطق كالجيم العربية."}</p>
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
        <h3>{"Merhaba"}</h3>
        {" "}
        <p>{"Hello"}</p>
        {" "}
        <p>{"مرحباً"}</p>
        {" "}
        <p>{"Merhaba, Ali!"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Teşekkürler"}</h3>
        {" "}
        <p>{"Thank you"}</p>
        {" "}
        <p>{"شكراً"}</p>
        {" "}
        <p>{"Çok teşekkürler."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Lütfen"}</h3>
        {" "}
        <p>{"Please"}</p>
        {" "}
        <p>{"من فضلك"}</p>
        {" "}
        <p>{"Bir çay, lütfen."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"Günaydın"}</h3>
        {" "}
        <p>{"Good morning"}</p>
        {" "}
        <p>{"صباح الخير"}</p>
        {" "}
        <p>{"Günaydın, Ayşe!"}</p>
        {" "}
      </div>
      {" "}
    </div>
    <h3>{"Real-life Conversation"}</h3>
    <div className={"conversation"}>
      {" "}
      <p>
        <strong>{"Ayşe:"}</strong>
        {" Merhaba! Nasılsın?"}
      </p>
      {" "}
      <p className={"arabic"}>{"مرحباً، كيف حالك؟"}</p>
      {" "}
      <p>
        <strong>{"Ali:"}</strong>
        {" İyiyim, teşekkürler."}
      </p>
      {" "}
      <p className={"arabic"}>{"أنا بخير، شكراً."}</p>
      {" "}
      <p>
        <strong>{"Ayşe:"}</strong>
        {" Görüşürüz!"}
      </p>
      {" "}
      <p className={"arabic"}>{"أراك لاحقاً!"}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"استخدم Merhaba للتحية وNasılsın? مع شخص تعرفه. الصيغة الرسمية أو للجمع Nasılsınız?"}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Günaydın"}</h3>
            <p>{"صباح الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"İyi akşamlar"}</h3>
            <p>{"مساء الخير"}</p>
          </div>
          <div className="word-card">
            <h3>{"Benim adım Ali."}</h3>
            <p>{"اسمي علي"}</p>
          </div>
          <div className="word-card">
            <h3>{"Nasılsın?"}</h3>
            <p>{"كيف حالك؟"}</p>
          </div>
          <div className="word-card">
            <h3>{"İyiyim, teşekkürler."}</h3>
            <p>{"أنا بخير شكراً"}</p>
          </div>
          <div className="word-card">
            <h3>{"Görüşürüz."}</h3>
            <p>{"إلى اللقاء"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"استخدم teşekkür ederim للتعبير عن الشكر."}</p>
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
      <p>{"bir – One – واحد"}</p>
      {" "}
      <p>{"iki – Two – اثنان"}</p>
      {" "}
      <p>{"üç – Three – ثلاثة"}</p>
      {" "}
      <p>{"kırmızı – Red – أحمر"}</p>
      {" "}
      <p>{"mavi – Blue – أزرق"}</p>
      {" "}
      <p>{"yeşil – Green – أخضر"}</p>
      {" "}
    </div>
    <h3>{"More Examples"}</h3>
    <div className={"example"}>
      {" "}
      <p>{"İki kitabım var."}</p>
      {" "}
      <p className={"arabic"}>{"لدي كتابان."}</p>
      {" "}
      <p>{"Araba kırmızı."}</p>
      {" "}
      <p className={"arabic"}>{"السيارة حمراء."}</p>
      {" "}
      <p>{"Çantam mavi."}</p>
      {" "}
      <p className={"arabic"}>{"حقيبتي زرقاء."}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الأعداد والصفات تأتي عادة قبل الاسم. لا يتغير اللون حسب جنس الاسم لأن التركية لا تملك جنساً نحوياً."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"bir, iki, üç"}</h3>
            <p>{"واحد، اثنان، ثلاثة"}</p>
          </div>
          <div className="word-card">
            <h3>{"dört, beş, altı"}</h3>
            <p>{"أربعة، خمسة، ستة"}</p>
          </div>
          <div className="word-card">
            <h3>{"yedi, sekiz, dokuz, on"}</h3>
            <p>{"سبعة، ثمانية، تسعة، عشرة"}</p>
          </div>
          <div className="word-card">
            <h3>{"kırmızı araba"}</h3>
            <p>{"سيارة حمراء"}</p>
          </div>
          <div className="word-card">
            <h3>{"mavi çanta"}</h3>
            <p>{"حقيبة زرقاء"}</p>
          </div>
          <div className="word-card">
            <h3>{"iki yeşil elma"}</h3>
            <p>{"تفاحتان خضراوان"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"استخدم الاسم مفرداً بعد العدد."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use plural nouns in context."}</div>
    <h2>{"Plural nouns"}</h2>
    <h3>{"Plural Nouns"}</h3>
    <p>{"Use the suffixes -lar and -ler to form plurals according to vowel harmony."}</p>
    <p className={"arabic"}>{"نستخدم اللاحقتين lar و ler لتكوين الجمع حسب قاعدة انسجام الحروف الصوتية."}</p>
    <div className={"example"}>
      {" "}
      <p>{"kitap – kitaplar – كتاب / كتب"}</p>
      {" "}
      <p>{"ev – evler – منزل / منازل"}</p>
      {" "}
      <p>{"araba – arabalar – سيارة / سيارات"}</p>
      {" "}
      <p>{"çiçek – çiçekler – زهرة / زهور"}</p>
      {" "}
    </div>
    <h3>{"Personal Pronouns and Present Continuous"}</h3>
    <p>{"Turkish uses verb suffixes to express tense and person."}</p>
    <p className={"arabic"}>{"تستخدم التركية اللواحق للتعبير عن الزمن والفاعل."}</p>
    <h3>{"Personal Pronouns"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Turkish"}</th>
          {" "}
          <th>{"Arabic"}</th>
          {" "}
          <th>{"gelmek – To come"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"ben"}</td>
          <td>{"أنا"}</td>
          <td>{"geliyorum"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"sen"}</td>
          <td>{"أنت"}</td>
          <td>{"geliyorsun"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"o"}</td>
          <td>{"هو / هي"}</td>
          <td>{"geliyor"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"biz"}</td>
          <td>{"نحن"}</td>
          <td>{"geliyoruz"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"siz"}</td>
          <td>{"أنتم"}</td>
          <td>{"geliyorsunuz"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"onlar"}</td>
          <td>{"هم"}</td>
          <td>{"geliyorlar"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>{"نضيف lar أو ler حسب آخر حركة في الكلمة. بعد العدد لا نضيف عادة علامة الجمع."}</p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"kitaplar"}</h3>
            <p>{"كتب"}</p>
          </div>
          <div className="word-card">
            <h3>{"evler"}</h3>
            <p>{"منازل"}</p>
          </div>
          <div className="word-card">
            <h3>{"arabalar"}</h3>
            <p>{"سيارات"}</p>
          </div>
          <div className="word-card">
            <h3>{"güller"}</h3>
            <p>{"ورود"}</p>
          </div>
          <div className="word-card">
            <h3>{"iki kitap"}</h3>
            <p>{"كتابان"}</p>
          </div>
          <div className="word-card">
            <h3>{"üç ev"}</h3>
            <p>{"ثلاثة منازل"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"لا تقل iki kitaplar عند العد العادي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use sentence structure in context."}</div>
    <h2>{"Sentence structure"}</h2>
    <h3>{"Sentence Structure"}</h3>
    <div className={"rule"}>{"\n                    Subject + Object + Verb\n                "}</div>
    <h3>{"Practical Examples"}</h3>
    <div className={"example"}>
      {" "}
      <h3>{"Positive"}</h3>
      {" "}
      <p>{"Ben Türkçe öğreniyorum."}</p>
      {" "}
      <p className={"arabic"}>{"أنا أتعلم التركية."}</p>
      {" "}
    </div>
    <div className={"example"}>
      {" "}
      <h3>{"Negative"}</h3>
      {" "}
      <p>{"Ben Türkçe öğrenmiyorum."}</p>
      {" "}
      <p className={"arabic"}>{"أنا لا أتعلم التركية."}</p>
      {" "}
    </div>
    <div className={"example"}>
      {" "}
      <h3>{"Question"}</h3>
      {" "}
      <p>{"Türkçe öğreniyor musun?"}</p>
      {" "}
      <p className={"arabic"}>{"هل تتعلم التركية؟"}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الترتيب المعتاد فاعل ثم مفعول ثم فعل. المضارع المستمر يستخدم اللاحقة yor مع نهايات الشخص."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"Ben Türkçe öğreniyorum."}</h3>
            <p>{"أتعلم التركية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Sen kitap okuyorsun."}</h3>
            <p>{"أنت تقرأ كتاباً"}</p>
          </div>
          <div className="word-card">
            <h3>{"O çay içiyor."}</h3>
            <p>{"هو يشرب الشاي"}</p>
          </div>
          <div className="word-card">
            <h3>{"Biz çalışıyoruz."}</h3>
            <p>{"نحن نعمل"}</p>
          </div>
          <div className="word-card">
            <h3>{"Türkçe öğrenmiyorum."}</h3>
            <p>{"لا أتعلم التركية"}</p>
          </div>
          <div className="word-card">
            <h3>{"Geliyor musun?"}</h3>
            <p>{"هل أنت قادم؟"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"أداة السؤال mi وأشكالها تكتب منفصلة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use family in context."}</div>
    <h2>{"Family"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تلحق لاحقة الملكية بالاسم."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Bu benim annem. — هذه أمي."}</p>
      <p>{"Bu benim kardeşim. — هذا أخي أو أختي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use daily routine in context."}</div>
    <h2>{"Daily routine"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"المضارع المستمر يستخدم لاحقة yor."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Her gün kitap okuyorum. — أقرأ كتاباً كل يوم."}</p>
      <p>{"Sabah erken kalkıyorum. — أستيقظ مبكراً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use expressing location in context."}</div>
    <h2>{"Expressing Location"}</h2>
    <h3>{"Expressing Location"}</h3>
    <p>{"Turkish uses the suffixes -da, -de, -ta and -te to express location."}</p>
    <p className={"arabic"}>{"تستخدم هذه اللواحق للتعبير عن المكان."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Evdeyim."}</p>
      {" "}
      <p className={"arabic"}>{"أنا في المنزل."}</p>
      {" "}
      <p>{"Okuldayım."}</p>
      {" "}
      <p className={"arabic"}>{"أنا في المدرسة."}</p>
      {" "}
      <p>{"Kitap masada."}</p>
      {" "}
      <p className={"arabic"}>{"الكتاب على الطاولة."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use accusative in context."}</div>
    <h2>{"Accusative"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"المفعول المحدد يأخذ لاحقة i أو بدائلها."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Kitabı okuyorum. — أقرأ الكتاب."}</p>
      <p>{"Suyu içiyorum. — أشرب الماء."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use habitual tense in context."}</div>
    <h2>{"Habitual tense"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"المضارع الواسع يعبر عن العادات."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Her gün yürürüm. — أمشي كل يوم."}</p>
      <p>{"Çay içerim. — أشرب الشاي عادة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past tense – geçmiş zaman in context."}</div>
    <h2>{"Past Tense – Geçmiş Zaman"}</h2>
    <h3>{"Past Tense – Geçmiş Zaman"}</h3>
    <p>{"The definite past tense describes completed past actions."}</p>
    <p className={"arabic"}>{"يستخدم الماضي المحدد للتعبير عن الأحداث المكتملة في الماضي."}</p>
    <h3>{"Verb Conjugation"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Pronoun"}</th>
          {" "}
          <th>{"gelmek"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"ben"}</td>
          <td>{"geldim"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"sen"}</td>
          <td>{"geldin"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"o"}</td>
          <td>{"geldi"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"biz"}</td>
          <td>{"geldik"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"siz"}</td>
          <td>{"geldiniz"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"onlar"}</td>
          <td>{"geldiler"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use expressing ability in context."}</div>
    <h2>{"Expressing Ability"}</h2>
    <h3>{"Expressing Ability"}</h3>
    <p>{"Use the suffix -abil or -ebil to express ability."}</p>
    <p className={"arabic"}>{"تستخدم لاحقة abil أو ebil للتعبير عن القدرة."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Türkçe konuşabilirim."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع التحدث بالتركية."}</p>
      {" "}
      <p>{"Yüzebilirim."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع السباحة."}</p>
      {" "}
      <p>{"Sana yardım edebilirim."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع مساعدتك."}</p>
      {" "}
    </div>
    <h3>{"Shopping and Ordering Food"}</h3>
    {shoppingPractice("Turkish")}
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
        <h3>{"ekmek"}</h3>
        {" "}
        <p>{"Bread – خبز"}</p>
        {" "}
        <p>{"Ekmek alıyorum."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"su"}</h3>
        {" "}
        <p>{"Water – ماء"}</p>
        {" "}
        <p>{"Su içiyorum."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"fiyat"}</h3>
        {" "}
        <p>{"Price – السعر"}</p>
        {" "}
        <p>{"Fiyatı ne kadar?"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"hesap"}</h3>
        {" "}
        <p>{"Bill – الفاتورة"}</p>
        {" "}
        <p>{"Hesap, lütfen."}</p>
        {" "}
      </div>
      {" "}
    </div>
    <h3>{"At the Restaurant"}</h3>
    <div className={"conversation"}>
      {" "}
      <p>
        <strong>{"Waiter:"}</strong>
        {" Ne istersiniz?"}
      </p>
      {" "}
      <p className={"arabic"}>{"ماذا ترغب؟"}</p>
      {" "}
      <p>
        <strong>{"Customer:"}</strong>
        {" Bir çay, lütfen."}
      </p>
      {" "}
      <p className={"arabic"}>{"كوب شاي من فضلك."}</p>
      {" "}
      <p>
        <strong>{"Customer:"}</strong>
        {" Ne kadar?"}
      </p>
      {" "}
      <p className={"arabic"}>{"كم السعر؟"}</p>
      {" "}
      <p>
        <strong>{"Waiter:"}</strong>
        {" Elli lira."}
      </p>
      {" "}
      <p className={"arabic"}>{"خمسون ليرة."}</p>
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
    <p className={"arabic"}>{"ile أو la لوسيلة النقل."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Trenle gidiyorum. — أذهب بالقطار."}</p>
      <p>{"İstasyon nerede? — أين المحطة؟"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use connecting sentences in context."}</div>
    <h2>{"Connecting Sentences"}</h2>
    <h3>{"Connecting Sentences"}</h3>
    <p>{"Conjunctions connect ideas and explain reasons."}</p>
    <p className={"arabic"}>{"تستخدم أدوات الربط لربط الأفكار والتعبير عن الأسباب."}</p>
    <h3>{"Common Conjunctions"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"çünkü"}</h3>
        {" "}
        <p>{"Because – لأن"}</p>
        {" "}
        <p>{"Çünkü mutluyum."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"ama"}</h3>
        {" "}
        <p>{"But – لكن"}</p>
        {" "}
        <p>{"Zor ama güzel."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"ve"}</h3>
        {" "}
        <p>{"And – و"}</p>
        {" "}
        <p>{"Çay ve kahve."}</p>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use comparative and superlative in context."}</div>
    <h2>{"Comparative and Superlative"}</h2>
    <h3>{"Comparative and Superlative"}</h3>
    <p>{"Use daha for comparison and en for the highest degree."}</p>
    <p className={"arabic"}>{"نستخدم daha للمقارنة و en للتفضيل."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Bu araba daha hızlı."}</p>
      {" "}
      <p className={"arabic"}>{"هذه السيارة أسرع."}</p>
      {" "}
      <p>{"Bu kitap daha güzel."}</p>
      {" "}
      <p className={"arabic"}>{"هذا الكتاب أجمل."}</p>
      {" "}
      <p>{"Ali en hızlı öğrenci."}</p>
      {" "}
      <p className={"arabic"}>{"علي هو الطالب الأسرع."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use expressing your opinion in context."}</div>
    <h2>{"Expressing Your Opinion"}</h2>
    <h3>{"Expressing Your Opinion"}</h3>
    <p>{"Learn how to express opinions and agree politely."}</p>
    <p className={"arabic"}>{"تعلم التعبير عن الرأي والموافقة بطريقة مهذبة."}</p>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use indirect questions in context."}</div>
    <h2>{"Indirect questions"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تستخدم تراكيب اسمية مع dik."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Nerede yaşadığını bilmiyorum. — لا أعرف أين يعيش."}</p>
      <p>{"Ne istediğini biliyorum. — أعرف ماذا يريد."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advice in context."}</div>
    <h2>{"Advice"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"لاحقة meli أو malı تعبر عن الوجوب."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Dinlenmelisin. — ينبغي أن ترتاح."}</p>
      <p>{"Daha çok okumalıyız. — ينبغي أن نقرأ أكثر."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use cause and result in context."}</div>
    <h2>{"Cause and result"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"çünkü للسبب وbu yüzden للنتيجة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Yorgunum çünkü çalıştım. — أنا متعب لأنني عملت."}</p>
      <p>{"Yağmur yağıyor, bu yüzden evdeyim. — تمطر لذلك أنا في البيت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use reported past in context."}</div>
    <h2>{"Reported past"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"mış وبدائلها تستخدم للمعلومة المنقولة أو المكتشفة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ali gelmiş. — يبدو أن علياً جاء."}</p>
      <p>{"Yağmur yağmış. — يبدو أنها أمطرت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use conditional sentences in context."}</div>
    <h2>{"Conditional Sentences"}</h2>
    <h3>{"Conditional Sentences"}</h3>
    <p>{"Conditional sentences express conditions and hypothetical situations."}</p>
    <p className={"arabic"}>{"تستخدم الجمل الشرطية للتعبير عن الشروط والمواقف الافتراضية."}</p>
    <h3>{"Common Conditional Forms"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Turkish"}</th>
          {" "}
          <th>{"English"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"Eğer"}</td>
          <td>{"If"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"gelirsen"}</td>
          <td>{"If you come"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"istersen"}</td>
          <td>{"If you want"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"olsaydı"}</td>
          <td>{"If there were"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 2 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use passive voice in context."}</div>
    <h2>{"Passive Voice"}</h2>
    <h3>{"Passive Voice"}</h3>
    <p>{"Passive verbs focus on actions rather than the person performing them."}</p>
    <p className={"arabic"}>{"يركز المبني للمجهول على الحدث بدلاً من الشخص الذي يقوم به."}</p>
    <h3>{"Grammar Rule"}</h3>
    <div className={"rule"}>
      {"\n                    Verb Stem + Passive Suffix + Tense Suffix\n                "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advanced connecting words in context."}</div>
    <h2>{"Advanced Connecting Words"}</h2>
    <h3>{"Advanced Connecting Words"}</h3>
    <p>{"Ancak means however, and buna rağmen means nevertheless."}</p>
    <div className={"example"}>
      {" "}
      <p>{"Çok çalıştı ancak sınavı geçemedi."}</p>
      {" "}
      <p className={"arabic"}>{"درس كثيراً، لكنه لم ينجح في الامتحان."}</p>
      {" "}
      <p>{"Hava soğuk. Buna rağmen dışarı çıkıyorum."}</p>
      {" "}
      <p className={"arabic"}>{"الجو بارد، ومع ذلك أخرج."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use past before past in context."}</div>
    <h2>{"Past before past"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"صيغة mıştı تصف حدثاً أسبق."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Ben gelmeden önce gitmişti. — كان قد غادر قبل مجيئي."}</p>
      <p>{"Yemek yemiştim. — كنت قد أكلت."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use reported speech in context."}</div>
    <h2>{"Reported speech"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"استخدم dedi لنقل الكلام المباشر."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Yorgunum, dedi. — قال أنا متعب."}</p>
      <p>{"Geleceğini söyledi. — قال إنه سيأتي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use argumentation in context."}</div>
    <h2>{"Argumentation"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"bir yandan وdiğer yandan للموازنة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"Bir yandan faydalı, diğer yandan pahalı. — من جهة مفيد ومن جهة غال."}</p>
      <p>{"Sonuç olarak katılıyorum. — في الختام أنا موافق."}</p>
    </div>
    {" "}
  </>
];
export default turkish;
