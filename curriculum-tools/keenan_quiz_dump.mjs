import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const QUIZ_ID = 's8d2jz5TzBn2IFy88o06';
const d = await db.collection('quizzes').doc(QUIZ_ID).get();
console.log(JSON.stringify(d.data(), null, 2));
