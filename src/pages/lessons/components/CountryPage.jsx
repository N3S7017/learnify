import React from 'react';
import CountryContent from './CountryContent.jsx';

function CountryPage({
  countries,
  codes,
  language,
  data,
  chooseCountry,
  chooseLanguage,
  onBack
}) {
  return <>
    <button onClick={onBack}>
                Back to Languages
            </button>
    <div className="country-nav">
      {countries.map((country, i) => <button
        key={i}
        className="culture-link"
        onClick={() => chooseCountry(i)}
      >
                        {codes[i]} · {country}
                    </button>)}
    </div>
    <CountryContent language={language} />
    <button
      className="culture-link"
      onClick={() => chooseLanguage(language)}
    >
                Learn {data.name}
            </button>
  </>;
}
export default CountryPage;
