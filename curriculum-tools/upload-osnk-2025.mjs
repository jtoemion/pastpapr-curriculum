// upload-osnk-2025.mjs
// Upload corrected OSNK 2025 SMP questions to existing quiz in Firestore
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
const cred = JSON.parse(readFileSync(SA));
initializeApp({ credential: cert(cred), projectId: 'threebody-933be' });
const db = getFirestore();

const quizId = 'AnnwBVox5spHdKRr3opz';
const questions = JSON.parse(readFileSync('/home/ubuntu/osnk-questions.json'));

console.log(`Uploading ${questions.length} questions to quiz ${quizId}`);

// Normalize each question to pastpapr schema
const normalized = questions.map((q, i) => {
  // Find answer index (0-based)
  const ansIndex = ['A','B','C','D'].indexOf(q.answer);
  return {
    id_q: q.id_q,
    en_q: q.id_q, // same content
    options: q.options.map(o => o.text), // array of strings
    ans: ansIndex,
    id_exp: q.id_exp,
    en_exp: q.id_exp,
  };
});

db.collection('quizzes').doc(quizId).update({
  questions: normalized,
  questionCount: normalized.length,
  updatedAt: FieldValue.serverTimestamp(),
}).then(() => {
  console.log('DONE — quiz updated');
}).catch(e => console.error('ERROR:', e.message));
