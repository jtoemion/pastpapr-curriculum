import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'Paou5x2HmTDpJCdN2i4q';

// Check what topics don't have any quiz in their subtopics
const topics = await db.collection('classworkTopics').where('classId', '==', CLASS_ID).get();
const subs = await db.collection('classworkSubtopics').where('classId', '==', CLASS_ID).get();

// Group subs by topic
const subsByTopic = {};
subs.docs.forEach(d => {
  const data = d.data();
  if (!subsByTopic[data.topicId]) subsByTopic[data.topicId] = [];
  subsByTopic[data.topicId].push({ id: d.id, ...data });
});

console.log('=== Coverage: topics vs subtopics vs quizRefs ===\n');
console.log('Topic                                                                | #Subs | #WithQuizRef | #Without');
console.log('-'.repeat(95));

for (const topic of topics.docs) {
  const td = topic.data();
  const list = subsByTopic[topic.id] || [];
  const withQ = list.filter(s => s.quizRef).length;
  const noQ = list.filter(s => !s.quizRef).length;
  console.log(`${td.title.padEnd(68)} | ${String(list.length).padStart(5)} | ${String(withQ).padStart(12)} | ${String(noQ).padStart(8)}`);
}

// Subtopics without quizRef
console.log('\n\n=== Subtopics WITHOUT quizRef (gap) ===\n');
for (const topic of topics.docs) {
  const td = topic.data();
  const list = subsByTopic[topic.id] || [];
  const noQ = list.filter(s => !s.quizRef);
  if (noQ.length > 0) {
    console.log(`\n  ${td.title}:`);
    noQ.forEach(s => console.log(`    - ${s.id} :: ${s.title} (type=${s.type}, status=${s.status})`));
  }
}
