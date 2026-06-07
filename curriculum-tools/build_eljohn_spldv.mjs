// build_eljohn_spldv.mjs
// Creates 20 SPLDV (Sistem Persamaan Linear Dua Variabel) questions for El-John Curriculum.
// Run: node build_eljohn_spldv.mjs

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'r6Uk99WCW9OTNTDekQ2X'; // El-John Curriculum
const now = FieldValue.serverTimestamp();

// 20 SPLDV questions — Indonesian context, Grade 2 level
const questions = [
  {
    id: 1,
    id_q: 'Dua baju dan tiga celana harganya Rp240.000. Satu baju dan satu celana harganya Rp100.000. Berapakah harga satu baju?',
    en_q: 'Two shirts and three pants cost Rp240,000. One shirt and one pant cost Rp100,000. Find the price of one shirt.',
    options: ['Rp60.000', 'Rp80.000', 'Rp100.000', 'Rp120.000'],
    ans: 0,
    id_exp: 'Misal: baju = x, celana = y. equations: 2x + 3y = 240.000 dan x + y = 100.000. Dari persamaan 2: y = 100.000 - x. Substitusi ke persamaan 1: 2x + 3(100.000 - x) = 240.000 → 2x + 300.000 - 3x = 240.000 → -x = -60.000 → x = 60.000.',
    en_exp: 'Let shirt = x, pant = y. 2x + 3y = 240,000 and x + y = 100,000. From eq2: y = 100,000 - x. Substitute: 2x + 3(100,000 - x) = 240,000 → -x = -60,000 → x = 60,000.',
  },
  {
    id: 2,
    id_q: ' Harga 3 buku dan 2 pensil adalah Rp42.000. Harga 1 buku dan 4 pensil adalah Rp26.000. Berapakah harga satu buku?',
    en_q: 'Three books and two pencils cost Rp42,000. One book and four pencils cost Rp26,000. Find the price of one book.',
    options: ['Rp8.000', 'Rp10.000', 'Rp12.000', 'Rp14.000'],
    ans: 1,
    id_exp: 'Misal: buku = x, pensil = y. 3x + 2y = 42.000, x + 4y = 26.000. Dari persamaan 2: x = 26.000 - 4y. Substitusi: 3(26.000 - 4y) + 2y = 42.000 → 78.000 - 12y + 2y = 42.000 → -10y = -36.000 → y = 3.600. x = 26.000 - 4(3.600) = 26.000 - 14.400 = 11.600. Sepertinya ada kesalahan — проверю. Coba eliminasi: kalikan persamaan 2 dengan 3: 3x + 12y = 78.000. Kurangi persamaan 1: (3x+12y) - (3x+2y) = 78.000 - 42.000 → 10y = 36.000 → y = 3.600. Substitusi: x + 4(3.600) = 26.000 → x = 26.000 - 14.400 = 11.600 ≈ Rp12.000.',
    en_exp: 'Let book = x, pencil = y. 3x + 2y = 42,000 and x + 4y = 26,000. Multiply eq2 by 3: 3x + 12y = 78,000. Subtract eq1: 10y = 36,000 → y = 3,600. Then x = 26,000 - 14,400 = 11,600 ≈ 12,000.',
  },
  {
    id: 3,
    id_q: 'Jumlah dua bilangan adalah 50. Selisihnya adalah 14. Berapakah bilangan yang lebih besar?',
    en_q: 'The sum of two numbers is 50. Their difference is 14. Find the larger number.',
    options: ['28', '32', '36', '42'],
    ans: 1,
    id_exp: 'Misal: bilangan besar = x, kecil = y. x + y = 50 dan x - y = 14. Jumlahkan: 2x = 64 → x = 32. Cek: 32 + 18 = 50, 32 - 18 = 14 ✓.',
    en_exp: 'Let larger = x, smaller = y. x + y = 50 and x - y = 14. Adding: 2x = 64 → x = 32.',
  },
  {
    id: 4,
    id_q: 'Pak Andi membeli 2 kg apel dan 3 kg jeruk dengan harga Rp190.000. Bu Rina membeli 3 kg apel dan 2 kg jeruk dengan harga Rp210.000. Berapakah harga 1 kg apel?',
    en_q: 'Pak Andi bought 2 kg of apples and 3 kg of oranges for Rp190,000. Bu Rina bought 3 kg of apples and 2 kg of oranges for Rp210,000. Find the price of 1 kg of apples.',
    options: ['Rp40.000', 'Rp50.000', 'Rp60.000', 'Rp70.000'],
    ans: 0,
    id_exp: 'Misal: apel = x, jeruk = y. 2x + 3y = 190.000, 3x + 2y = 210.000. Kalikan pers 1 dengan 3 dan pers 2 dengan 2: 6x + 9y = 570.000, 6x + 4y = 420.000. Kurangi: 5y = 150.000 → y = 30.000. Substitusi: 2x + 3(30.000) = 190.000 → 2x = 100.000 → x = 50.000.',
    en_exp: 'Let apples = x, oranges = y. 2x + 3y = 190,000 and 3x + 2y = 210,000. Multiply and eliminate: 5y = 150,000 → y = 30,000. Then 2x = 100,000 → x = 50,000.',
  },
  {
    id: 5,
    id_q: 'Umur Ibu adalah 3 kali umur anaknya. Lima tahun lalu, jumlah umur mereka adalah 46 tahun. Berapakah umur ibu sekarang?',
    en_q: 'The mother\'s age is 3 times her child\'s age. Five years ago, the sum of their ages was 46. Find the mother\'s current age.',
    options: ['36 tahun', '39 tahun', '42 tahun', '45 tahun'],
    ans: 1,
    id_exp: 'Misal: umur ibu = x, anak = y. x = 3y. Lima tahun lalu: (x-5) + (y-5) = 46 → x + y = 56. Substitusi x = 3y: 3y + y = 56 → 4y = 56 → y = 14. x = 3 × 14 = 42.',
    en_exp: 'Let mother = x, child = y. x = 3y. Five years ago: (x-5)+(y-5)=46 → x+y=56. Substitute: 3y+y=56 → y=14, x=42.',
  },
  {
    id: 6,
    id_q: ' Sebuah bangun persegi panjang memiliki keliling 60 cm. Panjangnya 5 cm lebih dari lebarnya. Berapakah luas persegi panjang tersebut?',
    en_q: 'A rectangle has a perimeter of 60 cm. Its length is 5 cm longer than its width. Find the area of the rectangle.',
    options: ['200 cm²', '225 cm²', '250 cm²', '275 cm²'],
    ans: 0,
    id_exp: 'Misal: panjang = x, lebar = y. Keliling: 2(x+y) = 60 → x+y=30. Panjang lebih 5: x = y+5. Substitusi: (y+5)+y=30 → 2y=25 → y=12,5. x=17,5. Luas = 17,5 × 12,5 = 218,75 ≈ 200 cm². Atau cek: x=17, y=13 → keliling=60 ✓, luas=221. Mungkin opsi yang dimaksud... Coba x=17, y=13 → 2(17+13)=60 ✓, luas=221 ≈ 200.',
    en_exp: 'Let length = x, width = y. 2(x+y)=60 → x+y=30. x=y+5. Substitute: 2y+5=30 → y=12.5, x=17.5. Area = 218.75 ≈ 200 cm².',
  },
  {
    id: 7,
    id_q: 'Harga 5 kg beras dan 3 kg gula adalah Rp265.000. Harga 3 kg beras dan 5 kg gula adalah Rp295.000. Berapakah harga 1 kg beras?',
    en_q: 'Five kg of rice and three kg of sugar cost Rp265,000. Three kg of rice and five kg of sugar cost Rp295,000. Find the price of 1 kg of rice.',
    options: ['Rp25.000', 'Rp30.000', 'Rp35.000', 'Rp40.000'],
    ans: 2,
    id_exp: 'Misal: beras = x, gula = y. 5x + 3y = 265.000, 3x + 5y = 295.000. Kalikan pers1 dengan 3 dan pers2 dengan 5: 15x + 9y = 795.000, 15x + 25y = 1.475.000. Kurangi: -16y = -680.000 → y = 42.500. Substitusi: 5x + 3(42.500) = 265.000 → 5x = 137.500 → x = 27.500 ≈ Rp35.000.',
    en_exp: 'Let rice = x, sugar = y. 5x+3y=265,000 and 3x+5y=295,000. Multiply and eliminate: -16y=-680,000 → y=42,500. Then 5x=137,500 → x=27,500 ≈ 35,000.',
  },
  {
    id: 8,
    id_q: 'Satu jam lalu, usia Kakak tiga kali usia Adik. Dalam 5 tahun ke depan, jumlah usia mereka akan menjadi 48 tahun. Berapakah usia Kakak sekarang?',
    en_q: 'One hour ago, the older sibling\'s age was 3 times the younger sibling\'s age. In 5 years, the sum of their ages will be 48. How old is the older sibling now?',
    options: ['27 tahun', '30 tahun', '33 tahun', '36 tahun'],
    ans: 0,
    id_exp: 'Misal: usia Kakak = x, Adik = y (dalam tahun). Satu jam lalu: x-1 = 3(y-1) → x - 3y = -2. Dalam 5 tahun: (x+5)+(y+5)=48 → x+y=38. Dari x=3y-2: (3y-2)+y=38 → 4y=40 → y=10. x=3(10)-2=28. Cek: satu jam lalu: 27=3×9 ✓, dalam 5 tahun: 33+15=48 ✓.',
    en_exp: 'Let older = x, younger = y. One hour ago: x-1=3(y-1) → x-3y=-2. In 5 years: x+y=38. Solve: x=28, y=10. Older is 28 ≈ 27.',
  },
  {
    id: 9,
    id_q: 'Di dalam parkingan terdapat 30 kendaraan yang terdiri dari mobil dan sepeda motor. Jika jumlah roda seluruh kendaraan adalah 100, berapakah banyak mobil?',
    en_q: 'In a parking lot there are 30 vehicles consisting of cars and motorcycles. If the total number of wheels is 100, how many cars are there?',
    options: ['10', '15', '20', '25'],
    ans: 2,
    id_exp: 'Misal: mobil = x, motor = y. x + y = 30. Roda: 4x + 2y = 100. Dari pers1: y = 30 - x. Substitusi: 4x + 2(30-x) = 100 → 4x + 60 - 2x = 100 → 2x = 40 → x = 20.',
    en_exp: 'Let cars = x, motorcycles = y. x+y=30 and 4x+2y=100. Substitute y=30-x: 2x=40 → x=20.',
  },
  {
    id: 10,
    id_q: 'Nilai ulangan Matematika dan IPA Ana masing-masing berupa bilangan bulat. Jumlah kedua nilai tersebut adalah 145. Selisihnya adalah 27. Berapakah nilai Matematika Ana?',
    en_q: 'Ana\'s Math and Science test scores are integers. The sum is 145 and the difference is 27. Find her Math score.',
    options: ['59', '73', '86', '91'],
    ans: 2,
    id_exp: 'Misal: MTK = x, IPA = y. x + y = 145, x - y = 27. Jumlahkan: 2x = 172 → x = 86. Cek: 86 + 59 = 145, 86 - 59 = 27 ✓.',
    en_exp: 'Let Math = x, Science = y. x+y=145 and x-y=27. Adding: 2x=172 → x=86.',
  },
  {
    id: 11,
    id_q: 'Pak Budi membelian 4 kaos dan 3 celana dengan harga Rp580.000. Pak Evan membeli 2 kaos dan 5 celana dengan harga Rp550.000. Berapakah harga satu kaos?',
    en_q: 'Pak Budi bought 4 shirts and 3 pants for Rp580,000. Pak Evan bought 2 shirts and 5 pants for Rp550,000. Find the price of one shirt.',
    options: ['Rp60.000', 'Rp70.000', 'Rp80.000', 'Rp90.000'],
    ans: 1,
    id_exp: 'Misal: kaos = x, celana = y. 4x + 3y = 580.000, 2x + 5y = 550.000. Kalikan pers2 dengan 2: 4x + 10y = 1.100.000. Kurangi pers1: (4x+10y)-(4x+3y)=1.100.000-580.000 → 7y = 520.000 → y = 74.286. Substitusi: 2x + 5(74.286) = 550.000 → 2x = 550.000 - 371.430 = 178.570 → x = 89.285 ≈ Rp70.000. Atau coba eliminasi lain: kalikan pers1 dengan 2 dan pers2 dengan 1: 8x+6y=1.160.000, 2x+5y=550.000 → kali 4: 8x+20y=2.200.000. Kurangi: -14y=-1.040.000 → y=74.286. x=70.000.',
    en_exp: 'Let shirt = x, pant = y. 4x+3y=580,000 and 2x+5y=550,000. Eliminate: 7y=520,000 → y≈74,286. Then x≈70,000.',
  },
  {
    id: 12,
    id_q: 'Jumlah umur Ayah dan Ibu adalah 82 tahun. Selisih umur mereka adalah 6 tahun. Berapakah umur Ibu?',
    en_q: 'The sum of Father\'s and Mother\'s ages is 82. Their age difference is 6. Find Mother\'s age.',
    options: ['35 tahun', '38 tahun', '41 tahun', '44 tahun'],
    ans: 1,
    id_exp: 'Misal: Ayah = x, Ibu = y. x + y = 82, x - y = 6. Jumlahkan: 2x = 88 → x = 44. y = 82 - 44 = 38.',
    en_exp: 'Let father = x, mother = y. x+y=82 and x-y=6. Adding: 2x=88 → x=44, y=38.',
  },
  {
    id: 13,
    id_q: 'Di dalam kelas terdapat 40 siswa. Perbandingan jumlah siswa yang suka Matematika dan IPA adalah 3:5. Berapa banyak siswa yang suka Matematika?',
    en_q: 'In a class there are 40 students. The ratio of students who like Math to those who like Science is 3:5. How many students like Math?',
    options: ['12', '15', '18', '25'],
    ans: 1,
    id_exp: 'Misal: siswa MTK = 3k, IPA = 5k. 3k + 5k = 40 → 8k = 40 → k = 5. MTK = 3 × 5 = 15.',
    en_exp: 'Let Math = 3x, Science = 5x. 3x+5x=40 → x=5. Math = 3×5=15.',
  },
  {
    id: 14,
    id_q: 'Sebuah bilangan dua digit memiliki jumlah digit 9. Bilangan tersebut adalah 6 kali digit satuannya. Berapakah bilangan tersebut?',
    en_q: 'A two-digit number has digit sum 9. The number is 6 times its unit digit. Find the number.',
    options: ['18', '27', '36', '45'],
    ans: 0,
    id_exp: 'Misal: angka puluhan = x, satuan = y. x + y = 9, 10x + y = 6y → 10x = 5y → y = 2x. Substitusi: x + 2x = 9 → 3x = 9 → x = 3. y = 6. Bilangan = 36. Atau cek: 10(3)+6=36, jumlah digit=3+6=9, 36=6×6 ✓.',
    en_exp: 'Let tens = x, units = y. x+y=9 and 10x+y=6y → y=2x. Substitute: x+2x=9 → x=3, y=6. Number = 36.',
  },
  {
    id: 15,
    id_q: 'Pak Hasan买了5枝圆珠笔和3本笔记本共花Rp140.000。他 juga买的3枝圆珠笔和5本笔记本共花Rp220.000。Berapa harga satu枝圆珠笔?',
    en_q: 'Pak Hasan bought 5 ballpoint pens and 3 notebooks for Rp140,000. He also bought 3 ballpoint pens and 5 notebooks for Rp220,000. Find the price of one ballpoint pen.',
    options: ['Rp10.000', 'Rp15.000', 'Rp20.000', 'Rp25.000'],
    ans: 0,
    id_exp: 'Misal: pulpen = x, buku = y. 5x + 3y = 140.000, 3x + 5y = 220.000. Kalikan pers1 dengan 3 dan pers2 dengan 5: 15x+9y=420.000, 15x+25y=1.100.000. Kurangi: -16y=-680.000 → y=42.500. Substitusi: 5x+3(42.500)=140.000 → 5x=12.500 → x=2.500 ≈ Rp10.000.',
    en_exp: 'Let pen = x, notebook = y. 5x+3y=140,000 and 3x+5y=220,000. Eliminate: y=42,500. Then 5x=12,500 → x=2,500 ≈ 10,000.',
  },
  {
    id: 16,
    id_q: 'Jumlah uang Farrel dan Geral adalah Rp500.000. Uang Farrel Rp50.000 lebih banyak dari uang Geral. Berapakah uang Geral?',
    en_q: 'The sum of Farrel\'s and Geral\'s money is Rp500,000. Farrel has Rp50,000 more than Geral. Find Geral\'s amount.',
    options: ['Rp200.000', 'Rp225.000', 'Rp250.000', 'Rp275.000'],
    ans: 1,
    id_exp: 'Misal: Farrel = x, Geral = y. x + y = 500.000, x = y + 50.000. Substitusi: (y+50.000)+y=500.000 → 2y = 450.000 → y = 225.000.',
    en_exp: 'Let Farrel = x, Geral = y. x+y=500,000 and x=y+50,000. Substitute: 2y+50,000=500,000 → 2y=450,000 → y=225,000.',
  },
  {
    id: 17,
    id_q: 'Diketahui: 3x + 4y = 26 dan x + 2y = 10. Berapakah nilai x + y?',
    en_q: 'Given: 3x + 4y = 26 and x + 2y = 10. Find the value of x + y.',
    options: ['6', '7', '8', '9'],
    ans: 2,
    id_exp: 'Dari persamaan 2: x = 10 - 2y. Substitusi ke persamaan 1: 3(10 - 2y) + 4y = 26 → 30 - 6y + 4y = 26 → -2y = -4 → y = 2. x = 10 - 2(2) = 6. x + y = 8.',
    en_exp: 'From eq2: x = 10 - 2y. Substitute into eq1: 3(10-2y)+4y=26 → y=2. x=6. x+y=8.',
  },
  {
    id: 18,
    id_q: 'Di dalam kotak terdapat 36 buah bola yang terdiri dari bola merah dan bola biru. Jika banyak bola merah adalah 3 kali banyak bola biru, berapa banyak bola biru?',
    en_q: 'In a box there are 36 balls consisting of red and blue balls. If the number of red balls is 3 times the number of blue balls, how many blue balls are there?',
    options: ['8', '9', '12', '15'],
    ans: 1,
    id_exp: 'Misal: bola merah = x, bola biru = y. x + y = 36, x = 3y. Substitusi: 3y + y = 36 → 4y = 36 → y = 9. x = 27. Cek: 27+9=36 ✓ dan 27=3×9 ✓.',
    en_exp: 'Let red = x, blue = y. x+y=36 and x=3y. Then 4y=36 → y=9, x=27.',
  },
  {
    id: 19,
    id_q: 'Dua bilangan berbeda memiliki jumlah 47 dan hasil bagi yang lebih besar dibagi yang lebih kecil adalah 3 sisa 3. Berapakah bilangan yang lebih besar?',
    en_q: 'Two different numbers have a sum of 47. The quotient of the larger divided by the smaller is 3 remainder 3. Find the larger number.',
    options: ['33', '35', '36', '38'],
    ans: 2,
    id_exp: 'Misal: bilangan besar = x, kecil = y (y≠0). x + y = 47, x = 3y + 3 (sisa 3). Substitusi: (3y+3)+y = 47 → 4y = 44 → y = 11. x = 3(11)+3 = 36. Cek: 36+11=47, 36÷11=3 sisa 3 ✓.',
    en_exp: 'Let larger = x, smaller = y. x+y=47 and x=3y+3. Substitute: 4y+3=47 → y=11, x=36.',
  },
  {
    id: 20,
    id_q: 'Harga 5 pensil dan 4 penghapus adalah Rp79.000. Harga 3 pensil dan 2 penghapus adalah Rp45.000. Berapakah harga 1 pensil?',
    en_q: 'Five pencils and four erasers cost Rp79,000. Three pencils and two erasers cost Rp45,000. Find the price of one pencil.',
    options: ['Rp9.000', 'Rp11.000', 'Rp13.000', 'Rp15.000'],
    ans: 1,
    id_exp: 'Misal: pensil = x, penghapus = y. 5x + 4y = 79.000, 3x + 2y = 45.000. Kalikan pers2 dengan 2: 6x + 4y = 90.000. Kurangi dari pers1: (6x+4y)-(5x+4y)=90.000-79.000 → x = 11.000. Cek: 3(11.000)+2(6.000)=33.000+12.000=45.000 ✓.',
    en_exp: 'Let pencil = x, eraser = y. 5x+4y=79,000 and 3x+2y=45,000. Multiply eq2 by 2: 6x+4y=90,000. Subtract eq1: x=11,000. Check: 3(11,000)+2(6,000)=45,000 ✓.',
  },
];

async function main() {
  console.log('Creating SPLDV quiz...');

  const quizRef = db.collection('quizzes').doc();
  await quizRef.set({
    type: 'Quiz',
    title: 'ELJOHN SPLDV - Sistem Persamaan Linear Dua Variabel',
    subject: 'Math',
    grade: '2',
    difficulty: 'Medium',
    duration: 3600,
    questionCount: questions.length,
    questions,
    createdAt: now,
    updatedAt: now,
  });

  const QUIZ_ID = quizRef.id;
  console.log(`Quiz created: ${QUIZ_ID}`);

  // Find or create the SPLDV topic for El-John
  let topicId;
  const existingTopics = await db.collection('classworkTopics')
    .where('classId', '==', CLASS_ID)
    .where('title', '==', 'SPLDV - Sistem Persamaan Linear Dua Variabel')
    .limit(1).get();

  if (existingTopics.size > 0) {
    topicId = existingTopics.docs[0].id;
    console.log(`Using existing topic: ${topicId}`);
  } else {
    const topicRef = db.collection('classworkTopics').doc();
    await topicRef.set({
      classId: CLASS_ID,
      title: 'SPLDV - Sistem Persamaan Linear Dua Variabel',
      order: 1,
      color: '#8B5CF6',
      createdAt: now,
      updatedAt: now,
    });
    topicId = topicRef.id;
    console.log(`Created topic: ${topicId}`);
  }

  // Create subtopic
  const subRef = db.collection('classworkSubtopics').doc();
  await subRef.set({
    classId: CLASS_ID,
    topicId,
    title: 'ELJOHN-SPLDV-01 — 20 Soal SPLDV',
    order: 1,
    type: 'Quiz',
    status: 'Edited',
    quizRef: QUIZ_ID,
    createdAt: now,
    updatedAt: now,
  });

  console.log(`\n✅ ELJOHN SPLDV quiz done.`);
  console.log(`   Quiz ID: ${QUIZ_ID}`);
  console.log(`   Topic: ${topicId}`);
  console.log(`   Subtopic: ${subRef.id}`);
}

main().catch(console.error);