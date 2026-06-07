import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const KEENAN_AUTH = '29Y0jXiSFocI6itJLB6gFtdNVca2';
const MARCELO = 'rIonhb0aqNclnbSeeNRU';

console.log('=== Marcelo Keenan full doc ===\n');
const m = await db.collection('users').doc(MARCELO).get();
console.log(JSON.stringify(m.data(), null, 2));

console.log('\n\n=== Marcelo classes ===');
const classIds = m.data().studentDetails?.classIds || [];
for (const cid of classIds) {
  const c = await db.collection('classes').doc(cid).get();
  if (c.exists) console.log(`  ${cid} :: ${c.data().name} (subject: ${c.data().subject}, grade: ${c.data().grade})`);
}

console.log('\n\n=== Marcelo quiz_attempts ===');
const qa = await db.collection('quiz_attempts').where('userId', '==', MARCELO).get();
console.log(`Total: ${qa.size}`);
qa.forEach(d => {
  const a = d.data();
  console.log(`  ${new Date(a.completedAt?._seconds * 1000).toISOString().slice(0, 10)}  ${a.score}/${a.maxScore}  "${a.quizTitle}"`);
});

console.log('\n=== Marcelo student_activities (recent 20) ===');
const sa = await db.collection('student_activities').where('studentId', '==', MARCELO).limit(20).get();
console.log(`Total: ${sa.size}`);
sa.docs.slice(0, 20).forEach(d => {
  const a = d.data();
  console.log(`  ${a.type}  "${a.referenceTitle}"  class=${a.classId || '-'}`);
});
