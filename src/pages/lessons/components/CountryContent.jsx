import React from "react";

function CountryContent({
  language
}) {
  if (language === 0) return <>
    {" "}
    <h1>{"Discover Germany"}</h1>
    <p className={"intro"}>{"Capital: Berlin · Language: German"}</p>
    <section className={"dash-panel country-section"}>
      <h2>{"Historical & Heritage Sites"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Brandenburger%20Tor%20abends.jpg?width=800"}
        alt={"Brandenburg Gate"}
      />
      <h3>{"Brandenburg Gate"}</h3>
      <p>
        {"The Brandenburg Gate is a neoclassical monument in Berlin and a symbol of German reunification. The Brandenburg Gate and Cologne Cathedral."}
      </p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Culture & Traditions"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Oktoberfest%202007.jpg?width=800"}
        alt={"Oktoberfest"}
      />
      <h3>{"Oktoberfest"}</h3>
      <p>{"Christmas markets and regional festivals such as Oktoberfest in Munich."}</p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Traditional Food"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Pretzel_(1).jpg?width=800"}
        alt={"Pretzels"}
      />
      <h3>{"Pretzels"}</h3>
      <p>{"Pretzels, regional breads and potato dishes."}</p>
    </section>
    <section className={"dash-panel"}>
      <h2>{"Useful Expressions"}</h2>
      <p>{"Guten Tag — Good day. Danke — Thank you."}</p>
      <h3>{"Culture Tip"}</h3>
      <p>{"Use Sie in formal situations and du with friends."}</p>
    </section>
    {" "}
  </>;
  if (language === 1) return <>
    {" "}
    <h1>{"Discover Spain"}</h1>
    <p className={"intro"}>{"Capital: Madrid · Language: Spanish"}</p>
    <section className={"dash-panel country-section"}>
      <h2>{"Historical & Heritage Sites"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Alhambra%20Granada%20Spain.jpg?width=800"}
        alt={"Alhambra"}
      />
      <h3>{"Alhambra"}</h3>
      <p>
        {"The Alhambra in Granada preserves remarkable Nasrid architecture, courtyards and gardens. The Alhambra in Granada and Sagrada Família in Barcelona."}
      </p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Culture & Traditions"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Flamenco%20dancer.jpg?width=800"}
        alt={"Flamenco"}
      />
      <h3>{"Flamenco"}</h3>
      <p>{"Local fiestas, flamenco traditions in Andalusia and regional celebrations."}</p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Traditional Food"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Paella%20valenciana.jpg?width=800"}
        alt={"Paella"}
      />
      <h3>{"Paella"}</h3>
      <p>{"Tapas, tortilla española and Valencian paella."}</p>
    </section>
    <section className={"dash-panel"}>
      <h2>{"Useful Expressions"}</h2>
      <p>{"Hola — Hello. Gracias — Thank you."}</p>
      <h3>{"Culture Tip"}</h3>
      <p>{"Use usted when a more formal form of address is appropriate."}</p>
    </section>
    {" "}
  </>;
  if (language === 2) return <>
    {" "}
    <h1>{"Discover Türkiye"}</h1>
    <p className={"intro"}>{"Capital: Ankara · Language: Turkish"}</p>
    <section className={"dash-panel country-section"}>
      <h2>{"Historical & Heritage Sites"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Hagia%20Sophia%20Mars%202013.jpg?width=800"}
        alt={"Hagia Sophia"}
      />
      <h3>{"Hagia Sophia"}</h3>
      <p>
        {"Hagia Sophia in Istanbul reflects centuries of Byzantine and Ottoman history. Hagia Sophia in Istanbul and the landscapes of Cappadocia."}
      </p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Culture & Traditions"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Turkish%20tea.jpg?width=800"}
        alt={"Tea culture"}
      />
      <h3>{"Tea culture"}</h3>
      <p>{"Hospitality, tea gatherings and traditional celebrations."}</p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Traditional Food"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Baklava.jpg?width=800"}
        alt={"Baklava"}
      />
      <h3>{"Baklava"}</h3>
      <p>{"Simit, börek and regional kebabs."}</p>
    </section>
    <section className={"dash-panel"}>
      <h2>{"Useful Expressions"}</h2>
      <p>{"Merhaba — Hello. Teşekkür ederim — Thank you."}</p>
      <h3>{"Culture Tip"}</h3>
      <p>{"Offering tea to guests is a common gesture of hospitality."}</p>
    </section>
    {" "}
  </>;
  if (language === 3) return <>
    {" "}
    <h1>{"Discover South Korea"}</h1>
    <p className={"intro"}>{"Capital: Seoul · Language: Korean"}</p>
    <section className={"dash-panel country-section"}>
      <h2>{"Historical & Heritage Sites"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Gyeongbokgung%20Palace.jpg?width=800"}
        alt={"Gyeongbokgung Palace"}
      />
      <h3>{"Gyeongbokgung Palace"}</h3>
      <p>
        {"Gyeongbokgung was a principal royal palace of the Joseon dynasty. Gyeongbokgung Palace and Jeju Island."}
      </p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Culture & Traditions"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Hanbok.jpg?width=800"}
        alt={"Hanbok"}
      />
      <h3>{"Hanbok"}</h3>
      <p>{"Seollal (Lunar New Year) and Chuseok harvest celebrations."}</p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Traditional Food"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Kimchi.jpg?width=800"}
        alt={"Kimchi"}
      />
      <h3>{"Kimchi"}</h3>
      <p>{"Kimchi, bibimbap and tteok."}</p>
    </section>
    <section className={"dash-panel"}>
      <h2>{"Useful Expressions"}</h2>
      <p>{"안녕하세요 — Hello. 감사합니다 — Thank you."}</p>
      <h3>{"Culture Tip"}</h3>
      <p>{"Polite speech and a small bow are common in formal greetings."}</p>
    </section>
    {" "}
  </>;
  if (language === 4) return <>
    {" "}
    <h1>{"Discover Italy"}</h1>
    <p className={"intro"}>{"Capital: Rome · Language: Italian"}</p>
    <section className={"dash-panel country-section"}>
      <h2>{"Historical & Heritage Sites"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Colosseum%20in%20Rome%2C%20Italy%20-%20April%202007.jpg?width=800"}
        alt={"Colosseum"}
      />
      <h3>{"Colosseum"}</h3>
      <p>
        {"The Colosseum is an ancient Roman amphitheatre and a landmark of Roman engineering. The Colosseum in Rome and the canals of Venice."}
      </p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Culture & Traditions"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Venice%20Carnival.jpg?width=800"}
        alt={"Venice Carnival"}
      />
      <h3>{"Venice Carnival"}</h3>
      <p>{"Regional festivals, family meals and local artistic traditions."}</p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Traditional Food"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Pizza%20Margherita.jpg?width=800"}
        alt={"Pizza"}
      />
      <h3>{"Pizza"}</h3>
      <p>{"Pasta, risotto and Neapolitan pizza."}</p>
    </section>
    <section className={"dash-panel"}>
      <h2>{"Useful Expressions"}</h2>
      <p>{"Buongiorno — Good morning. Grazie — Thank you."}</p>
      <h3>{"Culture Tip"}</h3>
      <p>{"Buongiorno is a useful polite greeting in shops and formal settings."}</p>
    </section>
    {" "}
  </>;
  if (language === 5) return <>
    {" "}
    <h1>{"Discover United Kingdom"}</h1>
    <p className={"intro"}>{"Capital: London · Language: English"}</p>
    <section className={"dash-panel country-section"}>
      <h2>{"Historical & Heritage Sites"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Stonehenge.jpg?width=800"}
        alt={"Stonehenge"}
      />
      <h3>{"Stonehenge"}</h3>
      <p>
        {"Stonehenge is a prehistoric stone monument in southern England. The Palace of Westminster and Edinburgh Castle."}
      </p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Culture & Traditions"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Afternoon%20tea.jpg?width=800"}
        alt={"Afternoon tea"}
      />
      <h3>{"Afternoon tea"}</h3>
      <p>{"Regional traditions, theatre and celebrations such as Bonfire Night."}</p>
    </section>
    <section className={"dash-panel country-section"}>
      <h2>{"Traditional Food"}</h2>
      <img
        className={"country-photo"}
        src={"https://commons.wikimedia.org/wiki/Special:FilePath/Fish%20and%20chips.jpg?width=800"}
        alt={"Fish and chips"}
      />
      <h3>{"Fish and chips"}</h3>
      <p>{"Fish and chips, scones and regional dishes."}</p>
    </section>
    <section className={"dash-panel"}>
      <h2>{"Useful Expressions"}</h2>
      <p>{"Hello — Hello. Thank you — Thank you."}</p>
      <h3>{"Culture Tip"}</h3>
      <p>{"Please and thank you are useful in everyday polite requests."}</p>
    </section>
    {" "}
  </>;
  return null;
}
export default CountryContent;
