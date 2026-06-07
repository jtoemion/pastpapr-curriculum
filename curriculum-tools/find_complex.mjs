import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

console.log('=== All Algebra quizzes ===\n');
const all = await db.collection('quizzes').get();
const algos = all.docs.filter(d => {
  const t = (d.data().title || '').toLowerCase();
  return t.includes('algebra') || t.includes('aljabar') || t.includes('progression');
});
algos.forEach(d => {
  const data = d.data();
  console.log(`  ${d.id} :: ${data.title} (grade=${data.grade}, n=${data.questionCount})`);
});

console.log('\n=== All Venn quizzes ===\n');
const venns = all.docs.filter(d => (d.data().title || '').toLowerCase().includes('venn'));
venns.forEach(d => {
  const data = d.data();
  console.log(`  ${d.id} :: ${data.title} (grade=${data.grade}, n=${data.questionCount})`);
});
