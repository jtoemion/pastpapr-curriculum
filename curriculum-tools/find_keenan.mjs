import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

console.log('=== Find Keenan ===\n');
const all = await db.collection('users').limit(300).get();
const matches = [];
all.forEach(d => {
  const data = d.data();
  const haystack = JSON.stringify(data).toLowerCase();
  if (haystack.includes('keenan')) {
    matches.push({ id: d.id, ...data });
  }
});

if (matches.length === 0) {
  console.log('No user matching "keenan". Sample displayNames:');
  const names = new Set();
  all.forEach(d => {
    const dn = d.data().profile?.displayName || d.data().displayName || d.data().name;
    if (dn) names.add(dn);
  });
  [...names].sort().slice(0, 50).forEach(n => console.log('  -', n));
  process.exit(0);
}

console.log(`Found ${matches.length} candidate(s):\n`);
matches.forEach(u => {
  const dn = u.profile?.displayName || u.displayName || u.name || '-';
  console.log(`uid: ${u.id}`);
  console.log(`  name: ${dn}`);
  console.log(`  email: ${u.email || '-'}`);
  console.log(`  role: ${u.role || '-'}`);
  console.log(`  classIds: ${JSON.stringify(u.studentDetails?.classIds || [])}`);
  console.log(`  grade: ${u.studentDetails?.grade || '-'}, school: ${u.studentDetails?.school || '-'}`);
  console.log('');
});
