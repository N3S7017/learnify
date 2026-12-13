import { shoppingCheck } from "./shopping.jsx";
import { questionBank } from '../quizzes/questions.js';

export function makePlacementQuestions(language, targetLevel) {
  const levelCodes = ['A1', 'A2', 'B1', 'B2'];
  const questions = [];
  for (let levelIndex = 0; levelIndex < targetLevel; levelIndex++) {
    const bank = [...(questionBank[language]?.[levelCodes[levelIndex]] || [])];
    for (const item of bank.sort(() => Math.random() - .5).slice(0, 3)) questions.push({
      levelIndex,
      levelCode: levelCodes[levelIndex],
      question: item[0],
      answer: item[1],
      options: item.slice(1).filter(Boolean).sort(() => Math.random() - .5)
    });
  }
  return questions;
}

export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function getLessonCheck(data, lesson, arabic) {
  if (data.name === 'Spanish' && lesson === 7 || ['Turkish', 'Korean'].includes(data.name) && lesson === 11) {
    return shoppingCheck(data.name, arabic);
  }
  const language = data.name;
  const firstLessonChecks = {
    Italian: [
      ['Which Italian word means “house”?', ['casa', 'mano', 'sole'], 'casa'],
      ['Which Italian word means “sun”?', ['sole', 'casa', 'mano'], 'sole']
    ],
    German: [
      ['Which sound does German W usually represent?', ['v', 'w', 'y'], 'v'],
      ['What does “Haus” mean?', ['house', 'water', 'school'], 'house']
    ],
    Spanish: [
      ['Which letter is silent in “hola”?', ['h', 'l', 'a'], 'h'],
      ['What does “casa” mean?', ['house', 'table', 'hand'], 'house']
    ],
    Turkish: [
      ['Which sound does Turkish Ç represent?', ['ch', 'sh', 'j'], 'ch'],
      ['What does “su” mean?', ['water', 'house', 'hand'], 'water']
    ],
    Korean: [
      [
        'What is Hangul?',
        ['The Korean writing system', 'A Korean greeting', 'A number system'],
        'The Korean writing system'
      ],
      ['Which letters combine to make “가” (ga)?', ['ㄱ + ㅏ', 'ㄴ + ㅏ', 'ㅁ + ㅜ'], 'ㄱ + ㅏ']
    ],
    English: [
      ['Which word begins with the /k/ sound?', ['cat', 'book', 'sun'], 'cat'],
      ['Which word means the opposite of “hot”?', ['cold', 'warm', 'bright'], 'cold']
    ]
  };
  const levelStarts = [];
  let offset = 0;
  for (const size of data.sizes) {
    levelStarts.push(offset);
    offset += size;
  }
  const levelIndex = levelStarts.findIndex((start, index) => lesson >= start && lesson < start + data.sizes[index]);
  const levelCode = ['A1', 'A2', 'B1', 'B2'][Math.max(0, levelIndex)];
  const bank = questionBank[language]?.[levelCode] || [];
  if (lesson === 0 && firstLessonChecks[language]) return {
    questions: firstLessonChecks[language].map(([question, options, answer]) => ({
      question,
      options,
      answer
    }))
  };
  if (!bank.length) return {
    questions: [{
      question: 'Which topic did this lesson focus on?',
      options: [
        data.titles[lesson],
        data.titles[Math.max(0, lesson - 1)],
        data.titles[Math.min(data.titles.length - 1, lesson + 1)]
      ],
      answer: data.titles[lesson]
    }]
  };
  const relativeIndex = Math.max(0, lesson - levelStarts[Math.max(0, levelIndex)]);
  const questionCount = Math.min(2, bank.length);
  const questions = Array.from({
    length: questionCount
  }, (_, index) => bank[(relativeIndex * 2 + index) % bank.length]);
  return {
    questions: questions.map(([question, answer, distractor1, distractor2]) => ({
      question,
      options: [answer, distractor1, distractor2],
      answer
    }))
  };
}
