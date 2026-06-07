import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import { createTopic, createSubtopic, createQuiz } from './pastpapr-curriculum.mjs';

// pastpapr-curriculum.mjs handles Firebase init internally

// ── Extract questions from HTML ──────────────────────────────────────────────
const html = readFileSync('/home/ubuntu/OSNK-Matematika-SMP-2025.html', 'utf8');
const dom = new JSDOM(html);
const document = dom.window.document;

function stripTags(s) {
  return s.replace(/<[^>]+>/g, ' ').replace(/\$\$?/g, '').replace(/\s+/g, ' ').trim();
}

const questions = [];
const questionEls = document.querySelectorAll('.question');

questionEls.forEach((el) => {
  const num = parseInt(el.id.replace('soal', ''));
  const correctAns = el.dataset.ans;
  const qTextEl = el.querySelector('.q-text');
  const qText = qTextEl ? stripTags(qTextEl.textContent) : '';
  const optEls = el.querySelectorAll('.opt');
  const options = Array.from(optEls).map(o => stripTags(o.textContent));
  const pembEl = el.querySelector('.pembahasan');
  let steps = '', trik = '';
  if (pembEl) {
    const stepsEls = pembEl.querySelectorAll('.steps li');
    steps = Array.from(stepsEls).map(li => stripTags(li.textContent)).join(' ');
    const trikEl = pembEl.querySelector('.trik-box');
    if (trikEl) {
      const trikLis = trikEl.querySelectorAll('li');
      trik = Array.from(trikLis).map(li => stripTags(li.textContent)).join(' ');
    }
  }
  const ansMap = { A: 0, B: 1, C: 2, D: 3 };
  const ans = ansMap[correctAns] ?? 0;
  questions.push({ id: num, id_q: qText, en_q: qText, options, ans, id_exp: steps + (trik ? ' [TRIK: ' + trik + ']' : ''), en_exp: steps + (trik ? ' [TRIK: ' + trik + ']' : '') });
});

console.log(`Extracted ${questions.length} questions`);

// ── Create topic ───────────────────────────────────────────────────────────────
const classId = 'NuViRPPapR0xVUL0MZgx';
const topicId = await createTopic({ classId, title: 'OSNK 2025 SMP', color: '#DC2626', order: 99 });
console.log('Created topic:', topicId);

// ── Create quiz ───────────────────────────────────────────────────────────────
const quizId = await createQuiz({
  title: 'OSNK 2025 SMP — Pembahasan 25 Soal',
  subject: 'OSN GRADE 7, 8',
  grade: 'OSN',
  difficulty: 'Hard',
  duration: 3600,
  questions,
});
console.log('Created quiz:', quizId);

// ── Create subtopic ───────────────────────────────────────────────────────────
const subtopicId = await createSubtopic({
  classId,
  topicId,
  title: 'OSNK 2025 SMP — Pembahasan 25 Soal',
  quizId,
  order: 1,
  type: 'Quiz',
  status: 'Posted',
});
console.log('Created subtopic:', subtopicId);
console.log('DONE');
