import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

console.log('=== Search all IOB quizzes ===\n');
const all = await db.collection('quizzes').get();
const iob = [];
all.forEach(d => {
  const data = d.data();
  const t = (data.title || '').toLowerCase();
  if (t.includes('iob')) iob.push({ id: d.id, title: data.title, qCount: data.questionCount, grade: data.grade });
});
console.log(`Found ${iob.length} IOB quizzes:`);
iob.forEach(q => console.log(`  ${q.id} :: ${q.title} (grade=${q.grade}, n=${q.qCount})`));

console.log('\n=== Search VENN/INTERVAL/JISMO/OSN too (broader) ===\n');
['venn', 'interval', 'jismo', 'osn', 'algebra', 'progression', 'arithmetic'].forEach(kw => {
  const m = all.docs.filter(d => (d.data().title || '').toLowerCase().includes(kw));
  console.log(`  ${kw}: ${m.length} matches`);
});
