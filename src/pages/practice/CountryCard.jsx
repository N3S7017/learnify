import React from "react";
import { Link } from "react-router-dom";
import { cardDetails, primaryLanguages } from "./countries.js";

export default function CountryCard({
  country,
  level,
  arabic
}) {
  const info = cardDetails[country];
  const related = primaryLanguages[country];
  const names = [];
  for (const item of related) {
    names.push(item[1]);
  }
  let description = arabic ? 'لا توجد دول أخرى في هذه القائمة.' : 'No additional countries in this list.';
  if (names.length > 0) {
    description = names.join(', ');
  }

  function hideImage(event) {
    event.currentTarget.style.display = 'none';
  }
  return <aside id="country-info">
    <img
      key={country}
      id="country-photo"
      src={info.image}
      alt={info.landmark}
      onError={hideImage}
    />
    <h2 id="country-name">{country}</h2>
    <p id="country-capital">
      {arabic ? 'العاصمة:' : 'Capital:'}
      {" "}
      {arabic
        ? {
          Berlin: 'برلين',
          Madrid: 'مدريد',
          Ankara: 'أنقرة',
          Rome: 'روما',
          Seoul: 'سيول',
          London: 'لندن'
        }[info.capital]
        : info.capital}
    </p>
    <p id="country-language">
                {arabic ? 'اللغة:' : 'Language:'} {info.language}
            </p>
    <p id="country-landmark">
      {arabic ? 'معلم مشهور:' : 'Famous Landmark:'}
      {" "}
      {arabic
        ? {
          'Brandenburg Gate': 'بوابة براندنبورغ',
          'Sagrada Familia': 'كنيسة العائلة المقدسة',
          'Hagia Sophia': 'آيا صوفيا',
          'Colosseum': 'الكولوسيوم',
          'Gyeongbokgung Palace': 'قصر غيونغبوك',
          'Big Ben': 'بيغ بن'
        }[info.landmark] || info.landmark
        : info.landmark}
    </p>
    <h3>{arabic ? 'دول أخرى تتحدث هذه اللغة' : 'Countries Sharing This Language'}</h3>
    <p id="language-description">
                {description}
            </p>
    <Link
      id="start-practice"
      to={`/lessons?language=${encodeURIComponent(info.language)}&level=${encodeURIComponent(level)}`}
      data-language={info.language}
      data-level={level}
    >
      {arabic ? `ابدأ دروس ${info.language}` : `Start ${info.language} Lessons`}
    </Link>
  </aside>;
} // Quiz section

// Review section

// My progress

// Main application
