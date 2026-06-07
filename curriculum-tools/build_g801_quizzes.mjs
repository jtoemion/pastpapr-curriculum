import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: cert('/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json') });
const db = getFirestore();

const CLASS_ID = 'rKLckFly8YRbdHrAnu36';
const TOPIC_ID = 'I55dtGOl33ExXWG9jb40';

const subtopicIds = {
  'G8-01.1': 'ZHztr4jluusWHELCPTyV',
  'G8-01.2': 'J7mOpBNWF7nQ54xvUMSd',
};

function makeQ(id, id_q, en_q, opts, ans, id_exp, en_exp, image = '') {
  return { id, id_q, en_q, image, options: opts, ans, id_exp, en_exp };
}

// ============================================================
// G8-01.1 — Integers, Powers and Roots
// ============================================================
const g8011Q = [
  makeQ(1,'Hitunglah: $-7 + 12 = $','Calculate: $-7 + 12 = $',['$-19$','$-5$','$5$','$19$'],2,'$-7 + 12 = 5$.','$-7 + 12 = 5$.'),
  makeQ(2,'Hasil dari $-15 - (-8)$ adalah:','The result of $-15 - (-8)$ is:',['$-23$','$-7$','$7$','$23$'],1,'$-15 - (-8) = -15 + 8 = -7$.','$-15 - (-8) = -15 + 8 = -7$.'),
  makeQ(3,'$-4 \\times (-6) = $','$-4 \\times (-6) = $',['$-24$','$-10$','$10$','$24$'],3,'$-4 \\times (-6) = 24$. Negatif × negatif = positif.','$-4 \\times (-6) = 24$. Negative × negative = positive.'),
  makeQ(4,'$-36 \\div 9 = $','$-36 \\div 9 = $',['$-4$','$-9$','$4$','$9$'],0,'$-36 \\div 9 = -4$.','$-36 \\div 9 = -4$.'),
  makeQ(5,'Bilangan bulat positif yang terkecil adalah:','The smallest positive integer is:',['$0$','$1$','$2$','$-1$'],1,'Bilangan bulat positif dimulai dari $1$.','Positive integers start from $1$.'),
  makeQ(6,'Hitung: $|{-9}| = $','Calculate: $|{-9}| = $',['$9$','$-9$','$0$','$\\pm 9$'],0,'Nilai absolut mengubah negatif menjadi positif: $|-9| = 9$.','Absolute value converts negative to positive: $|-9| = 9$.'),
  makeQ(7,'$2^3 = $','$2^3 = $',['$5$','$6$','$8$','$16$'],2,'$2^3 = 2 \\times 2 \\times 2 = 8$.','$2^3 = 2 \\times 2 \\times 2 = 8$.'),
  makeQ(8,'$5^2 \\times 5^3 = $','$5^2 \\times 5^3 = $',['$5^6$','$5^5$','$5 \\times 10$','$25 \\times 125$'],0,'Basis sama → jumlahkan eksponen: $5^{2+3} = 5^6$.','Same bases → add exponents: $5^{2+3} = 5^6$.'),
  makeQ(9,'$3^0 = $','$3^0 = $',['$0$','$1$','$3$','$\\frac{1}{3}$'],1,'Bilangan apa pun (非零) dipangkatkan 0 sama dengan 1.','Any non-zero number to the power of 0 equals 1.'),
  makeQ(10,'$\\sqrt{144} = $','$\\sqrt{144} = $',['$11$','$12$','$13$','$14$'],1,'$12 \\times 12 = 144$, jadi $\\sqrt{144} = 12$.','$12 \\times 12 = 144$, so $\\sqrt{144} = 12$.'),
  makeQ(11,'$\\sqrt{81} + \\sqrt{49} = $','$\\sqrt{81} + \\sqrt{49} = $',['$9$','$16$','$130$','$18$'],1,'$\\sqrt{81} = 9$, $\\sqrt{49} = 7$, lalu $9+7=16$.','$\\sqrt{81} = 9$, $\\sqrt{49} = 7$, then $9+7=16$.'),
  makeQ(12,'$(-2)^4 = $','$(-2)^4 = $',['$-16$','$-8$','$8$','$16$'],3,'$(-2)^4 = (-2)(-2)(-2)(-2) = 16$. Eksponen genap → positif.','$(-2)^4 = (-2)(-2)(-2)(-2) = 16$. Even exponent → positive.'),
  makeQ(13,'$-2^4 = $','$-2^4 = $',['$16$','$-16$','$8$','$-8$'],1,'$-2^4 = -(2^4) = -16$. Tanda negatif di luar pangkat.','$-2^4 = -(2^4) = -16$. Negative sign is outside the exponent.'),
  makeQ(14,'$\\sqrt{50}$ disederhanakan menjadi:','$\\sqrt{50}$ simplified to:',['$5\\sqrt{2}$','$2\\sqrt{5}$','$25\\sqrt{2}$','$10\\sqrt{5}$'],0,'$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$.','$\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$.'),
  makeQ(15,'$(3^2)^3 = $','$(3^2)^3 = $',['$3^5$','$3^6$','$3^8$','$9^6$'],1,'$(a^m)^n = a^{m \\times n}$, jadi $(3^2)^3 = 3^{2 \\times 3} = 3^6$.','$(a^m)^n = a^{m \\times n}$, so $(3^2)^3 = 3^{2 \\times 3} = 3^6$.'),
  makeQ(16,'Hasil dari $\\frac{2^6}{2^2}$ adalah:','Result of $\\frac{2^6}{2^2}$ is:',['$2^3$','$2^4$','$2^8$','$4$'],1,'Basis sama → kurangi eksponen: $2^{6-2} = 2^4$.','Same bases → subtract exponents: $2^{6-2} = 2^4$.'),
  makeQ(17,'Jika $x = -3$, maka $x^2 = $','If $x = -3$, then $x^2 = $',['$-9$','$9$','$6$','$-6$'],1,'$(-3)^2 = (-3)(-3) = 9$.','$(-3)^2 = (-3)(-3) = 9$.'),
  makeQ(18,'Bilangan terkecil dari $-5, -12, -3, -8$ adalah:','The smallest number among $-5, -12, -3, -8$ is:',['$-5$','$-12$','$-3$','$-8$'],1,'Semakin kiri di garis bilangan, semakin kecil. $-12$ paling kiri.','The further left on a number line, the smaller. $-12$ is furthest left.'),
  makeQ(19,'$\\sqrt[3]{27} = $','$\\sqrt[3]{27} = $',['$2$','$3$','$9$','$27$'],1,'Akar kubik: $3 \\times 3 \\times 3 = 27$, jadi $\\sqrt[3]{27} = 3$.','Cube root: $3 \\times 3 \\times 3 = 27$, so $\\sqrt[3]{27} = 3$.'),
  makeQ(20,'$4^{3/2} = $','$4^{3/2} = $',['$2$','$4$','$8$','$16$'],2,'$4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$.','$4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$.'),
];

// ============================================================
// G8-01.2 — Sequences and Functions
// ============================================================
const g8012Q = [
  makeQ(1,'Barisan: $2, 5, 8, 11, 14, \\dots$ punya pola:','Sequence: $2, 5, 8, 11, 14, \\dots$ follows the pattern:',['Tambah 3','Tambah 2','Kurangi 3','Kalikan 2'],0,'Selisih: $5-2=3, 8-5=3, 11-8=3$.','Difference: $5-2=3, 8-5=3, 11-8=3$.'),
  makeQ(2,'Suku ke-10 dari barisan $3, 7, 11, 15, \\dots$ adalah:','The 10th term of the sequence $3, 7, 11, 15, \\dots$ is:',['$35$','$39$','$43$','$47$'],1,'$a_n = 3 + (n-1) \\times 4$, $a_{10} = 3 + 9 \\times 4 = 39$.','$a_n = 3 + (n-1) \\times 4$, $a_{10} = 3 + 9 \\times 4 = 39$.'),
  makeQ(3,'Barisan geometri: $2, 6, 18, 54, \\dots$ rasio nya:','Geometric sequence: $2, 6, 18, 54, \\dots$ has ratio:',['$2$','$3$','$4$','$6$'],1,'$6 \\div 2 = 3, 18 \\div 6 = 3, 54 \\div 18 = 3$.','$6 \\div 2 = 3, 18 \\div 6 = 3, 54 \\div 18 = 3$.'),
  makeQ(4,'Suku ke-5 dari barisan geometri $5, 15, 45, \\dots$ adalah:','The 5th term of $5, 15, 45, \\dots$ is:',['$135$','$225$','$405$','$1215$'],2,'$r = 3$, $a_5 = 5 \\times 3^4 = 5 \\times 81 = 405$.','$r = 3$, $a_5 = 5 \\times 3^4 = 5 \\times 81 = 405$.'),
  makeQ(5,'Jika $f(x) = 2x + 3$, maka $f(4) = $','If $f(x) = 2x + 3$, then $f(4) = $',['$5$','$8$','$11$','$14$'],2,'$f(4) = 2(4) + 3 = 8 + 3 = 11$.','$f(4) = 2(4) + 3 = 8 + 3 = 11$.'),
  makeQ(6,'Domain dari $f(x) = \\sqrt{x}$ adalah:','Domain of $f(x) = \\sqrt{x}$ is:',['$x \\geq 0$','$x > 0$','$x \\in \\mathbb{R}$','$x \\leq 0$'],0,'Akar kuadrat hanya terdefinisi untuk bilangan non-negatif.','Square root only defined for non-negative numbers.'),
  makeQ(7,'Jika $g(x) = x^2 - 4$, maka $g(-3) = $','If $g(x) = x^2 - 4$, then $g(-3) = $',['$5$','$9$','$13$','$-5$'],0,'$g(-3) = (-3)^2 - 4 = 9 - 4 = 5$.','$g(-3) = (-3)^2 - 4 = 9 - 4 = 5$.'),
  makeQ(8,'Grafik $y = 2x + 1$ memotong sumbu-Y di titik:','The graph of $y = 2x + 1$ cuts the Y-axis at:',['$(0,1)$','$(1,0)$','$(0,2)$','$(2,0)$'],0,'Saat $x=0$, $y = 2(0) + 1 = 1$. Titik $(0,1)$.','When $x=0$, $y = 2(0) + 1 = 1$. Point $(0,1)$.'),
  makeQ(9,'Gradien garis $3x + 2y = 6$ adalah:','The gradient of the line $3x + 2y = 6$ is:',['$\\frac{3}{2}$','$-\\frac{3}{2}$','$\\frac{2}{3}$','$-\\frac{2}{3}$'],1,'$2y = -3x + 6 \\Rightarrow y = -\\frac{3}{2}x + 3$. Gradien $= -\\frac{3}{2}$.','$2y = -3x + 6 \\Rightarrow y = -\\frac{3}{2}x + 3$. Gradient $= -\\frac{3}{2}$.'),
  makeQ(10,'Fungsi $f(x) = 3x - 7$ adalah fungsi:','The function $f(x) = 3x - 7$ is a:',['Konstanta','Linear','Kuadrat','Eksponensial'],1,'Bentuk $f(x) = mx + c$ adalah fungsi linear.','Form $f(x) = mx + c$ is a linear function.'),
  makeQ(11,'Urutkan: $3^{-1}, 3^0, 3^1, 3^2$ dari kecil ke besar:','Arrange in ascending order: $3^{-1}, 3^0, 3^1, 3^2$:',['$3^{-1}, 3^0, 3^1, 3^2$','$3^2, 3^1, 3^0, 3^{-1}$','$3^0, 3^{-1}, 3^1, 3^2$','$3^{-1}, 3^1, 3^0, 3^2$'],0,'$3^{-1}=\\frac{1}{3}, 3^0=1, 3^1=3, 3^2=9$. Urutan: $\\frac{1}{3}, 1, 3, 9$.','$3^{-1}=\\frac{1}{3}, 3^0=1, 3^1=3, 3^2=9$. Order: $\\frac{1}{3}, 1, 3, 9$.'),
  makeQ(12,'Barisan aritmetika: $a=5, b=-2$. Suku ke-8:','Arithmetic sequence: $a=5, b=-2$. 8th term:',['$-11$','$-9$','$-7$','$-5$'],1,'$a_n = a + (n-1)b = 5 + 7(-2) = 5 - 14 = -9$.','$a_n = a + (n-1)b = 5 + 7(-2) = 5 - 14 = -9$.'),
  makeQ(13,'Jumlah 10 suku pertama deret $2 + 5 + 8 + 11 + \\dots$ adalah:','Sum of first 10 terms of series $2 + 5 + 8 + 11 + \\dots$ is:',['$155$','$165$','$175$','$185$'],0,'$a=2, b=3, n=10$. $S_n = \\frac{n}{2}(2a+(n-1)b) = 5(4+27) = 5(31) = 155$.','$a=2, b=3, n=10$. $S_n = 5(4+27) = 155$.'),
  makeQ(14,'Jika $f(x) = \\frac{1}{x}$, maka $f(2) = $','If $f(x) = \\frac{1}{x}$, then $f(2) = $',['$2$','$\\frac{1}{2}$','$1$','$-2$'],1,'$f(2) = \\frac{1}{2}$.','$f(2) = \\frac{1}{2}$.'),
  makeQ(15,'Persamaan garis melalui $(2,3)$ dengan gradien $4$ adalah:','Equation of line through $(2,3)$ with gradient $4$ is:',['$y - 3 = 4(x - 2)$','$y + 3 = 4(x + 2)$','$y = 4x + 3$','$y = 4x - 5$'],0,'Gunakan bentuk titik-gradien: $y - y_1 = m(x - x_1)$.','Use point-gradient form: $y - y_1 = m(x - x_1)$.'),
  makeQ(16,'Garis $y = 3x - 5$ dan $y = 3x + 1$ adalah:','Lines $y = 3x - 5$ and $y = 3x + 1$ are:',['Sejajar','Tegak lurus','Berpotongan','Berhimpit'],0,'Gradien sama ($m=3$), jadi sejajar.','Same gradient ($m=3$), so parallel.'),
  makeQ(17,'Barisan geometri: $a=4, r=\\frac{1}{2}$. Suku ke-4:','Geometric sequence: $a=4, r=\\frac{1}{2}$. 4th term:',['$\\frac{1}{2}$','$1$','$2$','$8$'],0,'$a_4 = 4 \\times (\\frac{1}{2})^3 = 4 \\times \\frac{1}{8} = \\frac{1}{2}$.','$a_4 = 4 \\times (\\frac{1}{2})^3 = \\frac{1}{2}$.'),
  makeQ(18,'$f(x) = x^2$. Jika $f(a) = 16$, maka $a = $','$f(x) = x^2$. If $f(a) = 16$, then $a = $',['$2$','$4$','$\\pm 4$','$\\pm 2$'],2,'$a^2 = 16 \\Rightarrow a = \\pm 4$.','$a^2 = 16 \\Rightarrow a = \\pm 4$.'),
  makeQ(19,'Barisan: $100, 95, 90, 85, \\dots$ adalah aritmetika dengan $b=$','Sequence: $100, 95, 90, 85, \\dots$ is arithmetic with $b=$',['$5$','$-5$','$10$','$-10$'],1,'Selisih: $95-100=-5$.','Difference: $95-100=-5$.'),
  makeQ(20,'Invers dari $f(x) = 2x + 6$ adalah:','Inverse of $f(x) = 2x + 6$ is:',['$f^{-1}(x) = \\frac{x-6}{2}$','$f^{-1}(x) = \\frac{x+6}{2}$','$f^{-1}(x) = 2x - 6$','$f^{-1}(x) = \\frac{6-x}{2}$'],0,'$y = 2x + 6 \\Rightarrow x = \\frac{y-6}{2}$, jadi $f^{-1}(x) = \\frac{x-6}{2}$.','$y = 2x + 6 \\Rightarrow x = \\frac{y-6}{2}$, so $f^{-1}(x) = \\frac{x-6}{2}$.'),
];

// ============================================================
// G8-01.3 — Algebraic Representation
// ============================================================
const g8013Q = [
  makeQ(1,'Sederhanakan: $3x + 5x = $','Simplify: $3x + 5x = $',['$8x$','$8x^2$','$15x$','$15x^2$'],0,'Koefisien dijumlahkan: $3+5=8$.','Coefficients added: $3+5=8$.'),
  makeQ(2,'$4a \\times 3b = $','$4a \\times 3b = $',['$12ab$','$7ab$','$12a+b$','$7a+4b$'],0,'$4 \\times 3 = 12$, $a \\times b = ab$.','$4 \\times 3 = 12$, $a \\times b = ab$.'),
  makeQ(3,'Sederhanakan: $7x - 3x + 2y - y$','Simplify: $7x - 3x + 2y - y$',['$4x + y$','$4x + 3y$','$10x + y$','$10x + 3y$'],0,'$7x-3x=4x$, $2y-y=y$.','$7x-3x=4x$, $2y-y=y$.'),
  makeQ(4,'$(x+3)(x-2) = $','$(x+3)(x-2) = $',['$x^2 + x - 6$','$x^2 + 5x - 6$','$x^2 - 6$','$x^2 + x + 6$'],0,'$x^2 - 2x + 3x - 6 = x^2 + x - 6$.','$x^2 - 2x + 3x - 6 = x^2 + x - 6$.'),
  makeQ(5,'Faktorkan: $x^2 + 5x + 6$','Factorize: $x^2 + 5x + 6$',['$(x+2)(x+3)$','$(x+1)(x+6)$','$(x-2)(x-3)$','$(x+6)(x-1)$'],0,'Cari dua bilangan: hasil kali $6$, jumlah $5$ → $2 \\times 3 = 6, 2+3=5$.','Find two numbers with product $6$, sum $5$: $2 \\times 3 = 6, 2+3=5$.'),
  makeQ(6,'$2(3x - 4) = $','$2(3x - 4) = $',['$6x - 8$','$5x - 8$','$6x - 4$','$5x - 4$'],0,'Distribusi: $2 \\times 3x - 2 \\times 4 = 6x - 8$.','Distribute: $2 \\times 3x - 2 \\times 4 = 6x - 8$.'),
  makeQ(7,'Jika $2x + 7 = 15$, maka $x = $','If $2x + 7 = 15$, then $x = $',['$4$','$5$','$6$','$8$'],0,'$2x = 15 - 7 = 8 \\Rightarrow x = 4$.','$2x = 15 - 7 = 8 \\Rightarrow x = 4$.'),
  makeQ(8,'Faktorkan: $x^2 - 9$','Factorize: $x^2 - 9$',['$(x-3)(x+3)$','$(x-9)(x+1)$','$(x-3)^2$','$(x+3)^2$'],0,'Selisih kuadrat: $a^2 - b^2 = (a-b)(a+b)$. $x^2 - 9 = (x-3)(x+3)$.','Difference of squares: $a^2 - b^2 = (a-b)(a+b)$. $x^2 - 9 = (x-3)(x+3)$.'),
  makeQ(9,'$5x^2y \\div xy = $','$5x^2y \\div xy = $',['$5x$','$5y$','$5xy$','$\\frac{5x}{y}$'],0,'$\\frac{5x^2y}{xy} = 5x$.','$\\frac{5x^2y}{xy} = 5x$.'),
  makeQ(10,'$(2x+1)^2 = $','$(2x+1)^2 = $',['$4x^2 + 4x + 1$','$4x^2 + 2x + 1$','$2x^2 + 4x + 1$','$4x^2 + 4x - 1$'],0,'$(a+b)^2 = a^2 + 2ab + b^2 = 4x^2 + 4x + 1$.','$(a+b)^2 = a^2 + 2ab + b^2 = 4x^2 + 4x + 1$.'),
  makeQ(11,'Sederhanakan: $\\frac{4x}{8} = $','Simplify: $\\frac{4x}{8} = $',['$\\frac{x}{2}$','$2x$','$4x$','$\\frac{4}{x}$'],0,'$\\frac{4x}{8} = \\frac{x}{2}$.','$\\frac{4x}{8} = \\frac{x}{2}$.'),
  makeQ(12,'$3(x-2) - 2(x+1) = $','$3(x-2) - 2(x+1) = $',['$x - 8$','$x - 4$','$5x - 8$','$5x - 4$'],0,'$3x - 6 - 2x - 2 = x - 8$.','$3x - 6 - 2x - 2 = x - 8$.'),
  makeQ(13,'Faktorkan: $2x^2 + 5x + 3$','Factorize: $2x^2 + 5x + 3$',['$(2x+1)(x+3)$','$(2x+3)(x+1)$','$(x+1)(2x+3)$','$(2x-1)(x-3)$'],1,'$(2x+3)(x+1) = 2x^2 + 2x + 3x + 3 = 2x^2 + 5x + 3$.','$(2x+3)(x+1) = 2x^2 + 2x + 3x + 3 = 2x^2 + 5x + 3$.'),
  makeQ(14,'Jika $x = -2$, hitung $3x^2 - 2x + 1 = $','If $x = -2$, calculate $3x^2 - 2x + 1 = $',['$9$','$13$','$17$','$21$'],2,'$3(4) - 2(-2) + 1 = 12 + 4 + 1 = 17$.','$3(4) - 2(-2) + 1 = 12 + 4 + 1 = 17$.'),
  makeQ(15,'$x^2 \\times x^4 = $','$x^2 \\times x^4 = $',['$x^6$','$x^8$','$2x^6$','$x^2 + x^4$'],0,'Basis sama → jumlahkan eksponen: $x^{2+4} = x^6$.','Same bases → add exponents: $x^{2+4} = x^6$.'),
  makeQ(16,'Faktorkan: $3x + 6$','Factorize: $3x + 6$',['$3(x+2)$','$3(x-2)$','$(3x+2)(x+3)$','$6(x+1)$'],0,'FPB: $3$. $3x + 6 = 3(x+2)$.','GCF: $3$. $3x + 6 = 3(x+2)$.'),
  makeQ(17,'Sederhanakan: $\\frac{x^2 - 4}{x - 2}$','Simplify: $\\frac{x^2 - 4}{x - 2}$',['$x - 2$','$x + 2$','$(x-2)^2$','$\\frac{x-2}{x+2}$'],1,'$\\frac{x^2 - 4}{x - 2} = \\frac{(x-2)(x+2)}{x-2} = x + 2$.','$\\frac{x^2 - 4}{x - 2} = \\frac{(x-2)(x+2)}{x-2} = x + 2$.'),
  makeQ(18,'$(x+5)(x-5) = $','$(x+5)(x-5) = $',['$x^2 - 25$','$x^2 + 25$','$x^2 - 10x - 25$','$x^2 + 10x + 25$'],0,'Selisih kuadrat: $(x)^2 - (5)^2 = x^2 - 25$.','Difference of squares: $(x)^2 - (5)^2 = x^2 - 25$.'),
  makeQ(19,'$4(2x - 3) + 3(x + 2) = $','$4(2x - 3) + 3(x + 2) = $',['$11x - 6$','$11x + 6$','$5x - 6$','$5x + 6$'],0,'$8x - 12 + 3x + 6 = 11x - 6$.','$8x - 12 + 3x + 6 = 11x - 6$.'),
  makeQ(20,'Jika $4x - 5 = 3x + 1$, maka $x = $','If $4x - 5 = 3x + 1$, then $x = $',['$4$','$5$','$6$','$7$'],2,'$4x - 3x = 1 + 5 \\Rightarrow x = 6$.','$4x - 3x = 1 + 5 \\Rightarrow x = 6$.'),
];

// Check if G8-01.3 subtopic exists, if not create it
let sub3Id = 'f8Ww9k1234567890abcdef';
const sub3Check = await db.collection('classworkSubtopics').doc(sub3Id).get();
if (!sub3Check.exists) {
  const newSub3 = await db.collection('classworkSubtopics').add({
    title: 'G8-01.3 Algebraic Representation',
    topicId: TOPIC_ID,
    classId: CLASS_ID,
    type: 'Subject Matter',
    status: 'Posted',
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  sub3Id = newSub3.id;
  console.log('Created subtopic G8-01.3:', sub3Id);
} else {
  console.log('G8-01.3 subtopic exists:', sub3Id);
}

const quizzes = [
  { title: 'G8-01.1 Integers, Powers and Roots', subtopicId: subtopicIds['G8-01.1'], questions: g8011Q },
  { title: 'G8-01.2 Sequences and Functions', subtopicId: subtopicIds['G8-01.2'], questions: g8012Q },
  { title: 'G8-01.3 Algebraic Representation', subtopicId: sub3Id, questions: g8013Q },
];

const batch = db.batch();
quizzes.forEach((q) => {
  const ref = db.collection('quizzes').doc();
  batch.set(ref, {
    title: q.title,
    classId: CLASS_ID,
    topicId: TOPIC_ID,
    subtopicId: q.subtopicId,
    status: 'Published',
    createdAt: new Date(),
    updatedAt: new Date(),
    questions: q.questions,
  });
  console.log('Queued:', q.title, '→', ref.id);
});

await batch.commit();
console.log('\nDone. 3 quizzes created, each 20 questions.');
console.log('Subtopic IDs:');
quizzes.forEach(q => console.log(' ', q.title.split(' — ')[0], '→', q.subtopicId));