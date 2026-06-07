import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const targets = [
  'A-001 ALGEBRA',  '0YzzsB1Gpmq6B3g7nByB',
  'A- 01 ALGEBRA', '96JAVOs1UO5sKSxgx6wr',
  'A-011 ALGEBRA', 'PVA6WFZ3RyXZbGb0bhWP',
  'A-00 ALGEBRA',  'U678AAqLYFx6v9pgSdeX',
  'A PROGRESSION 01', 'rPyxbiSIPxLtydlcafJD',
  'A-02 PROGRESSION', 'mOYs5bVJhUCGmQ34sDmL',
  'A-03 PROGRESSION', 'kZUWokIukIKHe6vdD5CG',
  'ALGEBRA 102', 'ZVjcTdXIVuCPHQgrE1ZU',
  'G3 ALGEBRA 02', 'jP5VvSsn2cs29itzu5s4',
  'G2-03 VENN', 't736Q3Sse14rkv3yHtj4',
  'G2-02 VENN', 'hRW9AQhEuapPLJ8QdeaL',
];

for (let i = 0; i < targets.length; i += 2) {
  const title = targets[i];
  const qid = targets[i + 1];
  const d = await db.collection('quizzes').doc(qid).get();
  if (!d.exists) { console.log(`MISSING: ${qid}`); continue; }
  const data = d.data();
  console.log(`\n=== ${title} (${qid}) — grade=${data.grade}, n=${data.questionCount} ===`);
  (data.questions || []).forEach((q, i) => {
    const correct = q.options?.[q.ans];
    console.log(`Q${q.id}. ${q.id_q}`);
    (q.options || []).forEach((o, j) => console.log(`   ${'ABCD'[j]}. ${o}`));
    console.log(`   → ${'ABCD'[q.ans]}. ${correct}`);
  });
}
