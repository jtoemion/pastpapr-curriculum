import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const d = await db.collection('quizzes').doc('kZUWokIukIKHe6vdD5CG').get();
const all = d.data().questions || [];
console.log(`A-03 has ${all.length} questions. Range: id ${all[0].id} .. ${all[all.length-1].id}`);
all.forEach(q => {
  console.log(`Q${q.id}. ${q.id_q.slice(0, 80)}  → ${'ABCD'[q.ans]}. ${q.options?.[q.ans]}`);
});
