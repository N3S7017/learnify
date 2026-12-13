import React from 'react';

function Cultures({
  countries,
  capitals,
  codes,
  chooseCountry
}) {
  return <>
    <h1>Explore Languages &amp; Cultures</h1>
    <p className="intro">
                Choose a country to discover its heritage,
                traditions and food.
            </p>
    <div className="culture-grid">
      {countries.map((country, i) => <section key={i} className="dash-panel culture-card">
        <h2>{codes[i]} · {country}</h2>
        <p>Capital: {capitals[i]}</p>
        <button
          className="culture-link"
          onClick={() => chooseCountry(i)}
        >
                            Discover {country}
                        </button>
      </section>)}
    </div>
  </>;
}
export default Cultures;
