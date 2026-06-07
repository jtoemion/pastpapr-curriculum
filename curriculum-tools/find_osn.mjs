import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

// Search OSN-style algebra quizzes
const all = await db.collection('quizzes').get();
const targets = all.docs.filter(d => {
  const t = (d.data().title || '').toLowerCase();
  return t.includes('osn') || t.includes('progression') || (t.includes('algebra') && d.data().questionCount > 0);
});

console.log(`Found ${targets.length} algebra/progression/OSN quizzes:\n`);
targets.forEach(d => {
  const x = d.data();
  console.log(`  ${d.id} :: ${x.title} (grade=${x.grade}, n=${x.questionCount})`);
});
