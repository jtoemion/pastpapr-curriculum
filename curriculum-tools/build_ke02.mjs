import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID    = '6zYs9gwvPUUpIWJZAXMW';  // Keenan-Curriculum
const TOPIC_ID    = 'KSBlYwk5wXDQr3X3A9fJ';  // IOB
const SUBTOPIC_ID = 'tNLjpUh2RPnQDlUJnFHq';  // Ke01-IOB
const QUIZ_ID     = 's8d2jz5TzBn2IFy88o06';  // existing Ke01-IOB (we'll deactivate)

const now = FieldValue.serverTimestamp();

// Fetch 5 algebra + 3 venn questions from existing quizzes
async function getQuestions(quizId, indexes) {
  const d = await db.collection('quizzes').doc(quizId).get();
  if (!d.exists) return [];
  const all = d.data().questions || [];
  return indexes.map(i => all.find(q => q.id === i)).filter(Boolean);
}

const algQs = await getQuestions('96JAVOs1UO5sKSxgx6wr', [33, 35, 38, 40, 45]);
const vennQs = await getQuestions('t736Q3Sse14rkv3yHtj4', [4, 8, 13]);

// 2 hand-crafted hybrid questions (math verified)
const hybrid = [
  {
    id: 9,
    id_q: 'Dalam sebuah kelas, 4 kali jumlah siswa yang hanya suka Matematika ($M$) ditambah jumlah siswa yang hanya suka IPA ($P$) hasilnya 60. Jika $M - P = 5$, berapakah $M$?',
    en_q: 'In a class, 4 times the number of students who like only Math ($M$) plus the number who like only Science ($P$) equals 60. If $M - P = 5$, find $M$.',
    options: ['8', '10', '13', '15'],
    ans: 2,
    id_exp: 'SPLDV: $4M + P = 60$ dan $M - P = 5$. Substitusi $P = M - 5$: $4M + (M-5) = 60 \\Rightarrow 5M = 65 \\Rightarrow M = 13$. Cek: $4(13) + 8 = 60$ ✓ dan $13 - 8 = 5$ ✓.',
    en_exp: 'SPLDV: $4M + P = 60$ and $M - P = 5$. Substitute $P = M - 5$: $4M + (M-5) = 60 \\Rightarrow 5M = 65 \\Rightarrow M = 13$.',
  },
  {
    id: 10,
    id_q: 'Diketahui $n(A) = x + 10$, $n(B) = 2x + 5$, $n(A \\cap B) = x - 5$, dan $n(A \\cup B) = 40$. Berapakah nilai $x$?',
    en_q: 'Given $n(A) = x + 10$, $n(B) = 2x + 5$, $n(A \\cap B) = x - 5$, and $n(A \\cup B) = 40$, find $x$.',
    options: ['5', '8', '10', '12'],
    ans: 2,
    id_exp: 'Rumus: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. Substitusi: $(x+10) + (2x+5) - (x-5) = 40 \\Rightarrow 2x + 20 = 40 \\Rightarrow x = 10$. Cek: $n(A)=20$, $n(B)=25$, $n(A\\cap B)=5$, $n(A\\cup B) = 20+25-5 = 40$ ✓.',
    en_exp: 'Formula: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. Substitute: $(x+10) + (2x+5) - (x-5) = 40 \\Rightarrow 2x + 20 = 40 \\Rightarrow x = 10$.',
  },
];

// Combine & renumber
const all = [
  ...algQs.map(q => ({
    id: q.id, id_q: q.id_q, en_q: q.en_q ?? null,
    options: q.options, ans: q.ans, id_exp: q.id_exp, en_exp: q.en_exp ?? null,
    _src: `A- 01 ALGEBRA Q${q.id}`,
  })),
  ...vennQs.map(q => ({
    id: q.id + 100, id_q: q.id_q, en_q: q.en_q ?? null,
    options: q.options, ans: q.ans, id_exp: q.id_exp, en_exp: q.en_exp ?? null,
    _src: `G2-03 VENN Q${q.id}`,
  })),
  ...hybrid,
];

// Renumber 1..10
all.forEach((q, i) => { q.id = i + 1; delete q._src; });

console.log('=== Final 10 questions ===\n');
all.forEach(q => {
  console.log(`Q${q.id}. ${q.id_q}`);
  q.options.forEach((o, j) => console.log(`   ${'ABCD'[j]}. ${o}`));
  console.log(`   → ${'ABCD'[q.ans]}. ${q.options[q.ans]}`);
});

// === Deactivate Ke01-IOB ===
console.log('\n=== Deactivating Ke01-IOB ===');
await db.collection('quizzes').doc(QUIZ_ID).update({
  deactivatedAt: now,
  deactivatedReason: 'Replaced by Ke02-ALG-VENN (deeper drill).',
  isActive: false,
});

// === Create new topic Algebra+Venn under same class ===
const newTopicRef = db.collection('classworkTopics').doc();
const newTopicId = newTopicRef.id;
await newTopicRef.set({
  classId: CLASS_ID,
  title: 'Algebra & Venn',
  color: '#7C3AED',
  order: 2,
  createdAt: now,
});
console.log(`\n=== New topic: ${newTopicId} (Algebra & Venn) ===`);

// === Create new quiz ===
const newQuizRef = db.collection('quizzes').doc();
const newQuizId = newQuizRef.id;
await newQuizRef.set({
  type: 'practice',
  title: 'Ke02-Algebra-Venn',
  subject: 'Math',
  grade: '2',
  difficulty: 'Hard',
  duration: 1800,  // 30 min (longer for word problems)
  questionCount: 10,
  questions: all,
  createdAt: now,
  updatedAt: now,
});
console.log(`=== New quiz: ${newQuizId} (Ke02-Algebra-Venn) ===`);

// === Create new subtopic ===
const newSubRef = db.collection('classworkSubtopics').doc();
const newSubId = newSubRef.id;
await newSubRef.set({
  classId: CLASS_ID,
  topicId: newTopicId,
  title: 'Ke02-Algebra-Venn',
  order: 1,
  type: 'Quiz',
  status: 'Posted',
  quizRef: newQuizId,
  createdAt: now,
  updatedAt: now,
});
console.log(`=== New subtopic: ${newSubId} (Ke02-Algebra-Venn) ===`);

// === Log assignment ===
await db.collection('student_activities').add({
  studentId: 'rIonhb0aqNclnbSeeNRU',
  classId: CLASS_ID,
  type: 'quiz_assigned',
  referenceId: newQuizId,
  referenceTitle: 'Ke02-Algebra-Venn',
  topicId: newTopicId,
  timestamp: now,
  note: 'Soal cerita kompleks: 5 aljabar (A- 01) + 3 venn (G2-03) + 2 hibrida (SPLDV + rumus himpunan). Drill area lemah.',
});

console.log('\n=== FINAL ===');
console.log('New topic     :', newTopicId, ' (Algebra & Venn)');
console.log('New subtopic  :', newSubId, ' (Ke02-Algebra-Venn)');
console.log('New quiz      :', newQuizId, ' (Ke02-Algebra-Venn, 10 soal, 30 min, Hard)');
console.log('Deactivated   :', QUIZ_ID, ' (Ke01-IOB)');
console.log('Student       : rIonhb0aqNclnbSeeNRU (Marcelo Keenan)');
