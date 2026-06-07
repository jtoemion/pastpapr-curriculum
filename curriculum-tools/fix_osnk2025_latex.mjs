import { readFileSync } from 'fs';
import { JSDOM } from 'jsdom';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: cert('/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json') });
const db = getFirestore();

const html = readFileSync('/home/ubuntu/OSNK-Matematika-SMP-2025.html', 'utf8');
const dom = new JSDOM(html);
const document = dom.window.document;

// Convert innerHTML to LMS-safe format: keep $$...$$ and $...$ as-is,
// replace <br> with \n, strip other HTML tags
function innerToLatex(htmlStr) {
  if (!htmlStr) return '';
  return htmlStr
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')   // strip remaining HTML tags
    .replace(/\n+/g, ' ')
    .replace(/\$\s+/g, '$')    // fix "$\n ... $" → "$. ..$"
    .replace(/\s+\$/g, '$')
    .replace(/\s+/g, ' ')
    .trim();
}

function nodeToLatex(node, depth = 0) {
  if (depth > 20) return '';
  if (node.nodeType === 3) return node.textContent;
  if (node.nodeType === 1) {
    const tag = node.tagName.toLowerCase();
    if (tag === 'br') return '\n';
    if (tag === 'p') {
      if (node.hasAttribute('style') && node.getAttribute('style').includes('text-align:center')) {
        const inner = Array.from(node.childNodes).map(c => nodeToLatex(c, depth+1)).join('');
        // strip any existing $$ wrapping then re-add
        return '$$' + inner.replace(/^\$\$|\$\$$/g, '').trim() + '$$';
      }
      return Array.from(node.childNodes).map(c => nodeToLatex(c, depth+1)).join('');
    }
    return Array.from(node.childNodes).map(c => nodeToLatex(c, depth+1)).join('');
  }
  return '';
}

function extractQText(el) {
  if (!el) return '';
  const parts = [];
  Array.from(el.childNodes).forEach(child => parts.push(nodeToLatex(child)));
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

function extractOptContent(el) {
  let parts = [];
  Array.from(el.childNodes).forEach(child => {
    if (child.nodeType === 1 && child.tagName.toLowerCase() === 'span' && child.classList.contains('ol')) return;
    parts.push(child.nodeType === 3 ? child.textContent : child.textContent);
  });
  return parts.join('').replace(/\s+/g, ' ').trim();
}

function wrapLatex(str) {
  if (!str || str.trim() === '') return str;
  str = str.trim();
  if ((str.startsWith('$') && str.endsWith('$')) ||
      (str.startsWith('$$') && str.endsWith('$$'))) return str;
  return '$' + str + '$';
}

const questions = [];
const questionEls = document.querySelectorAll('.question');

questionEls.forEach((el) => {
  const num = parseInt(el.id.replace('soal', ''));
  const correctAns = el.dataset.ans;

  // Question text
  const qTextEl = el.querySelector('.q-text');
  const qText = extractQText(qTextEl);

  // Options
  const optEls = el.querySelectorAll('.opt');
  const options = Array.from(optEls).map(o => {
    const raw = extractOptContent(o);
    return wrapLatex(raw);
  });

  // Pembahasan — use innerHTML to preserve $$ delimiters
  const pembEl = el.querySelector('.pembahasan');
  let steps = '', trik = '';
  if (pembEl) {
    const stepsEls = pembEl.querySelectorAll('.steps li');
    steps = Array.from(stepsEls).map(li => {
      return innerToLatex(li.innerHTML);
    }).join(' ');
    const trikEl = pembEl.querySelector('.trik-box');
    if (trikEl) {
      const trikLis = trikEl.querySelectorAll('li');
      trik = Array.from(trikLis).map(li => innerToLatex(li.innerHTML)).join(' ');
    }
  }

  const ansMap = { A: 0, B: 1, C: 2, D: 3 };
  const ans = ansMap[correctAns] ?? 0;

  questions.push({
    id: num,
    id_q: qText,
    en_q: qText,
    options,
    ans,
    id_exp: steps + (trik ? ' [TRIK: ' + trik + ']' : ''),
    en_exp: steps + (trik ? ' [TRIK: ' + trik + ']' : ''),
  });
});

// Verify samples
console.log('Q1 id_q:', questions[0].id_q);
console.log('Q1 opts:', JSON.stringify(questions[0].options));
console.log('Q1 exp:', questions[0].id_exp.slice(0, 300));
console.log('Q5 id_q:', questions[4].id_q);
console.log('Q25 opts:', JSON.stringify(questions[24].options));
console.log('Total:', questions.length);

// Upload
const quizId = 'AnnwBVox5spHdKRr3opz';
await db.collection('quizzes').doc(quizId).update({
  questions,
  updatedAt: new Date(),
});
console.log('Updated Firestore');
