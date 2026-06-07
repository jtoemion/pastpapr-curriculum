import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const all = await db.collection('quizzes').get();

// Search by keyword per topic
const keywords = [
  ['G7-01.2 Multiples, factors, and primes', ['multiple', 'factor', 'prime', 'fpcm', 'fpb', 'multiples', 'primes', 'faktor', 'kelipatan']],
  ['G7-01.4 Rules of divisibility', ['divisibility', 'divisible', 'habis dibagi', 'pembagian', 'rules of division']],
  ['G7-02.5 Calculating percentages of amounts', ['percent', 'percentage', 'persen', 'persentase', 'amounts', 'menghitung persen']],
  ['G7-02.4 Fractions, decimals, and percentages (FDP) conversion', ['fdp', 'fraction decimal percent', 'konversi', 'conversion']],
  ['G7-01.3 Square numbers and square roots', ['square', 'root', 'kuadrat', 'akar', 'pangkat']],
  ['G7-03 Ratio and Proportion', ['ratio', 'proportion', 'perbandingan', 'rasio']],
  ['G7-02 Fractions, Decimals, and Percentages', ['fdp', 'fraction decimal', 'pecahan desimal persen', 'fractions decimals percentages']],
  ['G7-02.1 Equivalent fractions and simplification', ['equivalent', 'simplification', 'pecahan senilai', 'sederhana']],
  ['G7-02.3 Adding and subtracting fractions', ['add', 'subtract', 'fraction', 'tambah kurang pecahan', 'penjumlahan pecahan']],
  ['G7-01 Integers, Powers, and Roots', ['integer', 'power', 'root', 'bilangan bulat', 'pangkat', 'akar']],
  ['G7-01.1 Negative numbers in context', ['negative', 'negatif', 'minus', 'bilangan negatif']],
  ['G7-03.1 Simplifying and comparing ratios', ['ratio', 'simplify', 'compare', 'sederhanakan rasio', 'perbandingan senilai']],
  ['G7-02.2 Proper, improper fractions, and mixed numbers', ['proper', 'improper', 'mixed', 'pecahan biasa', 'campuran', 'pecahan tidak biasa']],
  ['G7-03.2 Dividing an amount into a ratio', ['divide', 'amount', 'ratio', 'membagi', 'perbandingan']],
];

for (const [topic, kws] of keywords) {
  console.log(`\n=== ${topic} ===`);
  const matches = all.docs.filter(d => {
    const t = (d.data().title || '').toLowerCase();
    return kws.some(kw => t.includes(kw.toLowerCase())) && d.data().questionCount > 0;
  });
  if (matches.length === 0) {
    console.log('  (no match)');
    continue;
  }
  matches.slice(0, 8).forEach(d => {
    const x = d.data();
    console.log(`  ${d.id} :: ${x.title} (grade=${x.grade}, n=${x.questionCount})`);
  });
}
