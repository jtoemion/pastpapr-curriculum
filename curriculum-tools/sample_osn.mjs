import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const sources = [
  ['673noUabJc15N5EcPD0W', 'G2 OSN 01'],
  ['D5wJ7sPLl8VqjY18tppp', 'Lat OSN 1'],
  ['enS8zuKqd4kx1QKZTTHk', 'G1 OSN 02'],
  ['kZUWokIukIKHe6vdD5CG', 'A-03 PROGRESSION'],
  ['DrFOMEZjnWrFbzBfNiB5', 'OSN B - 01 PROGRESSION'],
  ['pcxbp0gNLohXiLaPj9de', 'G2-01-OSN'],
];

for (const [qid, label] of sources) {
  const d = await db.collection('quizzes').doc(qid).get();
  if (!d.exists) continue;
  const data = d.data();
  console.log(`\n=== ${label} (${qid}) — grade=${data.grade}, n=${data.questionCount} ===`);
  (data.questions || []).slice(0, 4).forEach((q, i) => {
    console.log(`Q${q.id}. ${q.id_q}`);
    (q.options || []).forEach((o, j) => console.log(`   ${'ABCD'[j]}. ${o}`));
    console.log(`   → ${'ABCD'[q.ans]}. ${q.options?.[q.ans]}`);
  });
}
