import germanyImage from "./images/germany.jpg";
import spainImage from "./images/spain.jpg";
import turkeyImage from "./images/turkey.jpg";
import italyImage from "./images/italy.jpg";
import koreaImage from "./images/korea.jpg";
import ukImage from "./images/uk.jpg";

// Korean flag lines

function koreanBars(x, y, angle, bars) {
    let lines = "";

    for (let i = 0; i < bars.length; i++) {
        const position = (i - 1) * 4;

        if (bars[i]) {
            lines += `<path d="M-7 ${position} H-1.5 M1.5 ${position} H7"/>`;
        } else {
            lines += `<path d="M-7 ${position} H7"/>`;
        }
    }

    return `
        <g transform="translate(${x} ${y}) rotate(${angle})"
           stroke="black" stroke-width="2.5">
            ${lines}
        </g>
    `;
}


// Countries and flags

export const countries = [
    {
        selector: "#DE",
        name: "Germany",
        flag: `
            <rect width="90" height="20" fill="black"/>
            <rect y="20" width="90" height="20" fill="#DD0000"/>
            <rect y="40" width="90" height="20" fill="#FFCE00"/>
        `
    },
    {
        selector: "#ES",
        name: "Spain",
        flag: `
            <rect width="90" height="60" fill="#AA151B"/>
            <rect y="15" width="90" height="30" fill="#F1BF00"/>
        `
    },
    {
        selector: "#TR, .Turkey",
        name: "Turkey",
        flag: `
            <rect width="90" height="60" fill="#E30A17"/>

            <circle cx="32" cy="30" r="15" fill="white"/>
            <circle cx="36" cy="30" r="12" fill="#E30A17"/>

            <polygon fill="white"
                points="51,30 59,27 59,19 64,25 72,23
                67,30 72,37 64,35 59,41 59,33"/>
        `
    },
    {
        selector: "#IT, .Italy, [name='Italy']",
        name: "Italy",
        flag: `
            <rect width="30" height="60" fill="#009246"/>
            <rect x="30" width="30" height="60" fill="white"/>
            <rect x="60" width="30" height="60" fill="#CE2B37"/>
        `
    },
    {
        selector: "#KR",
        name: "South Korea",
        flag: `
            <rect width="90" height="60" fill="white"/>

            <g transform="translate(45 30) rotate(34)">
                <circle r="15" fill="#0047A0"/>

                <path d="M-15 0 A15 15 0 0 1 15 0
                         A7.5 7.5 0 0 1 0 0
                         A7.5 7.5 0 0 0 -15 0"
                      fill="#CD2E3A"/>
            </g>

            ${koreanBars(18, 13, -56, [0, 0, 0])}
            ${koreanBars(72, 13, 56, [1, 0, 1])}
            ${koreanBars(18, 47, 56, [0, 1, 0])}
            ${koreanBars(72, 47, -56, [1, 1, 1])}
        `
    },
    {
        selector: "#GB, .United.Kingdom",
        name: "United Kingdom",
        flag: `
            <rect width="90" height="60" fill="#012169"/>

            <path d="M0 0 L90 60 M90 0 L0 60"
                  stroke="white" stroke-width="12"/>

            <path d="M0 0 L90 60 M90 0 L0 60"
                  stroke="#C8102E" stroke-width="5"/>

            <path d="M45 0 V60 M0 30 H90"
                  stroke="white" stroke-width="20"/>

            <path d="M45 0 V60 M0 30 H90"
                  stroke="#C8102E" stroke-width="12"/>
        `
    }
];


// Country information

export const cardDetails = {
    "Germany": {
        capital: "Berlin",
        language: "German",
        landmark: "Brandenburg Gate",
        image: germanyImage
    },

    "Spain": {
        capital: "Madrid",
        language: "Spanish",
        landmark: "Sagrada Familia",
        image: spainImage
    },

    "Turkey": {
        capital: "Ankara",
        language: "Turkish",
        landmark: "Hagia Sophia",
        image: turkeyImage
    },

    "Italy": {
        capital: "Rome",
        language: "Italian",
        landmark: "Colosseum",
        image: italyImage
    },

    "South Korea": {
        capital: "Seoul",
        language: "Korean",
        landmark: "Gyeongbokgung Palace",
        image: koreaImage
    },

    "United Kingdom": {
        capital: "London",
        language: "English",
        landmark: "Big Ben",
        image: ukImage
    }
};


// Countries sharing the same language

export const primaryLanguages = {
    "Germany": [
        ["AT", "Austria"],
        ["CH", "Switzerland"],
        ["LI", "Liechtenstein"]
    ],

    "Spain": [
        ["MX", "Mexico"],
        ["AR", "Argentina"],
        ["CO", "Colombia"],
        ["PE", "Peru"],
        ["CL", "Chile"],
        ["VE", "Venezuela"],
        ["EC", "Ecuador"],
        ["BO", "Bolivia"],
        ["UY", "Uruguay"],
        ["CU", "Cuba"],
        ["DO", "Dominican Republic"],
        ["GT", "Guatemala"],
        ["HN", "Honduras"],
        ["SV", "El Salvador"],
        ["NI", "Nicaragua"],
        ["CR", "Costa Rica"],
        ["PA", "Panama"]
    ],

    "Turkey": [],

    "Italy": [
        ["CH", "Switzerland"],
        ["SM", "San Marino"]
    ],

    "South Korea": [
        ["KP", "North Korea", "Democratic People's Republic of Korea"]
    ],

    "United Kingdom": [
        ["US", "United States"],
        ["CA", "Canada"],
        ["AU", "Australia"],
        ["NZ", "New Zealand"],
        ["IE", "Ireland"]
    ]
};
