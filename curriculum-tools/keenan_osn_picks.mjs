import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const sources = [
  ['D5wJ7sPLl8VqjY18tppp', 'Lat OSN 1', [1, 2, 4]],
  ['DrFOMEZjnWrFbzBfNiB5', 'OSN B - 01 PROGRESSION', [21, 22, 23, 24]],
  ['kZUWokIukIKHe6vdD5CG', 'A-03 PROGRESSION', [21, 22]],
  ['pcxbp0gNLohXiLaPj9de', 'G2-01-OSN', [2]],
];

for (const [qid, label, idxs] of sources) {
  const d = await db.collection('quizzes').doc(qid).get();
  if (!d.exists) continue;
  const all = d.data().questions || [];
  const picks = idxs.map(i => all.find(q => q.id === i)).filter(Boolean);
  console.log(`\n=== ${label} (${qid}) ===`);
  picks.forEach(q => {
    console.log(`Q${q.id}. ${q.id_q}`);
    (q.options || []).forEach((o, j) => console.log(`   ${'ABCD'[j]}. ${o}`));
    console.log(`   → ${'ABCD'[q.ans]}. ${q.options?.[q.ans]}`);
  });
}
