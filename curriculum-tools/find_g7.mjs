import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

// Find G7 NATIONAL PLUS class
console.log('=== Find G7 NATIONAL PLUS class ===\n');
const classes = await db.collection('classes').get();
const matches = [];
classes.docs.forEach(d => {
  const n = (d.data().name || '').toLowerCase();
  if (n.includes('g7') && (n.includes('national') || n.includes('plus'))) {
    matches.push({ id: d.id, ...d.data() });
  }
});

console.log(`Found ${matches.length} candidates:`);
matches.forEach(m => console.log(`  ${m.id} :: ${m.name} (grade=${m.grade}, subject=${m.subject}, students=${m.studentIds?.length || 0})`));

// Also check by section/grade=G7
const allG7 = classes.docs.filter(d => (d.data().grade || '').toLowerCase().includes('7'));
console.log(`\nAll grade 7 classes (${allG7.length}):`);
allG7.forEach(d => console.log(`  ${d.id} :: ${d.data().name} (${d.data().subject})`));
