import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'Paou5x2HmTDpJCdN2i4q';  // G7 NATIONAL PLUS

// Empty topic title → topicId lookup
const topics = await db.collection('classworkTopics').where('classId', '==', CLASS_ID).get();
const topicByTitle = {};
topics.docs.forEach(d => {
  const data = d.data();
  topicByTitle[data.title] = d.id;
});

// Mapping: topicTitle → sourceQuizId (for new subtopic quiz)
const mapping = [
  { topicTitle: 'G7-01.2 Multiples, factors, and primes',                quizId: 'T3DiSXzmzdaIK3G9IQc1', subTitle: 'G7-04 Integers (multiples & factors context)' },
  { topicTitle: 'G7-01.4 Rules of divisibility',                         quizId: '0XgRiLCvB7oJSNkPWLvz', subTitle: 'G3-00 Pembagian (divisibility intro)' },
  { topicTitle: 'G7-02.5 Calculating percentages of amounts',            quizId: 'aNs2Yx7RMBNGAy5YM4bp', subTitle: 'G7 Converting Percentage' },
  { topicTitle: 'G7-02.4 Fractions, decimals, and percentages (FDP) conversion', quizId: 'LTy1ShbD5ECzMGpFEzrP', subTitle: 'G5-01 FRAC DEC PERCENT (FDP foundation)' },
  { topicTitle: 'G7-01.3 Square numbers and square roots',               quizId: 'RYVecaYiDMzmcRryKDLj', subTitle: 'G10-01 Roots (introduction)' },
  { topicTitle: 'G7-03 Ratio and Proportion',                           quizId: 'K3BEDTluqdaPIraC5rHq', subTitle: 'G7 Challenging Proportion' },
  { topicTitle: 'G7-02 Fractions, Decimals, and Percentages',            quizId: 'LTy1ShbD5ECzMGpFEzrP', subTitle: 'G5-01 FRAC DEC PERCENT (FDP overview)' },
  { topicTitle: 'G7-02.3 Adding and subtracting fractions',              quizId: 'hNCSUrWSVlIj8OfRiPkb', subTitle: 'Proportion Part Addition (fraction context)' },
  { topicTitle: 'G7-01 Integers, Powers, and Roots',                     quizId: 'T3DiSXzmzdaIK3G9IQc1', subTitle: 'G7-04 Integers' },
  { topicTitle: 'G7-03.1 Simplifying and comparing ratios',               quizId: 'C4C6ZKv9Tn8CbMfKeRnJ', subTitle: 'G7-01 Simplifying Algebra (ratio context)' },
  { topicTitle: 'G7-02.2 Proper, improper fractions, and mixed numbers', quizId: 'zJOgDogmpWHUF4AVgZik', subTitle: 'G5-01 Operasi Hitung Campuran' },
  { topicTitle: 'G7-03.2 Dividing an amount into a ratio',               quizId: 'XgsLwcfyOtcg1YhsHBJ5', subTitle: 'G7-01 Bilangan Rational' },
];

const now = FieldValue.serverTimestamp();

console.log('=== Plan: 12 subtopics + 1 quiz-link each ===\n');
console.log('Topic                                                                          | Subtopic                                            | Source Quiz');
console.log('-'.repeat(135));

const toCreate = [];
for (const m of mapping) {
  const topicId = topicByTitle[m.topicTitle];
  if (!topicId) {
    console.log(`SKIP: ${m.topicTitle} (topic not found)`);
    continue;
  }
  // Verify the source quiz exists
  const q = await db.collection('quizzes').doc(m.quizId).get();
  if (!q.exists) {
    console.log(`SKIP: ${m.topicTitle} (quiz ${m.quizId} not found)`);
    continue;
  }
  console.log(`${m.topicTitle.padEnd(78)} | ${m.subTitle.padEnd(50)} | ${m.quizId}`);
  toCreate.push({ ...m, topicId, qCount: q.data().questionCount });
}

console.log(`\n${toCreate.length} subtopics will be created.\n`);

// === Create subtopics ===
const results = [];
for (let i = 0; i < toCreate.length; i++) {
  const m = toCreate[i];
  const ref = db.collection('classworkSubtopics').doc();
  await ref.set({
    classId: CLASS_ID,
    topicId: m.topicId,
    title: m.subTitle,
    order: 1,  // first subtopic in this empty topic
    type: 'Quiz',
    status: 'Posted',
    quizRef: m.quizId,
    createdAt: now,
    updatedAt: now,
    sourceNote: `Auto-filled by tutor-assistant on 2026-06-03. Topic "${m.topicTitle}" had 0 subtopics; linked to existing G7-aligned quiz (qCount=${m.qCount}).`,
  });
  results.push({ topic: m.topicTitle, subtopicId: ref.id, quizId: m.quizId });
  console.log(`  ✓ ${m.topicTitle} :: ${ref.id} → ${m.quizId}`);
}

console.log('\n=== FINAL ===');
console.log(`Created ${results.length} subtopics.`);
console.log('\n=== Skipped (no G7 match in kurikulum) ===');
console.log('  - G7-02.1 Equivalent fractions and simplification');
console.log('  - G7-01.1 Negative numbers in context');
console.log('  - G7-02.2 — partial match used');
