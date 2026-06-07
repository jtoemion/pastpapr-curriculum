import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: cert('/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json') });
const db = getFirestore();

const CLASS_ID  = 'rKLckFly8YRbdHrAnu36';
const TOPIC_ID  = '6hhyZ2rT57WQUqkXIqkl';
const SUB_TOPIC = 'ZfZQj0uK0xKWvjGp29xI';

function q(id, id_q, en_q, opts, ans, id_exp, en_exp) {
  return { id, id_q, en_q, image: '', options: opts, ans, id_exp, en_exp };
}

const questions = [
  q(1,'Bentuk umum persamaan garis lurus adalah:','General form of a straight line equation is:',
    ['y = mx + c','ax + by = c','x = ky + b','y = ax + bc'],0,
    'Bentuk umum: y = mx + c dengan m = gradien, c = intercept.',
    'General form: y = mx + c where m = gradient, c = y-intercept.'),

  q(2,'Persamaan garis yang melalui titik (0,3) dan gradien 2 adalah:','Equation of line through (0,3) with gradient 2 is:',
    ['y = 2x + 3','y = 2x - 3','y = 3x + 2','y = -2x + 3'],0,
    'Dengan c=3 dan m=2: y = 2x + 3.',
    'With c=3 and m=2: y = 2x + 3.'),

  q(3,'Persamaan garis y = -1/2 x + 4 memiliki gradien:','The line y = -1/2 x + 4 has gradient:',
    ['1/2','-1/2','4','-4'],1,
    'Dari bentuk y = mx + c, gradien m = -1/2.',
    'From y = mx + c, gradient m = -1/2.'),

  q(4,'Garis y = 3x - 7 memotong sumbu-Y di:','The line y = 3x - 7 cuts the Y-axis at:',
    ['(0, -7)','(0, 7)','(-7, 0)','(0, 3)'],0,
    'Saat x=0, y = 3(0) - 7 = -7. Titik (0, -7).',
    'When x=0, y = 3(0) - 7 = -7. Point (0, -7).'),

  q(5,'Persamaan garis yang melalui (2,5) dan m=3 adalah:','Equation of line through (2,5) with m=3 is:',
    ['y - 5 = 3(x - 2)','y + 5 = 3(x + 2)','y = 3x + 5','y - 2 = 3(x - 5)'],0,
    'Titik-gradien: y - y1 = m(x - x1).',
    'Point-gradient form: y - y1 = m(x - x1).'),

  q(6,'Gradien garis yang melalui (1,2) dan (3,8) adalah:','Gradient of line through (1,2) and (3,8) is:',
    ['2','3','4','5'],1,
    'm = (y2-y1)/(x2-x1) = (8-2)/(3-1) = 6/2 = 3.',
    'm = (y2-y1)/(x2-x1) = (8-2)/(3-1) = 3.'),

  q(7,'Gradien garis 2y = 6x - 4 adalah:','Gradient of line 2y = 6x - 4 is:',
    ['6','3','-4','1/3'],1,
    'Bagi kedua sisi dengan 2: y = 3x - 2, jadi m = 3.',
    'Divide both sides by 2: y = 3x - 2, so m = 3.'),

  q(8,'Gradien garis 5x + y = 10 adalah:','Gradient of line 5x + y = 10 is:',
    ['5','-5','10','1'],1,
    'y = -5x + 10, jadi m = -5.',
    'y = -5x + 10, so m = -5.'),

  q(9,'Gradien garis horizontal (sejajar sumbu-X) adalah:','Gradient of a horizontal line (parallel to X-axis) is:',
    ['0','1','Tidak terdefinisi','-1'],0,
    'Garis horizontal tidak naik/turun, jadi m = 0.',
    'Horizontal line does not rise/fall, so m = 0.'),

  q(10,'Gradien garis vertikal (sejajar sumbu-Y) adalah:','Gradient of a vertical line (parallel to Y-axis) is:',
    ['0','1','Tidak terdefinisi','-1'],2,
    'Garis vertikal tidak memiliki gradien (pembagian dengan nol).',
    'Vertical line has no defined gradient (division by zero).'),

  q(11,'Titik tengah antara (2,3) dan (6,7) adalah:','Midpoint between (2,3) and (6,7) is:',
    ['(4,5)','(3,2)','(5,4)','(8,10)'],0,
    '((2+6)/2, (3+7)/2) = (4,5).',
    '((2+6)/2, (3+7)/2) = (4,5).'),

  q(12,'Jarak antara titik (1,1) dan (4,5) adalah:','Distance between points (1,1) and (4,5) is:',
    ['5','sqrt(7)','sqrt(25)','7'],0,
    'd = sqrt((4-1)^2 + (5-1)^2) = sqrt(9+16) = sqrt(25) = 5.',
    'd = sqrt((4-1)^2 + (5-1)^2) = sqrt(25) = 5.'),

  q(13,'Garis melalui (-2,4) dan (3,-6). Gradiennya:','Line through (-2,4) and (3,-6). Gradient:',
    ['-2','2','1/2','-1/2'],0,
    'm = (-6-4)/(3-(-2)) = -10/5 = -2.',
    'm = (-6-4)/(3-(-2)) = -2.'),

  q(14,'Dua garis dengan gradien sama adalah:','Two lines with the same gradient are:',
    ['Sejajar','Tegak lurus','Berhimpit','Berpotongan di titik origin'],0,
    'Gradien sama --> garis sejajar.',
    'Same gradient --> parallel lines.'),

  q(15,'Gradien garis yang tegak lurus terhadap y = 2x + 1 adalah:','Gradient of a line perpendicular to y = 2x + 1 is:',
    ['1/2','-1/2','2','-2'],1,
    'Untuk tegak lurus: m1 x m2 = -1. 2 x m2 = -1, maka m2 = -1/2.',
    'Perpendicular condition: m1 x m2 = -1. 2 x m2 = -1, so m2 = -1/2.'),

  q(16,'Garis y = -3x + 5 dan y = -3x - 2 adalah:','Lines y = -3x + 5 and y = -3x - 2 are:',
    ['Sejajar','Tegak lurus','Berhimpit','Berpotongan'],0,
    'Gradien sama (m=-3), jadi sejajar.',
    'Same gradient (m=-3), so parallel.'),

  q(17,'Garis y = 1/2 x + 3 dan y = -2x - 1 adalah:','Lines y = 1/2 x + 3 and y = -2x - 1 are:',
    ['Sejajar','Tegak lurus','Berhimpit','Berpotongan di (0,-1)'],1,
    '(1/2) x (-2) = -1, jadi tegak lurus.',
    '(1/2) x (-2) = -1, so perpendicular.'),

  q(18,'Gradien garis yang sejajar dengan y = -3/4 x + 2 adalah:','Gradient of a line parallel to y = -3/4 x + 2 is:',
    ['3/4','-3/4','4/3','-4/3'],1,
    'Garis sejajar --> gradien sama = -3/4.',
    'Parallel lines --> same gradient = -3/4.'),

  q(19,'Persamaan garis melalui (0,-4) sejajar y = 2x + 1 adalah:','Equation of line through (0,-4) parallel to y = 2x + 1 is:',
    ['y = 2x - 4','y = 2x + 4','y = -2x - 4','y = 4x + 2'],0,
    'Sejajar --> m=2. Melalui (0,-4) --> y = 2x - 4.',
    'Parallel --> m=2. Through (0,-4) --> y = 2x - 4.'),

  q(20,'Persamaan garis melalui (1,-2) tegak lurus y = -x + 5 adalah:','Equation of line through (1,-2) perpendicular to y = -x + 5 is:',
    ['y + 2 = 1(x - 1)','y - 2 = -1(x - 1)','y + 2 = -1(x - 1)','y + 2 = -x + 1'],2,
    'm1 = -1, jadi m2 = 1. y + 2 = 1(x-1).',
    'm1 = -1, so m2 = 1. y + 2 = 1(x-1).'),
];

const ref = db.collection('quizzes').doc();
await ref.set({
  title: 'G8-02 Linear Graph',
  classId: CLASS_ID,
  topicId: TOPIC_ID,
  subtopicId: SUB_TOPIC,
  status: 'Published',
  createdAt: new Date(),
  updatedAt: new Date(),
  questions,
});

console.log('Created quiz:', ref.id);
console.log('Questions:', questions.length);
