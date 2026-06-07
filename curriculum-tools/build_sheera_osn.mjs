import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: cert('/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json') });
const db = getFirestore();

// 20 OSN Grade 6 math questions
const questions = [
  {
    id: 1,
    id_q: 'Jumlah tiga bilangan genap berurutan adalah 72. Berapakah bilangan terbesar?',
    en_q: 'The sum of three consecutive even numbers is 72. What is the largest number?',
    options: ['22', '24', '26', '28'],
    ans: 1,
    id_exp: 'Misal: x, x+2, x+4. x + (x+2) + (x+4) = 72 → 3x + 6 = 72 → 3x = 66 → x = 22. Terbesar = 22+4 = 26.',
    en_exp: 'Let x, x+2, x+4. 3x+6=72 → x=22. Largest = 26.',
  },
  {
    id: 2,
    id_q: 'Jika 3x + 7 = 22, maka nilai x adalah?',
    en_q: 'If 3x + 7 = 22, what is the value of x?',
    options: ['3', '5', '7', '9'],
    ans: 1,
    id_exp: '3x + 7 = 22 → 3x = 15 → x = 5.',
    en_exp: '3x = 15 → x = 5.',
  },
  {
    id: 3,
    id_q: 'Jarak kota A ke kota B adalah 240 km. Sebuah mobil berangkat dari A ke B dengan kecepatan 60 km/jam. Berapa jam yang diperlukan?',
    en_q: 'The distance from city A to city B is 240 km. A car travels from A to B at 60 km/hr. How many hours are needed?',
    options: ['3', '4', '5', '6'],
    ans: 1,
    id_exp: 'Waktu = Jarak / Kecepatan = 240 / 60 = 4 jam.',
    en_exp: 'Time = 240 / 60 = 4 hours.',
  },
  {
    id: 4,
    id_q: 'Keliling sebuah persegi panjang adalah 40 cm. Jika panjangnya 12 cm, maka lebarnya adalah?',
    en_q: 'The perimeter of a rectangle is 40 cm. If its length is 12 cm, what is its width?',
    options: ['6 cm', '8 cm', '10 cm', '14 cm'],
    ans: 1,
    id_exp: 'K = 2(p + l) → 40 = 2(12 + l) → 20 = 12 + l → l = 8 cm.',
    en_exp: '2(12 + l) = 40 → l = 8 cm.',
  },
  {
    id: 5,
    id_q: 'Seekor katak melompat 5 cm setiap lompatan. Berapa lompatan yang dibutuhkan untuk menempuh 1 meter?',
    en_q: 'A frog jumps 5 cm each jump. How many jumps are needed to cover 1 meter?',
    options: ['15', '18', '20', '25'],
    ans: 2,
    id_exp: '1 meter = 100 cm. 100 / 5 = 20 lompatan.',
    en_exp: '100 cm / 5 cm = 20 jumps.',
  },
  {
    id: 6,
    id_q: 'Dalam sebuah lomba, 120 siswa mengikuti lomba lari dan 80 siswa mengikuti lomba lompat. Jika 30 siswa mengikuti kedua lomba, berapa total siswa yang mengikuti lomba?',
    en_q: 'In a competition, 120 students participated in running and 80 in jumping. If 30 students did both events, how many students participated in total?',
    options: ['170', '180', '200', '230'],
    ans: 0,
    id_exp: 'Total = 120 + 80 - 30 = 170 siswa.',
    en_exp: 'Total = 120 + 80 - 30 = 170 students.',
  },
  {
    id: 7,
    id_q: 'Berapakah KPK dari 12, 18, dan 24?',
    en_q: 'What is the LCM of 12, 18, and 24?',
    options: ['36', '48', '72', '144'],
    ans: 2,
    id_exp: 'FPB(12,18,24)=6. KPK = (12×18×24)/6 = 864/6 = 144. Atau: 12=2²×3, 18=2×3², 24=2³×3 → KPK=2³×3²=72.',
    en_exp: 'LCM = 72 (2³×3²).',
  },
  {
    id: 8,
    id_q: 'Berapakah FPB dari 36 dan 48?',
    en_q: 'What is the GCD of 36 and 48?',
    options: ['6', '12', '18', '24'],
    ans: 1,
    id_exp: 'FPB(36,48): 36=2²×3², 48=2⁴×3 → FPB=2²×3=12.',
    en_exp: 'GCD(36,48) = 12.',
  },
  {
    id: 9,
    id_q: 'Pak Budi memiliki 48 apel dan 36 jeruk. Ia ingin membagikan keduanya sama rata ke beberapa anak sehingga tidak tersisa. Berapa anak maksimal yang bisa mendapat bagian?',
    en_q: 'Mr. Budi has 48 apples and 36 oranges. He wants to distribute them equally to several children with no remainder. What is the maximum number of children?',
    options: ['6', '12', '18', '24'],
    ans: 1,
    id_exp: 'FPB(48,36) = 12. Maksimal 12 anak.',
    en_exp: 'GCD(48,36) = 12 children.',
  },
  {
    id: 10,
    id_q: 'Sebuah segitiga memiliki sudut 40° dan 65°. Berapakah sudut ketiga?',
    en_q: 'A triangle has angles of 40° and 65°. What is the third angle?',
    options: ['65°', '75°', '80°', '85°'],
    ans: 1,
    id_exp: 'Jumlah sudut segitiga = 180°. Sudut ketiga = 180 - 40 - 65 = 75°.',
    en_exp: '180 - 40 - 65 = 75°.',
  },
  {
    id: 11,
    id_q: 'Berapa banyak rusuk pada sebuah balok?',
    en_q: 'How many edges does a rectangular prism have?',
    options: ['6', '8', '10', '12'],
    ans: 3,
    id_exp: 'Balok memiliki 12 rusuk.',
    en_exp: 'A rectangular prism has 12 edges.',
  },
  {
    id: 12,
    id_q: 'Pecahan mana yang paling besar: 3/5, 2/3, 4/7, atau 5/9?',
    en_q: 'Which fraction is the largest: 3/5, 2/3, 4/7, or 5/9?',
    options: ['3/5', '2/3', '4/7', '5/9'],
    ans: 1,
    id_exp: '3/5=0.6, 2/3≈0.667, 4/7≈0.571, 5/9≈0.556. Terbesar = 2/3.',
    en_exp: '2/3 ≈ 0.667 is the largest.',
  },
  {
    id: 13,
    id_q: 'Jika harga sebuah buku turun dari Rp80.000 menjadi Rp64.000, berapa persen penurunannya?',
    en_q: 'If the price of a book drops from Rp80,000 to Rp64,000, what is the percentage decrease?',
    options: ['16%', '20%', '25%', '30%'],
    ans: 1,
    id_exp: 'Penurunan = (80.000-64.000)/80.000 × 100% = 16.000/80.000 × 100% = 20%.',
    en_exp: 'Decrease = (80,000-64,000)/80,000 × 100% = 20%.',
  },
  {
    id: 14,
    id_q: 'Seorang cyclist menempuh jarak 45 km dalam 3 jam. Berapa kecepatan rata-rata nya dalam km/jam?',
    en_q: 'A cyclist covers 45 km in 3 hours. What is the average speed in km/hr?',
    options: ['12 km/jam', '15 km/jam', '18 km/jam', '20 km/jam'],
    ans: 1,
    id_exp: 'Kecepatan = Jarak / Waktu = 45 / 3 = 15 km/jam.',
    en_exp: 'Speed = 45 / 3 = 15 km/hr.',
  },
  {
    id: 15,
    id_q: 'Jumlah semua bilangan bulat dari 1 sampai 100 adalah?',
    en_q: 'What is the sum of all integers from 1 to 100?',
    options: ['4500', '4950', '5000', '5050'],
    ans: 3,
    id_exp: 'Jumlah = n(n+1)/2 = 100(101)/2 = 5050.',
    en_exp: 'Sum = n(n+1)/2 = 5050.',
  },
  {
    id: 16,
    id_q: 'Di dalam sebuah kotak terdapat 24 botol susu. Setiap hari diminum 3 botol. Berapa hari habisnya?',
    en_q: 'A box contains 24 bottles of milk. If 3 bottles are drunk each day, how many days does it last?',
    options: ['6', '7', '8', '9'],
    ans: 2,
    id_exp: '24 / 3 = 8 hari.',
    en_exp: '24 / 3 = 8 days.',
  },
  {
    id: 17,
    id_q: 'Berapakah 15% dari 240?',
    en_q: 'What is 15% of 240?',
    options: ['30', '32', '36', '40'],
    ans: 2,
    id_exp: '15% × 240 = (15/100) × 240 = 36.',
    en_exp: '15% × 240 = 36.',
  },
  {
    id: 18,
    id_q: 'Tiga apel dan empat pisang berharga Rp37.000. Satu apel berharga Rp5.000. Berapa harga satu pisang?',
    en_q: 'Three apples and four bananas cost Rp37,000. One apple costs Rp5,000. What is the price of one banana?',
    options: ['Rp4.000', 'Rp5.000', 'Rp5.500', 'Rp6.000'],
    ans: 2,
    id_exp: '3×5000 + 4xp = 37000 → 15000 + 4p = 37000 → 4p = 22000 → p = 5500.',
    en_exp: '3(5000) + 4p = 37000 → p = 5500.',
  },
  {
    id: 19,
    id_q: 'Luas sebuah lingkaran adalah 154 cm². Berapakah jari-jarinya? (π = 22/7)',
    en_q: 'The area of a circle is 154 cm². What is its radius? (π = 22/7)',
    options: ['5 cm', '6 cm', '7 cm', '8 cm'],
    ans: 2,
    id_exp: 'L = πr² → 154 = (22/7)r² → r² = 154 × 7/22 = 49 → r = 7 cm.',
    en_exp: 'r² = 49 → r = 7 cm.',
  },
  {
    id: 20,
    id_q: 'Sebuah bus dapat mengangkut 48 penumpang. Jika terdapat 52 siswa yang akan naik bus, berapa siswa yang tidak mendapat kursi?',
    en_q: 'A bus can carry 48 passengers. If 52 students want to board, how many students will not get a seat?',
    options: ['4', '6', '8', '12'],
    ans: 0,
    id_exp: '52 - 48 = 4 siswa tidak mendapat kursi.',
    en_exp: '52 - 48 = 4 students have no seat.',
  },
];

async function run() {
  // 1. Create class
  const clsRef = db.collection('classes').doc();
  await clsRef.set({
    name: 'Sheera-Curriculum',
    createdAt: new Date(),
    description: 'Kelas latihan OSN untuk Sheera',
    grade: 6,
    level: 'OSN',
    studentIds: ['xQD0XTMGM0V7A0YhJ46e'],
    enrolledStudentIds: [],
    studentDetails: [],
    isActive: true,
    isPublished: true,
  });
  console.log('Class created:', clsRef.id);

  // 2. Create topic
  const topicRef = db.collection('topics').doc();
  await topicRef.set({
    title: 'Persiapan OSN',
    classId: clsRef.id,
    order: 0,
    createdAt: new Date(),
    color: '#8B5CF6', // purple
    quizIds: [],
  });
  console.log('Topic created:', topicRef.id);

  // 3. Create quiz
  const quizRef = db.collection('quizzes').doc();
  await quizRef.set({
    title: 'OSN Grade 6 - Persiapan OSN',
    questions: questions,
    questionCount: 20,
    grade: 6,
    subject: 'Math',
    difficulty: 'Hard',
    createdAt: new Date(),
    timeLimit: 60,
    passingScore: 60,
    classId: clsRef.id,
    allowRetake: true,
    showFeedback: true,
  });
  console.log('Quiz created:', quizRef.id);

  // 4. Link quizRef to subtopic
  const subRef = db.collection('classworkSubtopics').doc();
  await subRef.set({
    topicId: topicRef.id,
    title: 'OSN Grade 6 - Persiapan OSN',
    order: 0,
    createdAt: new Date(),
    quizRef: quizRef.id,
  });
  console.log('Subtopic created:', subRef.id);

  // 5. Update topic quizIds
  await topicRef.update({ quizIds: [quizRef.id] });
  console.log('Topic updated with quizIds');

  console.log('\n=== DONE ===');
  console.log('Class:', clsRef.id);
  console.log('Topic:', topicRef.id);
  console.log('Quiz:', quizRef.id);
  console.log('Subtopic:', subRef.id);
}

run().catch(console.error);