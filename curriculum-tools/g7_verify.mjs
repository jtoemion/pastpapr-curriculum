import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'Paou5x2HmTDpJCdN2i4q';

// Re-check coverage
const topics = await db.collection('classworkTopics').where('classId', '==', CLASS_ID).get();
const subs = await db.collection('classworkSubtopics').where('classId', '==', CLASS_ID).get();

const subsByTopic = {};
subs.docs.forEach(d => {
  const data = d.data();
  if (!subsByTopic[data.topicId]) subsByTopic[data.topicId] = [];
  subsByTopic[data.topicId].push({ id: d.id, ...data });
});

console.log('=== Coverage AFTER fill ===\n');
console.log('Topic                                                                | #Subs | #WithQuiz | #Without');
console.log('-'.repeat(95));
let stillEmpty = 0;
for (const topic of topics.docs) {
  const td = topic.data();
  const list = subsByTopic[topic.id] || [];
  const withQ = list.filter(s => s.quizRef).length;
  const noQ = list.filter(s => !s.quizRef).length;
  if (list.length === 0) stillEmpty++;
  console.log(`${td.title.padEnd(68)} | ${String(list.length).padStart(5)} | ${String(withQ).padStart(9)} | ${String(noQ).padStart(8)}`);
}
console.log(`\nTopics still empty: ${stillEmpty}`);

// Verify all new subtopics have valid quizRef
console.log('\n=== New subtopics + quizRef validity ===\n');
const newIds = [
  'cW3k0qeAmY5nI2IRI3i6', 'P4mAy8CmyxTJAP4rTKGb', 'BoYzx0vIZUNmMZcvmNXR',
  '3YMHjP75ObYlftxxbSjs', 'PqnrGnd19Cq0kwXb8AkX', '10d54Gog3bwkatixkh9t',
  'Y1O0t4L4AexpRAkymNHv', 'KrGEevGfz3yI389qkEd7', 'myIJTZ8ImIrJGAQilvbf',
  'eT1fa79rW0p0c34ANvm0', 'l58mJlIfUSrj5gC8IGeX', 'Qf37DUh4lNhN0tRQcolG',
];
for (const sid of newIds) {
  const s = await db.collection('classworkSubtopics').doc(sid).get();
  const sd = s.data();
  if (!sd.quizRef) {
    console.log(`  ✗ ${sid} :: NO quizRef`);
    continue;
  }
  const q = await db.collection('quizzes').doc(sd.quizRef).get();
  console.log(`  ${q.exists ? '✓' : '✗'} ${sid} :: ${sd.title} → ${sd.quizRef} ${q.exists ? `(${q.data().title}, n=${q.data().questionCount})` : '(BROKEN)'}`);
}
