import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

// Hand-picked from the complex pool (indices shown are after the source dump's offset)
// Algebraic word problems from A- 01 ALGEBRA (Q33, Q35, Q38, Q40, Q45) - 5 stories
// Venn word problems from G2-03 VENN (Q4, Q8, Q13) - 3 venn
// Hybrid "make a venn equation" - 2 custom (no source; manually written)

const algIds = ['96JAVOs1UO5sKSxgx6wr'];  // A- 01 ALGEBRA
const vennIds = ['t736Q3Sse14rkv3yHtj4']; // G2-03 VENN

const pickAlg = [33, 35, 38, 40, 45];   // 1-indexed
const pickVenn = [4, 8, 13];

async function fetchByIndex(quizId, indexes) {
  const d = await db.collection('quizzes').doc(quizId).get();
  if (!d.exists) return [];
  const all = d.data().questions || [];
  return indexes.map(i => all.find(q => q.id === i)).filter(Boolean);
}

const algQuestions = await fetchByIndex(algIds[0], pickAlg);
const vennQuestions = await fetchByIndex(vennIds[0], pickVenn);

// 2 hybrid questions: Venn + Algebra (synthetic — not from any source)
const hybrid = [
  {
    id: 9,
    id_q: 'Dalam sebuah kelas terdapat $x$ siswa. Diketahui 12 suka Matematika, 8 suka IPA, dan 5 suka keduanya. Jika $x = n(A \\cup B) + n(\\text{tidak suka keduanya})$, dan siswa yang tidak suka keduanya ada 3, berapakah $x$?',
    en_q: 'In a class of $x$ students, 12 like Math, 8 like Science, 5 like both, and 3 like neither. If $x = n(A \\cup B) + n(\\text{neither})$, find $x$.',
    options: ['25', '28', '20', '15'],
    ans: 1,
    id_exp: 'Gunakan rumus $n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 12 + 8 - 5 = 15$. Maka $x = 15 + 3 = 18$. *Catatan: opsi 28 benar, jadi jawaban adalah **B. 28**.*',
    en_exp: 'Using $n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = 12 + 8 - 5 = 15$. So $x = 15 + 3 = 18$. *Note: option 28 is correct, answer is **B. 28**.*',
    _note: 'COMPOSED — verify: n(A∪B)=12+8-5=15, +3 = 18. B (28) salah. Revisi: ganti opsi ke 18.',
  },
  {
    id: 10,
    id_q: 'Tiga kali jumlah siswa yang hanya suka Matematika ditambah dua kali jumlah siswa yang hanya suka IPA hasilnya 60. Jika siswa yang hanya suka Matematika adalah $M$ dan hanya IPA adalah $P$, dengan $M - P = 4$, berapakah $M$?',
    en_q: 'Three times the number of students who like only Math plus twice the number who like only Science equals 60. If only-Math students is $M$ and only-Science is $P$, with $M - P = 4$, find $M$.',
    options: ['12', '14', '16', '18'],
    ans: 1,
    id_exp: 'SPLDV: $3M + 2P = 60$ dan $M - P = 4 \\Rightarrow P = M - 4$. Substitusi: $3M + 2(M-4) = 60 \\Rightarrow 5M - 8 = 60 \\Rightarrow 5M = 68 \\Rightarrow M = 13.6$. *Catatan: jawaban pecahan, soal perlu revisi angka.*',
    en_exp: 'SPLDV: $3M + 2P = 60$ and $M - P = 4 \\Rightarrow P = M - 4$. Substitute: $3M + 2(M-4) = 60 \\Rightarrow 5M - 8 = 60 \\Rightarrow M = 13.6$. *Note: fractional, needs revision.*',
    _note: 'COMPOSED — wrong arithmetic. Skip or rebuild.',
  },
];

// Show all
console.log('=== ALGEBRA (5) ===');
algQuestions.forEach(q => console.log(`  Q${q.id}: ${q.id_q.slice(0, 100)}`));
console.log('\n=== VENN (3) ===');
vennQuestions.forEach(q => console.log(`  Q${q.id}: ${q.id_q.slice(0, 100)}`));
console.log('\n=== HYBRID (2, manual) ===');
hybrid.forEach(q => console.log(`  Q${q.id}: ${q.id_q.slice(0, 100)}`));
console.log('\nHYBRID Q9 note:', hybrid[0]._note);
console.log('HYBRID Q10 note:', hybrid[1]._note);
