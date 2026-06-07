// build_g11_ipa_math.mjs
// Creates G11 IPA Math class with Math topics (same as 11 IPA NASIONAL).
// Run: node build_g11_ipa_math.mjs

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

// Class params
const TUTOR_ID = '0SxbnxSeyK9GAylozUe7'; // Ms Ewink Susanti
const STUDENT_ID = '3OWP2dMfZP44Tyz2tuoZ'; // same student as 11 IPA NASIONAL

const now = FieldValue.serverTimestamp();

// Copy Math topics from 11 IPA NASIONAL (WHKRrz84eZoyo4jSZrDu)
const MATH_TOPICS = [
  'G11I-01 Relasi dan Fungsi',
  'G11I-01.1 Konsep Domain, Kodomain, dan Range',
  'G11I-02 Operasi Fungsi dan Komposisi',
  'G11I-03 Fungsi Invers',
  'G11I-04 Persamaan Trigonometri',
  'G11I-05 Rumus Jumlah dan Selisih Sudut',
  'G11I-06 Rumus Sudut Ganda dan Setengah Sudut',
  'G11I-07 Persamaan Lingkaran',
  'G11I-08 Garis Singgung Lingkaran',
  'G11I-09 Operasi Polinomial',
  'G11I-10 Teorema Sisa dan Teorema Faktor',
  'G11I-11 Operasi dan Sifat Matriks',
  'G11I-12 Determinan dan Invers Matriks',
  'G11I-13 Barisan dan Deret Aritmetika',
  'G11I-14 Barisan dan Deret Geometri',
  'G11I-15 Aplikasi Barisan dan Deret',
  'G11I-16 Limit Fungsi Aljabar',
  'G11I-17 Turunan Fungsi Aljabar',
  'G11I-18 Integral Tak Tentu',
  'G11I-18.1 Konsep Dasar dan Sifat Integral Tak Tentu',
  'G11I-18.2 Integral Fungsi Aljabar',
];

async function createClass() {
  const ref = db.collection('classes').doc();
  await ref.set({
    name: 'G11 IPA Math',
    subject: 'Math',
    grade: 'Grade 11',
    section: 'IPA',
    order: 30,
    studentIds: [STUDENT_ID],
    tutorId: TUTOR_ID,
    createdAt: now,
    updatedAt: now,
  });
  console.log(`Created class: ${ref.id} — G11 IPA Math`);
  return ref.id;
}

async function copyTopics(classId) {
  const srcClassId = 'WHKRrz84eZoyo4jSZrDu';
  const srcTopics = await db.collection('classworkTopics')
    .where('classId', '==', srcClassId)
    .get();

  console.log(`Copying ${srcTopics.size} topics...`);

  const topicMap = {}; // old topicId → new topicId

  for (const doc of srcTopics.docs) {
    const t = doc.data();
    const newRef = db.collection('classworkTopics').doc();
    await newRef.set({
      classId,
      title: t.title,
      order: t.order,
      color: t.color || null,
      createdAt: now,
      updatedAt: now,
    });
    topicMap[doc.id] = newRef.id;
    console.log(`  Topic: ${t.title} → ${newRef.id}`);
  }

  // Copy subtopics (only ones with quizRef)
  const srcSubs = await db.collection('classworkSubtopics')
    .where('classId', '==', srcClassId)
    .get();

  let copied = 0, skipped = 0;
  for (const doc of srcSubs.docs) {
    const s = doc.data();
    const newTopicId = topicMap[s.topicId];
    if (!newTopicId) { skipped++; continue; }

    const newRef = db.collection('classworkSubtopics').doc();
    await newRef.set({
      classId,
      topicId: newTopicId,
      title: s.title,
      order: s.order,
      type: s.type || 'Quiz',
      status: s.status || 'Edited',
      quizRef: s.quizRef || null,
      createdAt: now,
      updatedAt: now,
    });
    copied++;
  }

  console.log(`Copied ${copied} subtopics (${skipped} skipped — no matching topic).`);
}

async function main() {
  const classId = await createClass();
  await copyTopics(classId);
  console.log(`\n✅ G11 IPA Math created with ID: ${classId}`);
  console.log('   Topics are copies from 11 IPA NASIONAL. quizRef still null — wire quizzes later.');
}

main().catch(console.error);