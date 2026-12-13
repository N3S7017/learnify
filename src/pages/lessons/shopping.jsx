import React from "react";
const phrases = {
  Spanish: [
    "¿Cuánto cuesta este pan?",
    "Cuesta dos euros.",
    "¿Puedo pagar con tarjeta?",
    "Quisiera una sopa, por favor.",
    "¿Me trae agua, por favor?",
    "La cuenta, por favor."
  ],
  Turkish: [
    "Bu ekmek ne kadar?",
    "İki lira.",
    "Kartla ödeyebilir miyim?",
    "Bir çorba alabilir miyim?",
    "Su getirir misiniz?",
    "Hesap, lütfen."
  ],
  Korean: ["이 빵은 얼마예요?", "이천 원이에요.", "카드로 결제할 수 있어요?", "수프 하나 주세요.", "물 좀 주세요.", "계산서 주세요."]
};
const prices = {
  Spanish: ["It costs two euros.", "ثمنه يوروان."],
  Turkish: ["Two liras.", "ليرتان."],
  Korean: ["It’s two thousand won.", "ألفا وون."]
};

export function shoppingPractice(language) {
  const meanings = [
    ["How much is this bread?", "كم سعر هذا الخبز؟"],
    prices[language],
    ["Can I pay by card?", "هل أستطيع الدفع بالبطاقة؟"],
    ["I’d like a soup, please.", "أريد طبق شوربة من فضلك."],
    ["Could I have some water, please?", "هل يمكن أن تحضر لي ماءً؟"],
    ["The bill, please.", "الحساب من فضلك."]
  ];
  const lines = phrases[language].map((text, i) => <div key={text} className="example">
    <p>{text} — {meanings[i][0]}</p>
    <p className="arabic">{meanings[i][1]}</p>
  </div>);
  return <div className="shopping-practice">
    <p>At the bakery, ask the price, listen to the reply and ask to pay by card.</p>
    <p className="arabic">في المخبز، اسأل عن السعر واستمع للإجابة ثم اطلب الدفع بالبطاقة.</p>
    {lines.slice(0, 3)}
    <p>At a café, order soup and water. Then ask for the bill.</p>
    <p className="arabic">في المقهى، اطلب شوربة وماءً ثم اطلب الحساب.</p>
    {lines.slice(3)}
  </div>;
}

export function shoppingCheck(language, arabic) {
  const [price,, card, soup, water, bill] = phrases[language];
  return {
    questions: [
      {
        question: arabic ? "كيف تسأل عن سعر الخبز؟" : "How do you ask the price of the bread?",
        options: [card, price, water],
        answer: price
      },
      {
        question: arabic ? "كيف تطلب الشوربة؟" : "What would you say to order soup?",
        options: [soup, bill, price],
        answer: soup
      },
      {
        question: arabic
          ? "انتهيت من الأكل. كيف تطلب الحساب؟"
          : "You’ve finished eating. How do you ask for the bill?",
        options: [water, card, bill],
        answer: bill
      }
    ]
  };
}
