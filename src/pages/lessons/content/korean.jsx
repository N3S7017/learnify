import { shoppingPractice } from "../shopping.jsx";
import React from "react";
import Alphabet from "../components/Alphabet.jsx";
const korean = [
  <>
    {" "}
    <p>{"Level 1 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use hangul alphabet in context."}</div>
    <h2>{"Hangul alphabet"}</h2>
    <div className={"extra-learning"}>
      <h3>{"Start from zero"}</h3>
      <p className={"arabic"}>
        {"الهانغول نظام كتابة يجمع الحروف في مقاطع. اقرأ الحروف أولاً، ثم تعلم تركيب المقاطع في الدرس التالي قبل قواعد النطق."}
      </p>
      <p>{"ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ"}</p>
      <p>{"ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ"}</p>
      <p>{"ㄴ + ㅏ = 나 (na) — أنا (في سياق غير رسمي)"}</p>
    </div>
    <h3>{"Korean Alphabet – Hangul"}</h3>
    <p>{"Hangul is the Korean writing system. It has 14 basic consonants and 10 basic vowels."}</p>
    <p className={"arabic"}>
      {"\n                    الهانغول هو نظام الكتابة الكوري، ويتكون من 14 حرفاً ساكناً أساسياً و10 حروف صوتية أساسية.\n                "}
    </p>
    <h3>{"Basic Consonants"}</h3>
    <Alphabet
      letters={[
        ["ㄱ", "g/k"],
        ["ㄴ", "n"],
        ["ㄷ", "d/t"],
        ["ㄹ", "r/l"],
        ["ㅁ", "m"],
        ["ㅂ", "b/p"],
        ["ㅅ", "s"],
        ["ㅇ", "silent/ng"],
        ["ㅈ", "j"],
        ["ㅊ", "ch"],
        ["ㅋ", "k"],
        ["ㅌ", "t"],
        ["ㅍ", "p"],
        ["ㅎ", "h"]
      ]}
    />
    <h3>{"Basic Vowels"}</h3>
    <Alphabet
      letters={[
        ["ㅏ", "a"],
        ["ㅑ", "ya"],
        ["ㅓ", "eo"],
        ["ㅕ", "yeo"],
        ["ㅗ", "o"],
        ["ㅛ", "yo"],
        ["ㅜ", "u"],
        ["ㅠ", "yu"],
        ["ㅡ", "eu"],
        ["ㅣ", "i"]
      ]}
    />
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الهانغول يتكون من 14 صامتاً و10 حركات أساسية. تجمع الحروف في كتل مقطعية بدلاً من كتابتها في صف منفصل."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"ㄱ ㄴ ㄷ ㄹ"}</h3>
            <p>{"أصوات تقريبية ك/غ، ن، ت/د، ر/ل"}</p>
          </div>
          <div className="word-card">
            <h3>{"ㅁ ㅂ ㅅ"}</h3>
            <p>{"م، ب/پ، س"}</p>
          </div>
          <div className="word-card">
            <h3>{"ㅇ ㅈ ㅎ"}</h3>
            <p>{"صامت في البداية أو ng في النهاية، ج، هـ"}</p>
          </div>
          <div className="word-card">
            <h3>{"ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ"}</h3>
            <p>{"حركات أساسية"}</p>
          </div>
          <div className="word-card">
            <h3>{"가"}</h3>
            <p>{"ga"}</p>
          </div>
          <div className="word-card">
            <h3>{"나"}</h3>
            <p>{"na"}</p>
          </div>
          <div className="word-card">
            <h3>{"한글"}</h3>
            <p>{"الهانغول"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"النطق يتغير حسب موقع الحرف، لذلك التقريب العربي ليس مطابقاً تماماً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use building syllables in context."}</div>
    <h2>{"Building syllables"}</h2>
    <h3>{"Building Korean Syllables"}</h3>
    <div className={"example"}>
      {" "}
      <p>{"ㄱ + ㅏ = 가 (ga)"}</p>
      {" "}
      <p>{"ㄴ + ㅏ = 나 (na)"}</p>
      {" "}
      <p>{"ㅁ + ㅏ = 마 (ma)"}</p>
      {" "}
      <p>{"ㅎ + ㅏ = 하 (ha)"}</p>
      {" "}
    </div>
    <h3>{"Personal Pronouns and Present Tense"}</h3>
    <p>{"Korean verbs usually appear at the end of the sentence."}</p>
    <p className={"arabic"}>{"تأتي الأفعال الكورية عادةً في نهاية الجملة."}</p>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"ابدأ بصامت وحركة ثم أضف صامتاً نهائياً عند الحاجة. تتكون الكلمات من مقطع واحد أو أكثر."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"ㄱ + ㅏ = 가"}</h3>
            <p>{"ga"}</p>
          </div>
          <div className="word-card">
            <h3>{"ㄴ + ㅏ = 나"}</h3>
            <p>{"na"}</p>
          </div>
          <div className="word-card">
            <h3>{"ㅁ + ㅜ = 무"}</h3>
            <p>{"mu"}</p>
          </div>
          <div className="word-card">
            <h3>{"ㄱ + ㅏ + ㄴ = 간"}</h3>
            <p>{"gan"}</p>
          </div>
          <div className="word-card">
            <h3>{"학교"}</h3>
            <p>{"مدرسة"}</p>
          </div>
          <div className="word-card">
            <h3>{"사람"}</h3>
            <p>{"شخص"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"عند بدء المقطع بحركة نكتب ㅇ قبلها."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use pronunciation in context."}</div>
    <h2>{"Pronunciation"}</h2>
    <h3>{"Pronunciation Rules"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Letter"}</th>
          {" "}
          <th>{"Approximate Sound"}</th>
          {" "}
          <th>{"Example"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"ㄱ"}</td>
          <td>{"g / k"}</td>
          <td>{"가"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ㄴ"}</td>
          <td>{"n"}</td>
          <td>{"나"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ㄷ"}</td>
          <td>{"d / t"}</td>
          <td>{"다"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ㅁ"}</td>
          <td>{"m"}</td>
          <td>{"마"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ㅂ"}</td>
          <td>{"b / p"}</td>
          <td>{"바"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ㅅ"}</td>
          <td>{"s"}</td>
          <td>{"사"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"ㅎ"}</td>
          <td>{"h"}</td>
          <td>{"하"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    <h3>{"Vocabulary Cards"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"안녕하세요"}</h3>
        {" "}
        <p>{"Annyeonghaseyo"}</p>
        {" "}
        <p>{"Hello – مرحباً"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"감사합니다"}</h3>
        {" "}
        <p>{"Gamsahamnida"}</p>
        {" "}
        <p>{"Thank you – شكراً"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"네"}</h3>
        {" "}
        <p>{"Ne"}</p>
        {" "}
        <p>{"Yes – نعم"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"아니요"}</h3>
        {" "}
        <p>{"Aniyo"}</p>
        {" "}
        <p>{"No – لا"}</p>
        {" "}
      </div>
      {" "}
    </div>
    <h3>{"Real-life Conversation"}</h3>
    <div className={"conversation"}>
      {" "}
      <p>
        <strong>{"Minji:"}</strong>
        {" 안녕하세요!"}
      </p>
      {" "}
      <p className={"arabic"}>{"مرحباً!"}</p>
      {" "}
      <p>
        <strong>{"Jin:"}</strong>
        {" 만나서 반가워요."}
      </p>
      {" "}
      <p className={"arabic"}>{"سعيد بلقائك."}</p>
      {" "}
      <p>
        <strong>{"Minji:"}</strong>
        {" 저도 반가워요."}
      </p>
      {" "}
      <p className={"arabic"}>{"وأنا أيضاً سعيدة بلقائك."}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الصامت ㅇ لا صوت له في بداية المقطع ويقرأ ng في نهايته. الحركات العمودية توضع يمين الصامت والأفقية تحته."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"아"}</h3>
            <p>{"a"}</p>
          </div>
          <div className="word-card">
            <h3>{"오"}</h3>
            <p>{"o"}</p>
          </div>
          <div className="word-card">
            <h3>{"우"}</h3>
            <p>{"u"}</p>
          </div>
          <div className="word-card">
            <h3>{"이"}</h3>
            <p>{"i"}</p>
          </div>
          <div className="word-card">
            <h3>{"강"}</h3>
            <p>{"gang، نهر"}</p>
          </div>
          <div className="word-card">
            <h3>{"안녕하세요"}</h3>
            <p>{"مرحباً"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"انتبه إلى الصامت النهائي عند قراءة المقطع."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use pronouns and polite sentences in context."}</div>
    <h2>{"Pronouns and polite sentences"}</h2>
    <h3>{"Personal Pronouns"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Korean"}</th>
          {" "}
          <th>{"Pronunciation"}</th>
          {" "}
          <th>{"Arabic"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"저"}</td>
          <td>{"jeo"}</td>
          <td>{"أنا – مهذب"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"나"}</td>
          <td>{"na"}</td>
          <td>{"أنا – غير رسمي"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"너"}</td>
          <td>{"neo"}</td>
          <td>{"أنت – غير رسمي"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"우리"}</td>
          <td>{"uri"}</td>
          <td>{"نحن"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"그들"}</td>
          <td>{"geudeul"}</td>
          <td>{"هم"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    <h3>{"Sentence Structure"}</h3>
    <div className={"rule"}>{"\n                    Subject + Object + Verb\n                "}</div>
    <h3>{"Practical Examples"}</h3>
    <div className={"example"}>
      {" "}
      <h3>{"Positive"}</h3>
      {" "}
      <p>{"저는 한국어를 공부해요."}</p>
      {" "}
      <p className={"arabic"}>{"أنا أدرس اللغة الكورية."}</p>
      {" "}
    </div>
    <div className={"example"}>
      {" "}
      <h3>{"Negative"}</h3>
      {" "}
      <p>{"저는 한국어를 안 공부해요."}</p>
      {" "}
      <p className={"arabic"}>{"أنا لا أدرس اللغة الكورية."}</p>
      {" "}
    </div>
    <div className={"example"}>
      {" "}
      <h3>{"Question"}</h3>
      {" "}
      <p>{"한국어를 공부해요?"}</p>
      {" "}
      <p className={"arabic"}>{"هل تدرس اللغة الكورية؟"}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"الترتيب المعتاد فاعل ثم مفعول ثم فعل. 저 ضمير أنا المهذب. تستخدم 은/는 للموضوع و을/를 للمفعول."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"저는 학생이에요."}</h3>
            <p>{"أنا طالب"}</p>
          </div>
          <div className="word-card">
            <h3>{"저는 한국어를 공부해요."}</h3>
            <p>{"أدرس الكورية"}</p>
          </div>
          <div className="word-card">
            <h3>{"저는 물을 마셔요."}</h3>
            <p>{"أشرب الماء"}</p>
          </div>
          <div className="word-card">
            <h3>{"이것은 책이에요."}</h3>
            <p>{"هذا كتاب"}</p>
          </div>
          <div className="word-card">
            <h3>{"감사합니다."}</h3>
            <p>{"شكراً"}</p>
          </div>
          <div className="word-card">
            <h3>{"저는 학생이 아니에요."}</h3>
            <p>{"أنا لست طالباً"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"يمكن حذف الضمير إذا كان مفهوماً من السياق."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use numbers and colors in context."}</div>
    <h2>{"Numbers and colors"}</h2>
    <h3>{"Numbers and Colors"}</h3>
    <p>{"Korean has two number systems. These are basic native Korean numbers."}</p>
    <div className={"example"}>
      {" "}
      <p>{"하나 – hana – One – واحد"}</p>
      {" "}
      <p>{"둘 – dul – Two – اثنان"}</p>
      {" "}
      <p>{"셋 – set – Three – ثلاثة"}</p>
      {" "}
      <p>{"빨간색 – Red – أحمر"}</p>
      {" "}
      <p>{"파란색 – Blue – أزرق"}</p>
      {" "}
      <p>{"초록색 – Green – أخضر"}</p>
      {" "}
    </div>
    <h3>{"More Examples"}</h3>
    <div className={"example"}>
      {" "}
      <p>{"책이 두 권 있어요."}</p>
      {" "}
      <p className={"arabic"}>{"لدي كتابان."}</p>
      {" "}
      <p>{"가방이 파란색이에요."}</p>
      {" "}
      <p className={"arabic"}>{"الحقيبة زرقاء."}</p>
      {" "}
      <p>{"빨간색을 좋아해요."}</p>
      {" "}
      <p className={"arabic"}>{"أحب اللون الأحمر."}</p>
      {" "}
    </div>
    <div className={"extra-learning"}>
      <h3>{"Detailed explanation"}</h3>
      <p className={"arabic"}>
        {"للكورية نظامان للأعداد. الأعداد الصينية الكورية تستخدم مثلاً للأسعار، والأعداد الكورية الأصلية تستخدم مع عدادات كثيرة."}
      </p>
      <div className="vocabulary-list">
        <p>Word / Sentence — Arabic meaning</p>
        <div className="card-row">
          <div className="word-card">
            <h3>{"일, 이, 삼, 사, 오"}</h3>
            <p>{"واحد إلى خمسة بالنظام الصيني الكوري"}</p>
          </div>
          <div className="word-card">
            <h3>{"하나, 둘, 셋, 넷, 다섯"}</h3>
            <p>{"واحد إلى خمسة بالنظام الأصلي"}</p>
          </div>
          <div className="word-card">
            <h3>{"빨간색"}</h3>
            <p>{"أحمر"}</p>
          </div>
          <div className="word-card">
            <h3>{"파란색"}</h3>
            <p>{"أزرق"}</p>
          </div>
          <div className="word-card">
            <h3>{"초록색"}</h3>
            <p>{"أخضر"}</p>
          </div>
          <div className="word-card">
            <h3>{"책 두 권"}</h3>
            <p>{"كتابان"}</p>
          </div>
        </div>
      </div>
      <h3>{"Important note"}</h3>
      <p className={"arabic"}>{"تتغير 하나 و둘 و셋 إلى 한 و두 و세 قبل كثير من العدادات."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use family in context."}</div>
    <h2>{"Family"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"تختلف ألفاظ الأخوة حسب جنس المتحدث وعمر الأخ."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"우리 어머니는 선생님이에요. — أمي معلمة."}</p>
      <p>{"제 동생은 학생이에요. — أخي أو أختي الأصغر طالب."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 1 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use daily routine in context."}</div>
    <h2>{"Daily routine"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"غالباً يأتي الفعل في نهاية الجملة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"매일 공부해요. — أدرس كل يوم."}</p>
      <p>{"아침에 운동해요. — أتمرن صباحاً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use location particles in context."}</div>
    <h2>{"Location Particles"}</h2>
    <h3>{"Location Particles"}</h3>
    <p>{"Use 에 for destinations or locations and 에서 for places where actions happen."}</p>
    <p className={"arabic"}>{"تستخدم 에 للدلالة على الوجهة أو الموقع، و 에서 لمكان حدوث الفعل."}</p>
    <div className={"example"}>
      {" "}
      <p>{"학교에 가요."}</p>
      {" "}
      <p className={"arabic"}>{"أذهب إلى المدرسة."}</p>
      {" "}
      <p>{"집에서 공부해요."}</p>
      {" "}
      <p className={"arabic"}>{"أدرس في المنزل."}</p>
      {" "}
      <p>{"책이 책상 위에 있어요."}</p>
      {" "}
      <p className={"arabic"}>{"الكتاب على المكتب."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 2 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use object particles in context."}</div>
    <h2>{"Object particles"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"을 بعد الصامت و를 بعد الحركة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"책을 읽어요. — أقرأ كتاباً."}</p>
      <p>{"커피를 마셔요. — أشرب القهوة."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 3 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use progressive in context."}</div>
    <h2>{"Progressive"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"고 있어요 يدل على الاستمرار."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"지금 공부하고 있어요. — أدرس الآن."}</p>
      <p>{"친구를 기다리고 있어요. — أنتظر صديقي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 4 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use korean past tense in context."}</div>
    <h2>{"Korean Past Tense"}</h2>
    <h3>{"Korean Past Tense"}</h3>
    <p>{"Korean uses endings such as 았어요 and 었어요 to describe past actions."}</p>
    <p className={"arabic"}>{"تستخدم اللغة الكورية نهايات خاصة بالأفعال للتعبير عن الماضي."}</p>
    <h3>{"Common Verb Forms"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Verb"}</th>
          {" "}
          <th>{"Past Tense"}</th>
          {" "}
          <th>{"Arabic"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"가다"}</td>
          <td>{"갔어요"}</td>
          <td>{"ذهب"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"먹다"}</td>
          <td>{"먹었어요"}</td>
          <td>{"أكل"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"보다"}</td>
          <td>{"봤어요"}</td>
          <td>{"شاهد"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"공부하다"}</td>
          <td>{"공부했어요"}</td>
          <td>{"درس"}</td>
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
    <p>{"Use -(으)ㄹ 수 있어요 to express ability."}</p>
    <p className={"arabic"}>{"تستخدم هذه الصيغة للتعبير عن القدرة على فعل شيء."}</p>
    <div className={"example"}>
      {" "}
      <p>{"한국어를 말할 수 있어요."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع التحدث بالكورية."}</p>
      {" "}
      <p>{"수영할 수 있어요."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع السباحة."}</p>
      {" "}
      <p>{"읽을 수 있어요."}</p>
      {" "}
      <p className={"arabic"}>{"أستطيع القراءة."}</p>
      {" "}
    </div>
    <h3>{"Shopping and Ordering Food"}</h3>
    {shoppingPractice("Korean")}
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 2 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use food and shopping vocabulary in context."}</div>
    <h2>{"Food and shopping vocabulary"}</h2>
    <h3>{"Useful Vocabulary"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"빵"}</h3>
        {" "}
        <p>{"Bread – خبز"}</p>
        {" "}
        <p>{"빵을 먹어요."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"물"}</h3>
        {" "}
        <p>{"Water – ماء"}</p>
        {" "}
        <p>{"물을 마셔요."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"커피"}</h3>
        {" "}
        <p>{"Coffee – قهوة"}</p>
        {" "}
        <p>{"커피를 마셔요."}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"가격"}</h3>
        {" "}
        <p>{"Price – السعر"}</p>
        {" "}
        <p>{"가격이 얼마예요?"}</p>
        {" "}
      </div>
      {" "}
    </div>
    <h3>{"At the Restaurant"}</h3>
    <div className={"conversation"}>
      {" "}
      <p>
        <strong>{"Waiter:"}</strong>
        {" 뭐 드릴까요?"}
      </p>
      {" "}
      <p className={"arabic"}>{"ماذا أقدم لك؟"}</p>
      {" "}
      <p>
        <strong>{"Customer:"}</strong>
        {" 커피 한 잔 주세요."}
      </p>
      {" "}
      <p className={"arabic"}>{"كوب قهوة من فضلك."}</p>
      {" "}
      <p>
        <strong>{"Customer:"}</strong>
        {" 얼마예요?"}
      </p>
      {" "}
      <p className={"arabic"}>{"كم السعر؟"}</p>
      {" "}
      <p>
        <strong>{"Waiter:"}</strong>
        {" 삼천 원이에요."}
      </p>
      {" "}
      <p className={"arabic"}>{"ثلاثة آلاف وون."}</p>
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
    <p className={"arabic"}>{"으로 أو 로 لوسيلة النقل."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"기차로 가요. — أذهب بالقطار."}</p>
      <p>{"역이 어디예요? — أين المحطة؟"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 1 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use connecting sentences in context."}</div>
    <h2>{"Connecting Sentences"}</h2>
    <h3>{"Connecting Sentences"}</h3>
    <p>{"Korean uses conjunctions and verb endings to connect ideas."}</p>
    <p className={"arabic"}>{"تستخدم الكورية أدوات الربط ونهايات الأفعال لربط الأفكار."}</p>
    <h3>{"Common Conjunctions"}</h3>
    <div className={"card-row"}>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"그리고"}</h3>
        {" "}
        <p>{"And – و"}</p>
        {" "}
        <p>{"Geurigo"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"하지만"}</h3>
        {" "}
        <p>{"But – لكن"}</p>
        {" "}
        <p>{"Hajiman"}</p>
        {" "}
      </div>
      {" "}
      <div className={"word-card"}>
        {" "}
        <h3>{"그래서"}</h3>
        {" "}
        <p>{"So – لذلك"}</p>
        {" "}
        <p>{"Geuraeseo"}</p>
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
    <p>{"Use 더 for comparison and 가장 for the highest degree."}</p>
    <p className={"arabic"}>{"نستخدم 더 للمقارنة و 가장 للتفضيل."}</p>
    <div className={"example"}>
      {" "}
      <p>{"이 책이 더 재미있어요."}</p>
      {" "}
      <p className={"arabic"}>{"هذا الكتاب أكثر متعة."}</p>
      {" "}
      <p>{"이 차가 더 빨라요."}</p>
      {" "}
      <p className={"arabic"}>{"هذه السيارة أسرع."}</p>
      {" "}
      <p>{"이 책이 가장 좋아요."}</p>
      {" "}
      <p className={"arabic"}>{"هذا الكتاب هو الأفضل بالنسبة لي."}</p>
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
    <p className={"arabic"}>{"는지 تستخدم في الأسئلة غير المباشرة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"어디에 사는지 몰라요. — لا أعرف أين يسكن."}</p>
      <p>{"언제 오는지 알아요? — هل تعرف متى يأتي؟"}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 5 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advice in context."}</div>
    <h2>{"Advice"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"는 게 좋아요 للنصيحة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"쉬는 게 좋아요. — من الأفضل أن ترتاح."}</p>
      <p>{"물을 많이 마시는 게 좋아요. — من الأفضل شرب ماء كثير."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 6 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use cause and result in context."}</div>
    <h2>{"Cause and result"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"기 때문에 تعبر عن السبب."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"비가 오기 때문에 집에 있어요. — أبقى في المنزل لأن المطر يهطل."}</p>
      <p>{"바쁘기 때문에 못 가요. — لا أستطيع الذهاب لأنني مشغول."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 3 / Lesson 7 of 7"}</p>
    <div className={"rule"}>{"Learning goal: understand and use experience in context."}</div>
    <h2>{"Experience"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"아/어 본 적이 있어요 للتجربة السابقة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"한국에 가 본 적이 있어요. — سبق أن ذهبت إلى كوريا."}</p>
      <p>{"김치를 먹어 본 적이 있어요. — سبق أن أكلت الكيمتشي."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 1 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use conditional sentences in context."}</div>
    <h2>{"Conditional Sentences"}</h2>
    <h3>{"Conditional Sentences"}</h3>
    <p>{"Korean uses -(으)면 to express conditions and hypothetical situations."}</p>
    <p className={"arabic"}>{"تستخدم هذه الصيغة للتعبير عن الشروط والمواقف الافتراضية."}</p>
    <h3>{"Common Conditional Forms"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Korean"}</th>
          {" "}
          <th>{"English"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"가면"}</td>
          <td>{"If someone goes"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"먹으면"}</td>
          <td>{"If someone eats"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"있으면"}</td>
          <td>{"If there is"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"공부하면"}</td>
          <td>{"If someone studies"}</td>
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
    <p>{"Korean passive expressions focus on an action or its result."}</p>
    <p className={"arabic"}>{"تركز صيغ المبني للمجهول في الكورية على الحدث أو نتيجته."}</p>
    <h3>{"Common Passive Forms"}</h3>
    <table>
      <tbody>
        {" "}
        <tr>
          {" "}
          <th>{"Active Verb"}</th>
          {" "}
          <th>{"Passive Verb"}</th>
          {" "}
        </tr>
        {" "}
        <tr>
          <td>{"열다 – Open"}</td>
          <td>{"열리다"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"닫다 – Close"}</td>
          <td>{"닫히다"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"보다 – See"}</td>
          <td>{"보이다"}</td>
        </tr>
        {" "}
        <tr>
          <td>{"듣다 – Hear"}</td>
          <td>{"들리다"}</td>
        </tr>
        {" "}
      </tbody>
    </table>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 3 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use advanced connecting words in context."}</div>
    <h2>{"Advanced Connecting Words"}</h2>
    <h3>{"Advanced Connecting Words"}</h3>
    <p>{"Use -지만 for contrast and -기 때문에 to express reasons."}</p>
    <div className={"example"}>
      {" "}
      <p>{"어렵지만 재미있어요."}</p>
      {" "}
      <p className={"arabic"}>{"إنه صعب، لكنه ممتع."}</p>
      {" "}
      <p>{"비가 오기 때문에 집에 있어요."}</p>
      {" "}
      <p className={"arabic"}>{"أبقى في المنزل لأن المطر يهطل."}</p>
      {" "}
      <p>{"피곤하지만 계속 공부해요."}</p>
      {" "}
      <p className={"arabic"}>{"رغم أنني متعب، أواصل الدراسة."}</p>
      {" "}
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 4 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use retrospective modifier in context."}</div>
    <h2>{"Retrospective modifier"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"던 يصف فعلاً ماضياً متكرراً أو غير مكتمل."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"제가 읽던 책이에요. — هذا الكتاب الذي كنت أقرأه."}</p>
      <p>{"자주 가던 식당이에요. — هذا المطعم الذي كنت أرتاده."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 5 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use reported speech in context."}</div>
    <h2>{"Reported speech"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"다고 لنقل الجملة الخبرية مع فعل القول."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"친구가 바쁘다고 했어요. — قال صديقي إنه مشغول."}</p>
      <p>{"내일 온다고 했어요. — قال إنه سيأتي غداً."}</p>
    </div>
    {" "}
  </>,
  <>
    {" "}
    <p>{"Level 4 / Lesson 6 of 6"}</p>
    <div className={"rule"}>{"Learning goal: understand and use argumentation in context."}</div>
    <h2>{"Argumentation"}</h2>
    <h3>{"Explanation"}</h3>
    <p className={"arabic"}>{"반면에 للمقابلة و따라서 للنتيجة."}</p>
    <h3>{"Examples"}</h3>
    <div className={"example"}>
      <p>{"편리한 반면에 비싸요. — هو مريح لكنه غال."}</p>
      <p>{"따라서 다른 방법이 필요해요. — لذلك نحتاج طريقة أخرى."}</p>
    </div>
    {" "}
  </>
];
export default korean;
