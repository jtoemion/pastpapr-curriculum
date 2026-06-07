import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'Paou5x2HmTDpJCdN2i4q';  // G7 NATIONAL PLUS

// Find topic G7-01.3 Square numbers and square roots
const topicTitle = 'G7-01.3 Square numbers and square roots';
const topicTitleVariant = 'G7-01.3 Square number and square roots';
const allTopics = await db.collection('classworkTopics').where('classId', '==', CLASS_ID).get();
const targetTopic = allTopics.docs.find(d => {
  const t = (d.data().title || '').toLowerCase();
  return t.includes('square') && t.includes('root') && t.includes('g7-01.3');
});
if (!targetTopic) {
  console.error('Topic not found. Available topics:');
  allTopics.docs.forEach(d => console.log('  -', d.data().title));
  process.exit(1);
}
const TOPIC_ID = targetTopic.id;
console.log(`Found topic: ${TOPIC_ID} :: ${targetTopic.data().title}`);

// === Build 20 questions ===
// Tipe 1: Soal pagar (konteks asli Mr Ezra) — 5 questions
// Tipe 2: Hitung sisi dari luas — 5
// Tipe 3: Hitung luas/keliling dari sisi — 5
// Tipe 4: Aplikasi keliling + tiang berjarak — 5
const questions = [
  // ===== TIPE 1: Soal pagar (konteks Mr Ezra) =====
  {
    id: 1,
    id_q: 'Sebuah lahan persegi memiliki luas $2025 \\text{ m}^2$. Lahan tersebut akan dipasang pagar dengan tiang-tiang yang berjarak $3$ m satu sama lain. Berapa banyak tiang yang diperlukan?',
    en_q: 'A square plot of land has an area of $2025 \\text{ m}^2$. The plot will be fenced with posts placed $3$ m apart. How many posts are needed?',
    options: ['120', '90', '60', '30'],
    ans: 2,
    id_exp: 'Sisi lahan: $\\sqrt{2025} = 45$ m. Keliling: $4 \\times 45 = 180$ m. Banyak tiang: $180 \\div 3 = 60$.',
    en_exp: 'Side: $\\sqrt{2025} = 45$ m. Perimeter: $4 \\times 45 = 180$ m. Posts: $180 \\div 3 = 60$.',
  },
  {
    id: 2,
    id_q: 'Sebuah taman bermain berbentuk persegi memiliki luas $1936 \\text{ m}^2$. Taman tersebut akan dipagari dengan tiang-tiang berjarak $4$ m. Berapa banyak tiang yang diperlukan?',
    en_q: 'A square playground has an area of $1936 \\text{ m}^2$. It will be fenced with posts $4$ m apart. How many posts?',
    options: ['44', '66', '88', '22'],
    ans: 0,
    id_exp: 'Sisi: $\\sqrt{1936} = 44$ m. Keliling: $4 \\times 44 = 176$ m. Tiang: $176 \\div 4 = 44$.',
    en_exp: 'Side: $\\sqrt{1936} = 44$ m. Perimeter: $4 \\times 44 = 176$ m. Posts: $176 \\div 4 = 44$.',
  },
  {
    id: 3,
    id_q: 'Sebuah kebun berbentuk persegi luasnya $2304 \\text{ m}^2$. Pak Ali akan memasang tiang di sekeliling kebun dengan jarak $3$ m antar tiang. Berapa banyak tiang yang dibutuhkan?',
    en_q: 'A square garden has an area of $2304 \\text{ m}^2$. Mr. Ali will place posts around the garden $3$ m apart. How many posts?',
    options: ['64', '96', '32', '48'],
    ans: 0,
    id_exp: 'Sisi: $\\sqrt{2304} = 48$ m. Keliling: $4 \\times 48 = 192$ m. Tiang: $192 \\div 3 = 64$.',
    en_exp: 'Side: $\\sqrt{2304} = 48$ m. Perimeter: $4 \\times 48 = 192$ m. Posts: $192 \\div 3 = 64$.',
  },
  {
    id: 4,
    id_q: 'Sebuah lapangan voli mini berbentuk persegi dengan luas $1024 \\text{ m}^2$. Di sekeliling lapangan akan dipasang tiang lampu dengan jarak $4$ m. Berapa banyak tiang lampu yang dibutuhkan?',
    en_q: 'A mini volleyball court (square) has area $1024 \\text{ m}^2$. Lamp posts will be installed around it $4$ m apart. How many?',
    options: ['32', '64', '16', '128'],
    ans: 0,
    id_exp: 'Sisi: $\\sqrt{1024} = 32$ m. Keliling: $4 \\times 32 = 128$ m. Tiang: $128 \\div 4 = 32$.',
    en_exp: 'Side: $\\sqrt{1024} = 32$ m. Perimeter: $4 \\times 32 = 128$ m. Posts: $128 \\div 4 = 32$.',
  },
  {
    id: 5,
    id_q: 'Sebuah kolam ikan berbentuk persegi luasnya $1764 \\text{ m}^2$. Pak Budi akan memagari kolam dengan tiang berjarak $6$ m. Berapa banyak tiang yang dibutuhkan?',
    en_q: 'A square fish pond has area $1764 \\text{ m}^2$. Mr. Budi will fence it with posts $6$ m apart. How many posts?',
    options: ['28', '42', '14', '56'],
    ans: 0,
    id_exp: 'Sisi: $\\sqrt{1764} = 42$ m. Keliling: $4 \\times 42 = 168$ m. Tiang: $168 \\div 6 = 28$.',
    en_exp: 'Side: $\\sqrt{1764} = 42$ m. Perimeter: $4 \\times 42 = 168$ m. Posts: $168 \\div 6 = 28$.',
  },
  // ===== TIPE 2: Hitung sisi dari luas =====
  {
    id: 6,
    id_q: 'Sebuah ubin lantai berbentuk persegi memiliki luas $169 \\text{ cm}^2$. Berapakah panjang sisi ubin tersebut?',
    en_q: 'A square floor tile has an area of $169 \\text{ cm}^2$. What is the side length?',
    options: ['11 cm', '12 cm', '13 cm', '14 cm'],
    ans: 2,
    id_exp: 'Sisi = $\\sqrt{169} = 13$ cm. Cek: $13^2 = 169$ ✓.',
    en_exp: 'Side = $\\sqrt{169} = 13$ cm. Check: $13^2 = 169$ ✓.',
  },
  {
    id: 7,
    id_q: 'Sebuah lapangan basket mini berbentuk persegi memiliki luas $441 \\text{ m}^2$. Berapa panjang sisi lapangan tersebut?',
    en_q: 'A mini basketball court (square) has area $441 \\text{ m}^2$. What is the side length?',
    options: ['19 m', '20 m', '21 m', '22 m'],
    ans: 2,
    id_exp: 'Sisi = $\\sqrt{441} = 21$ m. Cek: $21^2 = 441$ ✓.',
    en_exp: 'Side = $\\sqrt{441} = 21$ m. Check: $21^2 = 441$ ✓.',
  },
  {
    id: 8,
    id_q: 'Sebuah kertas karton berbentuk persegi memiliki luas $625 \\text{ cm}^2$. Berapakah panjang sisi karton tersebut?',
    en_q: 'A square piece of cardboard has area $625 \\text{ cm}^2$. What is the side length?',
    options: ['22 cm', '23 cm', '24 cm', '25 cm'],
    ans: 3,
    id_exp: 'Sisi = $\\sqrt{625} = 25$ cm. Cek: $25^2 = 625$ ✓.',
    en_exp: 'Side = $\\sqrt{625} = 25$ cm. Check: $25^2 = 625$ ✓.',
  },
  {
    id: 9,
    id_q: 'Sebuah taman kota berbentuk persegi memiliki luas $2116 \\text{ m}^2$. Berapa panjang sisi taman?',
    en_q: 'A city park (square) has area $2116 \\text{ m}^2$. What is the side length?',
    options: ['44 m', '45 m', '46 m', '47 m'],
    ans: 2,
    id_exp: 'Sisi = $\\sqrt{2116} = 46$ m. Cek: $46^2 = 2116$ ✓.',
    en_exp: 'Side = $\\sqrt{2116} = 46$ m. Check: $46^2 = 2116$ ✓.',
  },
  {
    id: 10,
    id_q: 'Sebuah meja lipat berbentuk persegi memiliki luas $1296 \\text{ cm}^2$. Berapa panjang sisi meja?',
    en_q: 'A folding table (square) has area $1296 \\text{ cm}^2$. What is the side length?',
    options: ['34 cm', '35 cm', '36 cm', '37 cm'],
    ans: 2,
    id_exp: 'Sisi = $\\sqrt{1296} = 36$ cm. Cek: $36^2 = 1296$ ✓.',
    en_exp: 'Side = $\\sqrt{1296} = 36$ cm. Check: $36^2 = 1296$ ✓.',
  },
  // ===== TIPE 3: Hitung luas/keliling dari sisi =====
  {
    id: 11,
    id_q: 'Sebuah bingkai foto berbentuk persegi memiliki panjang sisi $24$ cm. Berapakah luas bingkai foto tersebut?',
    en_q: 'A square photo frame has side $24$ cm. What is its area?',
    options: ['$576 \\text{ cm}^2$', '$496 \\text{ cm}^2$', '$96 \\text{ cm}^2$', '$48 \\text{ cm}^2$'],
    ans: 0,
    id_exp: 'Luas = $s^2 = 24^2 = 576$ cm².',
    en_exp: 'Area = $s^2 = 24^2 = 576$ cm².',
  },
  {
    id: 12,
    id_q: 'Sebuah cermin dinding berbentuk persegi dengan panjang sisi $35$ cm. Berapakah keliling cermin tersebut?',
    en_q: 'A square wall mirror has side $35$ cm. What is its perimeter?',
    options: ['120 cm', '140 cm', '175 cm', '200 cm'],
    ans: 1,
    id_exp: 'Keliling = $4s = 4 \\times 35 = 140$ cm.',
    en_exp: 'Perimeter = $4s = 4 \\times 35 = 140$ cm.',
  },
  {
    id: 13,
    id_q: 'Sebuah lantai kamar berbentuk persegi dengan panjang sisi $18$ m. Berapakah luas lantai kamar?',
    en_q: 'A square bedroom floor has side $18$ m. What is its area?',
    options: ['$324 \\text{ m}^2$', '$72 \\text{ m}^2$', '$36 \\text{ m}^2$', '$144 \\text{ m}^2$'],
    ans: 0,
    id_exp: 'Luas = $s^2 = 18^2 = 324$ m².',
    en_exp: 'Area = $s^2 = 18^2 = 324$ m².',
  },
  {
    id: 14,
    id_q: 'Sebuah paving block berbentuk persegi memiliki panjang sisi $30$ cm. Berapakah keliling paving block tersebut?',
    en_q: 'A square paving block has side $30$ cm. What is its perimeter?',
    options: ['60 cm', '90 cm', '120 cm', '150 cm'],
    ans: 2,
    id_exp: 'Keliling = $4s = 4 \\times 30 = 120$ cm.',
    en_exp: 'Perimeter = $4s = 4 \\times 30 = 120$ cm.',
  },
  {
    id: 15,
    id_q: 'Sebuah ubin keramik berbentuk persegi dengan panjang sisi $45$ cm. Berapakah luas satu ubin?',
    en_q: 'A square ceramic tile has side $45$ cm. What is its area?',
    options: ['$2025 \\text{ cm}^2$', '$180 \\text{ cm}^2$', '$90 \\text{ cm}^2$', '$4050 \\text{ cm}^2$'],
    ans: 0,
    id_exp: 'Luas = $s^2 = 45^2 = 2025$ cm².',
    en_exp: 'Area = $s^2 = 45^2 = 2025$ cm².',
  },
  // ===== TIPE 4: Aplikasi keliling + tiang berjarak =====
  {
    id: 16,
    id_q: 'Sebuah halaman rumah berbentuk persegi dengan sisi $25$ m. Pak Andi ingin memasang tiang lampu di sekeliling halaman dengan jarak $5$ m. Berapa banyak tiang lampu yang dibutuhkan?',
    en_q: 'A square house yard has side $25$ m. Mr. Andi will place lamp posts around it $5$ m apart. How many?',
    options: ['20', '25', '100', '125'],
    ans: 0,
    id_exp: 'Keliling = $4 \\times 25 = 100$ m. Tiang = $100 \\div 5 = 20$.',
    en_exp: 'Perimeter = $4 \\times 25 = 100$ m. Posts = $100 \\div 5 = 20$.',
  },
  {
    id: 17,
    id_q: 'Sebuah taman bermain berbentuk persegi dengan sisi $40$ m. Di sekeliling taman akan ditanam pohon dengan jarak $5$ m. Berapa banyak pohon yang dibutuhkan?',
    en_q: 'A square playground has side $40$ m. Trees will be planted around it $5$ m apart. How many trees?',
    options: ['32', '160', '200', '64'],
    ans: 0,
    id_exp: 'Keliling = $4 \\times 40 = 160$ m. Pohon = $160 \\div 5 = 32$.',
    en_exp: 'Perimeter = $4 \\times 40 = 160$ m. Trees = $160 \\div 5 = 32$.',
  },
  {
    id: 18,
    id_q: 'Sebuah lapangan futsal berbentuk persegi dengan sisi $30$ m. Di sekeliling lapangan akan dipasang tiang pembatas dengan jarak $3$ m. Berapa banyak tiang pembatas?',
    en_q: 'A square futsal court has side $30$ m. Boundary posts will be placed around it $3$ m apart. How many?',
    options: ['40', '120', '90', '10'],
    ans: 0,
    id_exp: 'Keliling = $4 \\times 30 = 120$ m. Tiang = $120 \\div 3 = 40$.',
    en_exp: 'Perimeter = $4 \\times 30 = 120$ m. Posts = $120 \\div 3 = 40$.',
  },
  {
    id: 19,
    id_q: 'Sebuah kebun binatang mini berbentuk persegi dengan sisi $50$ m. Di sekeliling kebun akan dipasang lampu hias dengan jarak $5$ m. Berapa banyak lampu hias?',
    en_q: 'A mini zoo (square) has side $50$ m. Decorative lamps will be installed $5$ m apart. How many?',
    options: ['40', '100', '200', '250'],
    ans: 0,
    id_exp: 'Keliling = $4 \\times 50 = 200$ m. Lampu = $200 \\div 5 = 40$.',
    en_exp: 'Perimeter = $4 \\times 50 = 200$ m. Lamps = $200 \\div 5 = 40$.',
  },
  {
    id: 20,
    id_q: 'Sebuah lintasan lari berbentuk persegi dengan sisi $60$ m. Di sepanjang sisi luar lintasan akan dipasang bendera setiap $4$ m. Berapa banyak bendera yang dibutuhkan?',
    en_q: 'A square running track has side $60$ m. Flags will be placed along the outer edge every $4$ m. How many flags?',
    options: ['60', '240', '15', '120'],
    ans: 0,
    id_exp: 'Keliling = $4 \\times 60 = 240$ m. Bendera = $240 \\div 4 = 60$.',
    en_exp: 'Perimeter = $4 \\times 60 = 240$ m. Flags = $240 \\div 4 = 60$.',
  },
];

// Sanity check: dump all
console.log('=== Final 20 questions ===\n');
questions.forEach(q => {
  console.log(`Q${q.id}. ${q.id_q.slice(0, 90)}`);
  q.options.forEach((o, j) => console.log(`   ${'ABCD'[j]}. ${o}`));
  console.log(`   → ${'ABCD'[q.ans]}\n`);
});

// === Create quiz ===
const now = FieldValue.serverTimestamp();
const quizRef = db.collection('quizzes').doc();
const quizId = quizRef.id;
await quizRef.set({
  type: 'practice',
  title: 'G7-01.3 Square numbers and roots',
  subject: 'Math',
  grade: '7',
  difficulty: 'Medium',
  duration: 2000,
  questionCount: 20,
  questions,
  createdAt: now,
  updatedAt: now,
});
console.log(`\n=== Quiz: ${quizId} ===`);

// === Create subtopic (replace the existing auto-filled one) ===
const existingSubs = await db.collection('classworkSubtopics')
  .where('classId', '==', CLASS_ID)
  .where('topicId', '==', TOPIC_ID)
  .get();

if (existingSubs.size > 0) {
  console.log(`\nFound ${existingSubs.size} existing subtopic(s) for this topic. Deactivating...`);
  for (const s of existingSubs.docs) {
    await s.ref.update({ isActive: false, deactivatedAt: now, deactivatedReason: 'Replaced by G7-01.3 custom 20-question quiz' });
  }
}

const subRef = db.collection('classworkSubtopics').doc();
const subId = subRef.id;
await subRef.set({
  classId: CLASS_ID,
  topicId: TOPIC_ID,
  title: 'G7-01.3 Square numbers and roots',
  order: 1,
  type: 'Quiz',
  status: 'Posted',
  quizRef: quizId,
  createdAt: now,
  updatedAt: now,
  sourceNote: 'Custom 20 soal: 5 soal pagar (konteks Mr Ezra, luas diubah ke angka yang clean), 5 hitung sisi dari luas, 5 hitung luas/keliling dari sisi, 5 aplikasi keliling+tiang. Semua menghasilkan bilangan bulat.',
});
console.log(`=== Subtopic: ${subId} ===`);

console.log('\n=== FINAL ===');
console.log('Topic    :', TOPIC_ID, '(G7-01.3 Square numbers and square roots)');
console.log('Subtopic :', subId, '(replaces prior G10-01 Roots placeholder)');
console.log('Quiz     :', quizId, '(20 soal, 33 min)');
console.log('Class    :', CLASS_ID, '(G7 NATIONAL PLUS)');
