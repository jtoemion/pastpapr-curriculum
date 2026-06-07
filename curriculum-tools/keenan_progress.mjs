import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const KEENAN = '29Y0jXiSFocI6itJLB6gFtdNVca2';

console.log('=== Full Keenan user doc ===\n');
const u = await db.collection('users').doc(KEENAN).get();
console.log(JSON.stringify(u.data(), null, 2));

console.log('\n=== quiz_attempts ===');
const qa = await db.collection('quiz_attempts').where('userId', '==', KEENAN).limit(50).get();
console.log(`Total: ${qa.size}`);
qa.forEach(d => console.log(`  ${JSON.stringify(d.data()).slice(0, 200)}`));

console.log('\n=== student_activities ===');
const sa = await db.collection('student_activities').where('studentId', '==', KEENAN).limit(50).get();
console.log(`Total: ${sa.size}`);
sa.forEach(d => console.log(`  ${JSON.stringify(d.data()).slice(0, 200)}`));
