import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID  = '6zYs9gwvPUUpIWJZAXMW';  // Keenan-Curriculum
const STUDENT   = 'rIonhb0aqNclnbSeeNRU';

const now = FieldValue.serverTimestamp();

async function getQuestions(quizId, indexes) {
  const d = await db.collection('quizzes').doc(quizId).get();
  if (!d.exists) return [];
  const all = d.data().questions || [];
  return indexes.map(i => all.find(q => q.id === i)).filter(Boolean);
}

const sources = [
  ['DrFOMEZjnWrFbzBfNiB5', 'OSN B - 01 PROGRESSION', [21, 22, 23, 24]],
  ['D5wJ7sPLl8VqjY18tppp', 'Lat OSN 1',              [1, 2, 4]],
  ['96JAVOs1UO5sKSxgx6wr', 'A- 01 ALGEBRA',          [45, 47, 48]],
];

const all = [];
for (const [qid, label, idxs] of sources) {
  const qs = await getQuestions(qid, idxs);
  qs.forEach((q, i) => all.push({
    id: 0,  // will renumber
    id_q: q.id_q,
    en_q: q.en_q ?? null,
    options: q.options,
    ans: q.ans,
    id_exp: q.id_exp,
    en_exp: q.en_exp ?? null,
    _src: `${label} Q${q.id}`,
  }));
}
all.forEach((q, i) => { q.id = i + 1; delete q._src; });

console.log('=== Final 10 OSN-level questions ===\n');
all.forEach(q => {
  console.log(`Q${q.id}. ${q.id_q.slice(0, 100)}`);
  q.options.forEach((o, j) => console.log(`   ${'ABCD'[j]}. ${o}`));
  console.log(`   → ${'ABCD'[q.ans]}. ${q.options[q.ans]}\n`);
});

// === Create new topic ===
const topicRef = db.collection('classworkTopics').doc();
const topicId = topicRef.id;
await topicRef.set({
  classId: CLASS_ID,
  title: 'OSN Algebra',
  color: '#B91C1C',
  order: 3,
  createdAt: now,
});
console.log(`\n=== New topic: ${topicId} (OSN Algebra) ===`);

// === Create new quiz ===
const quizRef = db.collection('quizzes').doc();
const quizId = quizRef.id;
await quizRef.set({
  type: 'practice',
  title: 'Ke03-OSN-Algebra',
  subject: 'Math',
  grade: '3',  // bumped up from grade 2
  difficulty: 'Hard',
  duration: 2400,  // 40 minutes (OSN-style, longer time per question)
  questionCount: 10,
  questions: all,
  createdAt: now,
  updatedAt: now,
});
console.log(`=== New quiz: ${quizId} (Ke03-OSN-Algebra) ===`);

// === Create new subtopic ===
const subRef = db.collection('classworkSubtopics').doc();
const subId = subRef.id;
await subRef.set({
  classId: CLASS_ID,
  topicId: topicId,
  title: 'Ke03-OSN-Algebra',
  order: 1,
  type: 'Quiz',
  status: 'Posted',
  quizRef: quizId,
  createdAt: now,
  updatedAt: now,
});
console.log(`=== New subtopic: ${subId} (Ke03-OSN-Algebra) ===`);

// === Log assignment ===
await db.collection('student_activities').add({
  studentId: STUDENT,
  classId: CLASS_ID,
  type: 'quiz_assigned',
  referenceId: quizId,
  referenceTitle: 'Ke03-OSN-Algebra',
  topicId: topicId,
  timestamp: now,
  note: 'Level OSN: 4 progression (aritmatika/geometri/deret tak hingga) + 3 aritmatika advanced + 3 soal cerita kompleks. 40 menit.',
});

console.log('\n=== FINAL ===');
console.log('Topic    :', topicId, ' (OSN Algebra)');
console.log('Subtopic :', subId, ' (Ke03-OSN-Algebra)');
console.log('Quiz     :', quizId, ' (Ke03-OSN-Algebra, 10 soal, 40 min, Hard)');
console.log('Student  :', STUDENT, ' (Marcelo Keenan)');
