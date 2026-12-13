export function localizeQuizQuestion(text, arabic) {
  if (!arabic) return text;
  if (/^Which greeting means good morning\?$/i.test(text)) return 'أي تحية تعني «صباح الخير»؟';
  if (/^What does (.+) mean\?$/i.test(text)) return `ما معنى «${text.match(/^What does (.+) mean\?$/i)?.[1]}»؟`;
  if (/^Complete:\s*/i.test(text)) return `أكمل العبارة: ${text.replace(/^Complete:\s*/i, '').replace(/\s*\([^)]*\)/g, '')}`;
  if (/^Choose the article:/i.test(text)) return `اختر أداة التعريف أو التنكير المناسبة: ${text.replace(/^Choose the article:\s*/i, '')}`;
  if (/^Which phrase means (.+)\?$/i.test(text)) return `أي عبارة تعني «${text.match(/^Which phrase means (.+)\?$/i)?.[1]}»؟`;
  if (/^Which sentence means (.+)\?$/i.test(text)) return `أي جملة تعني «${text.match(/^Which sentence means (.+)\?$/i)?.[1]}»؟`;
  if (/^Which word means (.+)\?$/i.test(text)) return `أي كلمة تعني «${text.match(/^Which word means (.+)\?$/i)?.[1]}»؟`;
  if (/^Which letter is silent in (.+)\?$/i.test(text)) return `أي حرف لا يُنطق في كلمة ${text.match(/^Which letter is silent in (.+)\?$/i)?.[1]}؟`;
  if (/^Which sound does (.+) usually represent\?$/i.test(text)) return `ما الصوت الذي يمثله ${text.match(/^Which sound does (.+) usually represent\?$/i)?.[1]} عادةً؟`;
  if (/^Which connector means because\?$/i.test(text)) return 'أي أداة ربط تعني «لأن»؟';
  if (/^Which connector means and\?$/i.test(text)) return 'أي أداة ربط تعني «و»؟';
  if (/^Which connector means but\?$/i.test(text)) return 'أي أداة ربط تعني «لكن»؟';
  if (/^Which word means two\?$/i.test(text)) return 'أي كلمة تعني «اثنان»؟';
  if (/^Which color is blue\?$/i.test(text)) return 'أي كلمة تعني اللون الأزرق؟';
  if (/^Which pronoun means we\?$/i.test(text)) return 'أي ضمير يعني «نحن»؟';
  if (/^Which .+\?$/i.test(text) || /^Choose .+\?$/i.test(text)) return 'اختر الإجابة الصحيحة من الخيارات التالية.';
  return 'أجب عن السؤال التدريبي باللغة التي تتعلمها.';
}

export function localizeAnswer(text, arabic) {
  if (!arabic) return text;
  return {
    'Thank you': 'شكراً',
    'Thank You': 'شكراً',
    'Good evening': 'مساء الخير',
    'Goodbye': 'إلى اللقاء',
    'Please': 'من فضلك',
    'Yesterday': 'أمس',
    'Tomorrow': 'غداً',
    'Today': 'اليوم',
    'Every day': 'كل يوم',
    'Thank you very much': 'شكراً جزيلاً',
    'Hello': 'مرحباً',
    'Good morning': 'صباح الخير',
    'Good night': 'تصبح على خير',
    'Bread': 'خبز',
    'Water': 'ماء',
    'Price': 'السعر',
    'Bill': 'الفاتورة',
    'Because': 'لأن',
    'But': 'لكن',
    'And': 'و'
  }[text] || text;
}

export function mistakeKey(q) {
  return JSON.stringify([q.language, q.level, q.question]);
}
