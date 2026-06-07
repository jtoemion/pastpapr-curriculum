import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'Paou5x2HmTDpJCdN2i4q';

console.log('=== Class ===\n');
const c = await db.collection('classes').doc(CLASS_ID).get();
console.log(JSON.stringify(c.data(), null, 2));

console.log('\n\n=== Topics in this class ===\n');
const topics = await db.collection('classworkTopics').where('classId', '==', CLASS_ID).get();
console.log(`Total: ${topics.size}`);
topics.docs.forEach(d => {
  const data = d.data();
  console.log(`  ${d.id} :: ${data.title} (order=${data.order})`);
});

console.log('\n=== Subtopics in this class ===\n');
const subs = await db.collection('classworkSubtopics').where('classId', '==', CLASS_ID).get();
console.log(`Total: ${subs.size}`);
subs.docs.slice(0, 30).forEach(d => {
  const data = d.data();
  console.log(`  ${d.id} :: ${data.title}  [topic=${data.topicId}, type=${data.type}, status=${data.status}, quizRef=${data.quizRef || '-'}]`);
});

console.log('\n=== Quizzes with classId ===');
const qs = await db.collection('quizzes').where('classId', '==', CLASS_ID).get();
console.log(`Total: ${qs.size}`);
qs.docs.forEach(d => {
  const data = d.data();
  console.log(`  ${d.id} :: ${data.title} (n=${data.questionCount}, grade=${data.grade})`);
});

console.log('\n=== Quizzes referenced by subtopics in this class ===\n');
const quizIds = subs.docs.map(d => d.data().quizRef).filter(Boolean);
console.log(`Unique quizRefs: ${[...new Set(quizIds)].length}`);
const uniqueQuizIds = [...new Set(quizIds)];
for (const qid of uniqueQuizIds.slice(0, 20)) {
  const q = await db.collection('quizzes').doc(qid).get();
  if (q.exists) {
    const d = q.data();
    console.log(`  ${qid} :: ${d.title} (n=${d.questionCount}, grade=${d.grade})`);
  } else {
    console.log(`  ${qid} :: (NOT FOUND)`);
  }
}
