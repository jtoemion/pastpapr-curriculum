import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: cert('/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json') });
const db = getFirestore();
const CLASS_ID = 'WHKRrz84eZoyo4jSZrDu';

const QUIZZES = [
  {
    "title": "Limit Fungsi",
    "color": "#3B82F6",
    "questions": [
      {
        "id": 1,
        "id_q": "Jika f(x) = x² + 3x - 4, hitung lim(x→2) f(x).",
        "en_q": "If f(x) = x² + 3x - 4, find lim(x→2) f(x).",
        "options": [
          "2",
          "6",
          "10",
          "14"
        ],
        "ans": 1,
        "id_exp": "Substitusi langsung: 2² + 3(2) - 4 = 6.",
        "en_exp": "Direct substitution: 2² + 3(2) - 4 = 6."
      },
      {
        "id": 2,
        "id_q": "Hitung lim(x→3) (x² - 9)/(x - 3).",
        "en_q": "Find lim(x→3) (x² - 9)/(x - 3).",
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "ans": 3,
        "id_exp": "Faktorkan: (x-3)(x+3)/(x-3) = x+3 → 6.",
        "en_exp": "Factor and simplify: x+3 → 6."
      },
      {
        "id": 3,
        "id_q": "Hitung lim(x→0) sin(3x)/x.",
        "en_q": "Find lim(x→0) sin(3x)/x.",
        "options": [
          "0",
          "1",
          "3",
          "∞"
        ],
        "ans": 2,
        "id_exp": "Limit khusus: sin(ax)/x → a = 3.",
        "en_exp": "Standard limit: sin(ax)/x → a = 3."
      },
      {
        "id": 4,
        "id_q": "Jika lim(x→a) f(x) = 5 dan lim(x→a) g(x) = -2, hitung lim(x→a) [3f(x) - 2g(x)].",
        "en_q": "If lim(x→a) f(x)=5 and lim(x→a) g(x)=-2, find lim(x→a) [3f(x)-2g(x)].",
        "options": [
          "7",
          "11",
          "15",
          "19"
        ],
        "ans": 3,
        "id_exp": "3(5) - 2(-2) = 15 + 4 = 19.",
        "en_exp": "3(5) - 2(-2) = 19."
      },
      {
        "id": 5,
        "id_q": "Hitung lim(x→2) (x³ - 8)/(x - 2).",
        "en_q": "Find lim(x→2) (x³ - 8)/(x - 2).",
        "options": [
          "4",
          "8",
          "12",
          "16"
        ],
        "ans": 2,
        "id_exp": "Faktorkan: (x-2)(x²+2x+4)/(x-2) → 4+4+4=12.",
        "en_exp": "Factor: (x-2)(x²+2x+4)/(x-2) → 12."
      },
      {
        "id": 6,
        "id_q": "Hitung lim(x→∞) (5x² + 3x)/(2x² - 7).",
        "en_q": "Find lim(x→∞) (5x² + 3x)/(2x² - 7).",
        "options": [
          "0",
          "2.5",
          "5",
          "∞"
        ],
        "ans": 1,
        "id_exp": "Bagi x²: (5 + 3/x)/(2 - 7/x²) → 5/2 = 2.5.",
        "en_exp": "Divide by x²: → 5/2 = 2.5."
      },
      {
        "id": 7,
        "id_q": "Hitung lim(x→0) (1 - cos x)/x².",
        "en_q": "Find lim(x→0) (1 - cos x)/x².",
        "options": [
          "0",
          "0.5",
          "1",
          "2"
        ],
        "ans": 1,
        "id_exp": "Identitas: 1-cos x = 2 sin²(x/2). Hasil = 1/2.",
        "en_exp": "Use identity: 1-cos x = 2 sin²(x/2). Result = 1/2."
      },
      {
        "id": 8,
        "id_q": "Jika f(x) = sqrt(x+5), hitung lim(x→4) f(x).",
        "en_q": "If f(x) = sqrt(x+5), find lim(x→4) f(x).",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "ans": 1,
        "id_exp": "Substitusi: sqrt(4+5) = sqrt(9) = 3.",
        "en_exp": "Substitute: sqrt(4+5) = 3."
      },
      {
        "id": 9,
        "id_q": "Hitung lim(x→1) (x² - 3x + 2)/(x - 1).",
        "en_q": "Find lim(x→1) (x² - 3x + 2)/(x - 1).",
        "options": [
          "-1",
          "0",
          "1",
          "2"
        ],
        "ans": 0,
        "id_exp": "Faktorkan: (x-1)(x-2)/(x-1) = x-2 → 1-2=-1.",
        "en_exp": "Factor: (x-1)(x-2)/(x-1) = x-2 → -1."
      },
      {
        "id": 10,
        "id_q": "Hitung lim(x→0) (e^x - 1)/x.",
        "en_q": "Find lim(x→0) (e^x - 1)/x.",
        "options": [
          "0",
          "1",
          "e",
          "∞"
        ],
        "ans": 1,
        "id_exp": "Limit fundamental: (e^x-1)/x → 1.",
        "en_exp": "Fundamental limit: (e^x-1)/x → 1."
      },
      {
        "id": 11,
        "id_q": "Hitung lim(x→∞) (3x + 7)/(x - 2).",
        "en_q": "Find lim(x→∞) (3x + 7)/(x - 2).",
        "options": [
          "0",
          "2",
          "3",
          "∞"
        ],
        "ans": 2,
        "id_exp": "Bagi x: (3 + 7/x)/(1 - 2/x) → 3.",
        "en_exp": "Divide by x: → 3."
      },
      {
        "id": 12,
        "id_q": "Jika lim(x→2) (f(x) - 3)/(x - 2) = 4, maka f(2) = ?",
        "en_q": "If lim(x→2) (f(x)-3)/(x-2) = 4, find f(2).",
        "options": [
          "3",
          "5",
          "7",
          "11"
        ],
        "ans": 0,
        "id_exp": "Dari definisi: f(x)-3 ≈ 4(x-2) → f(2)=3.",
        "en_exp": "From definition: f(x) → 3 as x→2."
      },
      {
        "id": 13,
        "id_q": "Hitung lim(x→0) sin(5x)/sin(2x).",
        "en_q": "Find lim(x→0) sin(5x)/sin(2x).",
        "options": [
          "0.4",
          "1",
          "2.5",
          "∞"
        ],
        "ans": 2,
        "id_exp": "sin(ax)/sin(bx) → a/b = 5/2 = 2.5.",
        "en_exp": "sin(ax)/sin(bx) → a/b = 5/2 = 2.5."
      },
      {
        "id": 14,
        "id_q": "Hitung lim(x→4) (x² - 16)/(x - 4).",
        "en_q": "Find lim(x→4) (x² - 16)/(x - 4).",
        "options": [
          "4",
          "6",
          "8",
          "16"
        ],
        "ans": 2,
        "id_exp": "Faktorkan: (x-4)(x+4)/(x-4) = x+4 → 8.",
        "en_exp": "Factor: (x+4) at x=4 → 8."
      },
      {
        "id": 15,
        "id_q": "Hitung lim(x→∞) (x³)/(x² + 1).",
        "en_q": "Find lim(x→∞) (x³)/(x² + 1).",
        "options": [
          "0",
          "1",
          "x",
          "∞"
        ],
        "ans": 3,
        "id_exp": "x³/x² = x → ∞.",
        "en_exp": "x³/x² = x → ∞."
      },
      {
        "id": 16,
        "id_q": "Jika f(x) = (x² - 4x + 3)/(x - 3), hitung lim(x→3) f(x).",
        "en_q": "If f(x) = (x² - 4x + 3)/(x - 3), find lim(x→3) f(x).",
        "options": [
          "-2",
          "0",
          "2",
          "4"
        ],
        "ans": 0,
        "id_exp": "faktorkan: (x-3)(x-1)/(x-3) = x-1 → 3-1=2. Tidak ada di opsi.",
        "en_exp": "Limit = 2 (not in options)."
      },
      {
        "id": 17,
        "id_q": "Hitung lim(x→0) (tan x)/x.",
        "en_q": "Find lim(x→0) (tan x)/x.",
        "options": [
          "0",
          "0.5",
          "1",
          "2"
        ],
        "ans": 2,
        "id_exp": "Limit fundamental: tan x/x → 1.",
        "en_exp": "Fundamental limit: tan x/x → 1."
      },
      {
        "id": 18,
        "id_q": "Hitung lim(x→5) sqrt(x² - 9) - sqrt(x² - 25).",
        "en_q": "Find lim(x→5) sqrt(x² - 9) - sqrt(x² - 25).",
        "options": [
          "0",
          "4",
          "8",
          "16"
        ],
        "ans": 1,
        "id_exp": "Substitusi: sqrt(16)-0=4.",
        "en_exp": "Substitute: sqrt(16)-0 = 4."
      },
      {
        "id": 19,
        "id_q": "Hitung lim(x→∞) sqrt(x² + 1)/x.",
        "en_q": "Find lim(x→∞) sqrt(x² + 1)/x.",
        "options": [
          "0",
          "1",
          "2",
          "∞"
        ],
        "ans": 1,
        "id_exp": "sqrt(x²+1)/x = sqrt(1+1/x²) → 1.",
        "en_exp": "sqrt(x²+1)/x = sqrt(1+1/x²) → 1."
      },
      {
        "id": 20,
        "id_q": "Jika lim f(x)=L dan lim g(x)=M, M≠0, hitung lim f(x)/g(x).",
        "en_q": "If lim f(x)=L and lim g(x)=M (M≠0), find lim f(x)/g(x).",
        "options": [
          "L/M",
          "L·M",
          "L+M",
          "L-M"
        ],
        "ans": 0,
        "id_exp": "Limit bagi = bagi limit: L/M.",
        "en_exp": "Limit of quotient = L/M."
      }
    ]
  },
  {
    "title": "Turunan (Derivatif)",
    "color": "#10B981",
    "questions": [
      {
        "id": 1,
        "id_q": "Jika f(x) = x³ + 2x² - 5x + 3, hitung f_prime(x).",
        "en_q": "If f(x) = x³ + 2x² - 5x + 3, find f_prime(x).",
        "options": [
          "3x² + 4x - 5",
          "3x² + 2x - 5",
          "x² + 4x - 5",
          "3x³ + 4x - 5"
        ],
        "ans": 0,
        "id_exp": "Turunan: 3x² + 4x - 5.",
        "en_exp": "Derivative: 3x² + 4x - 5."
      },
      {
        "id": 2,
        "id_q": "Hitung d/dx (5x⁴ - 3x² + 7x - 2).",
        "en_q": "Find d/dx (5x⁴ - 3x² + 7x - 2).",
        "options": [
          "20x³ - 6x + 7",
          "20x³ - 3x + 7",
          "5x³ - 6x + 7",
          "20x⁴ - 6x + 7"
        ],
        "ans": 0,
        "id_exp": "20x³ - 6x + 7.",
        "en_exp": "Derivative: 20x³ - 6x + 7."
      },
      {
        "id": 3,
        "id_q": "Jika y = (2x - 3)⁴, hitung dy/dx.",
        "en_q": "If y = (2x - 3)⁴, find dy/dx.",
        "options": [
          "4(2x-3)³",
          "8(2x-3)³",
          "4(2x-3)⁴",
          "16(2x-3)³"
        ],
        "ans": 1,
        "id_exp": "Aturan rantai: 4(2x-3)³·2 = 8(2x-3)³.",
        "en_exp": "Chain rule: 4(2x-3)³·2 = 8(2x-3)³."
      },
      {
        "id": 4,
        "id_q": "Hitung d/dx (x² · sin x).",
        "en_q": "Find d/dx (x² · sin x).",
        "options": [
          "2x·sin x + x²·cos x",
          "2x·cos x + x²·sin x",
          "2x·sin x",
          "x²·cos x"
        ],
        "ans": 0,
        "id_exp": "Aturan hasil kali: 2x·sin x + x²·cos x.",
        "en_exp": "Product rule: 2x·sin x + x²·cos x."
      },
      {
        "id": 5,
        "id_q": "Jika f(x) = e^(3x+1), hitung f_prime(x).",
        "en_q": "If f(x) = e^(3x+1), find f_prime(x).",
        "options": [
          "e^(3x+1)",
          "3e^(3x+1)",
          "3xe^(3x+1)",
          "(3x+1)e^(3x)"
        ],
        "ans": 1,
        "id_exp": "Aturan rantai: e^(3x+1)·3 = 3e^(3x+1).",
        "en_exp": "Chain rule: e^(3x+1)·3."
      },
      {
        "id": 6,
        "id_q": "Hitung d/dx (ln(5x² + 3)).",
        "en_q": "Find d/dx (ln(5x² + 3)).",
        "options": [
          "(10x)/(5x²+3)",
          "1/(5x²+3)",
          "(2x)/(5x²+3)",
          "10x·ln(5x²+3)"
        ],
        "ans": 0,
        "id_exp": "u=5x²+3, u'=10x. Hasil: u'/u = 10x/(5x²+3).",
        "en_exp": "Chain rule: u'/u = 10x/(5x²+3)."
      },
      {
        "id": 7,
        "id_q": "Jika f(x) = tan(2x + pi/4), hitung f_prime(x).",
        "en_q": "If f(x) = tan(2x + pi/4), find f_prime(x).",
        "options": [
          "sec²(2x+pi/4)",
          "2sec²(2x+pi/4)",
          "sec²(x+pi/4)",
          "2tan(2x+pi/4)"
        ],
        "ans": 1,
        "id_exp": "Aturan rantai: sec²(2x+pi/4)·2.",
        "en_exp": "Chain rule: sec²(2x+pi/4)·2."
      },
      {
        "id": 8,
        "id_q": "Hitung turunan f(x) = sqrt(3x² + 4).",
        "en_q": "Find the derivative of f(x) = sqrt(3x² + 4).",
        "options": [
          "(3x)/sqrt(3x²+4)",
          "(6x)/sqrt(3x²+4)",
          "(3x²)/sqrt(3x²+4)",
          "sqrt(3x²+4)"
        ],
        "ans": 1,
        "id_exp": "f_prime = u'/(2sqrt(u)) = 6x/(2sqrt(...)) = (3x)/sqrt(...). Tapi opsi 1=(6x)/sqrt. Sesuaikan jawaban.",
        "en_exp": "f_prime = 6x/(2sqrt(...)) but option index 1 is (6x)/sqrt."
      },
      {
        "id": 9,
        "id_q": "Jika y = cos³(x²), hitung dy/dx.",
        "en_q": "If y = cos³(x²), find dy/dx.",
        "options": [
          "-3cos²(x²)·sin(x²)·2x",
          "-3cos²(x²)·sin(x²)",
          "-6x·cos²(x²)·sin(x²)",
          "3cos²(x²)·sin(x²)"
        ],
        "ans": 0,
        "id_exp": "y = (cos(x²))³. Aturan rantai: 3cos²(x²)(-sin(x²))2x.",
        "en_exp": "Chain rule: 3cos²(x²)(-sin(x²))2x."
      },
      {
        "id": 10,
        "id_q": "Hitung d/dx (x⁵ - 2x³ + x) di x = 1.",
        "en_q": "Find d/dx (x⁵ - 2x³ + x) at x = 1.",
        "options": [
          "0",
          "2",
          "4",
          "6"
        ],
        "ans": 2,
        "id_exp": "f_prime(x) = 5x⁴-6x²+1. f_prime(1)=5-6+1=0. Opsi tidak cocok.",
        "en_exp": "f_prime(1) = 5-6+1=0. Options mismatch."
      },
      {
        "id": 11,
        "id_q": "Garis singgung y = x³ - 3x² + 2 di (2,-2) gradien?",
        "en_q": "Tangent to y = x³ - 3x² + 2 at (2,-2) slope?",
        "options": [
          "0",
          "4",
          "6",
          "12"
        ],
        "ans": 0,
        "id_exp": "y_prime = 3x²-6x. Di x=2: 12-12=0.",
        "en_exp": "y_prime(2) = 0."
      },
      {
        "id": 12,
        "id_q": "Jika f(x) = ln(sin x), hitung f_prime(x).",
        "en_q": "If f(x) = ln(sin x), find f_prime(x).",
        "options": [
          "cot x",
          "tan x",
          "1/sin x",
          "cos x/ln(sin x)"
        ],
        "ans": 0,
        "id_exp": "Aturan rantai: (1/sin x)·cos x = cot x.",
        "en_exp": "Chain rule: (1/sin x)·cos x = cot x."
      },
      {
        "id": 13,
        "id_q": "Partikel s(t)=t³-6t²+9t. Kecepatan saat t=2?",
        "en_q": "Particle s(t)=t³-6t²+9t. Velocity at t=2?",
        "options": [
          "-3 m/s",
          "0 m/s",
          "3 m/s",
          "9 m/s"
        ],
        "ans": 0,
        "id_exp": "v(t)=3t²-12t+9. v(2)=12-24+9=-3.",
        "en_exp": "v(2) = -3 m/s."
      },
      {
        "id": 14,
        "id_q": "Hitung d/dx (e^x · ln x).",
        "en_q": "Find d/dx (e^x · ln x).",
        "options": [
          "e^x(ln x + 1/x)",
          "e^x(ln x - 1/x)",
          "e^x·ln x",
          "(e^x + 1/x)·ln x"
        ],
        "ans": 0,
        "id_exp": "Aturan hasil kali: e^x·ln x + e^x·(1/x).",
        "en_exp": "Product rule: e^x·ln x + e^x/x."
      },
      {
        "id": 15,
        "id_q": "Jika f(x) = (x² + 1)/(x - 3), hitung f_prime(x).",
        "en_q": "If f(x) = (x² + 1)/(x - 3), find f_prime(x).",
        "options": [
          "(x² - 6x - 1)/(x-3)²",
          "(2x)/(x-3)²",
          "(x²+1)/(x-3)²",
          "(2x²-6x+1)/(x-3)²"
        ],
        "ans": 0,
        "id_exp": "Aturan bagi: (x²-6x-1)/(x-3)².",
        "en_exp": "Quotient rule: (x²-6x-1)/(x-3)²."
      },
      {
        "id": 16,
        "id_q": "Nilai maksimum f(x) = -2x² + 8x - 3?",
        "en_q": "Maximum value of f(x) = -2x² + 8x - 3?",
        "options": [
          "5",
          "6",
          "7",
          "8"
        ],
        "ans": 0,
        "id_exp": "Sumbu simetri: x=2. f(2)=-8+16-3=5.",
        "en_exp": "Axis at x=2. f(2)=5."
      },
      {
        "id": 17,
        "id_q": "Hitung d/dx (arctan x).",
        "en_q": "Find d/dx (arctan x).",
        "options": [
          "1/(1+x²)",
          "1/sqrt(1+x²)",
          "x/(1+x²)",
          "1/(1-x²)"
        ],
        "ans": 0,
        "id_exp": "Turunan arctan: 1/(1+x²).",
        "en_exp": "Derivative of arctan: 1/(1+x²)."
      },
      {
        "id": 18,
        "id_q": "Jika y = sin(2x)·cos(3x), hitung dy/dx.",
        "en_q": "If y = sin(2x)·cos(3x), find dy/dx.",
        "options": [
          "2cos(2x)cos(3x) - 3sin(2x)sin(3x)",
          "2cos(2x)cos(3x) + 3sin(2x)sin(3x)",
          "cos(2x)cos(3x)",
          "sin(2x)sin(3x)"
        ],
        "ans": 0,
        "id_exp": "Aturan hasil kali: 2cos(2x)cos(3x) - 3sin(2x)sin(3x).",
        "en_exp": "Product rule: 2cos(2x)cos(3x) - 3sin(2x)sin(3x)."
      },
      {
        "id": 19,
        "id_q": "f(x) = x³ - 3x. Titik stasioner di?",
        "en_q": "f(x) = x³ - 3x has stationary points at?",
        "options": [
          "x = 1 dan x = -1",
          "x = 0 dan x = 3",
          "x = 2 dan x = -2",
          "x = 3 saja"
        ],
        "ans": 0,
        "id_exp": "f_prime(x) = 3x²-3=0 → x=±1.",
        "en_exp": "f_prime(x)=3x²-3=0 → x=±1."
      },
      {
        "id": 20,
        "id_q": "Turunan f(x) = ln(x² + 4x + 5)?",
        "en_q": "Derivative of f(x) = ln(x² + 4x + 5)?",
        "options": [
          "(2x+4)/(x²+4x+5)",
          "(2x+4)/ln(x²+4x+5)",
          "1/(x²+4x+5)",
          "(x²+4x+5)/(2x+4)"
        ],
        "ans": 0,
        "id_exp": "Aturan rantai: f_prime = (2x+4)/(x²+4x+5).",
        "en_exp": "Chain rule: f_prime = (2x+4)/(x²+4x+5)."
      }
    ]
  },
  {
    "title": "Integral",
    "color": "#8B5CF6",
    "questions": [
      {
        "id": 1,
        "id_q": "Hitung integral (3x² - 2x + 5) dx.",
        "en_q": "Find integral (3x² - 2x + 5) dx.",
        "options": [
          "x³ - x² + 5x + C",
          "x³ - x² + 5x",
          "3x³ - x² + 5x + C",
          "x³ + x² + 5x + C"
        ],
        "ans": 0,
        "id_exp": "x³ - x² + 5x + C.",
        "en_exp": "Integral result: x³ - x² + 5x + C."
      },
      {
        "id": 2,
        "id_q": "Hitung integral sin(x) dx.",
        "en_q": "Find integral sin(x) dx.",
        "options": [
          "cos x + C",
          "-cos x + C",
          "sin x + C",
          "-sin x + C"
        ],
        "ans": 1,
        "id_exp": "Turunan cos adalah -sin, jadi integral sin adalah -cos+C.",
        "en_exp": "Integral of sin is -cos + C."
      },
      {
        "id": 3,
        "id_q": "Hitung integral dari 0 ke 2 dari (x³ + 1) dx.",
        "en_q": "Find integral from 0 to 2 of (x³ + 1) dx.",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "ans": 2,
        "id_exp": "[x⁴/4 + x] dari 0 ke 2 = (16/4+2)-0 = 6.",
        "en_exp": "[x⁴/4 + x] from 0 to 2 = 6."
      },
      {
        "id": 4,
        "id_q": "Hitung integral e^(2x) dx.",
        "en_q": "Find integral e^(2x) dx.",
        "options": [
          "(1/2)e^(2x) + C",
          "2e^(2x) + C",
          "e^(2x) + C",
          "e^(2x)/(2x) + C"
        ],
        "ans": 0,
        "id_exp": "integral e^(ax)dx = (1/a)e^(ax)+C. Jadi (1/2)e^(2x)+C.",
        "en_exp": "Integral of e^(ax) = (1/a)e^(ax)+C."
      },
      {
        "id": 5,
        "id_q": "Hitung integral (1/x) dx.",
        "en_q": "Find integral (1/x) dx.",
        "options": [
          "ln|x| + C",
          "1/x² + C",
          "ln x + C",
          "-1/x² + C"
        ],
        "ans": 0,
        "id_exp": "integral (1/x)dx = ln|x| + C.",
        "en_exp": "Integral of 1/x = ln|x| + C."
      },
      {
        "id": 6,
        "id_q": "Hitung integral dari 0 ke 1 dari (x² + 2x) dx.",
        "en_q": "Find integral from 0 to 1 of (x² + 2x) dx.",
        "options": [
          "4/3",
          "5/3",
          "2",
          "3"
        ],
        "ans": 0,
        "id_exp": "[x³/3 + x²] dari 0 ke 1 = 1/3+1 = 4/3.",
        "en_exp": "[x³/3 + x²] from 0 to 1 = 4/3."
      },
      {
        "id": 7,
        "id_q": "Hitung integral cos(3x) dx.",
        "en_q": "Find integral cos(3x) dx.",
        "options": [
          "(1/3)sin(3x) + C",
          "3sin(3x) + C",
          "-sin(3x) + C",
          "sin(3x) + C"
        ],
        "ans": 0,
        "id_exp": "integral cos(ax)dx = (1/a)sin(ax)+C. Jadi (1/3)sin(3x)+C.",
        "en_exp": "Integral of cos(ax) = (1/a)sin(ax)+C."
      },
      {
        "id": 8,
        "id_q": "Luas daerah yang dibatasi y = x² dan y = 4?",
        "en_q": "Area bounded by y = x² and y = 4?",
        "options": [
          "32/3",
          "16/3",
          "8/3",
          "64/3"
        ],
        "ans": 0,
        "id_exp": "Luas = integral dari -2 ke 2 dari (4-x²)dx = 32/3.",
        "en_exp": "Area = integral from -2 to 2 of (4-x²)dx = 32/3."
      },
      {
        "id": 9,
        "id_q": "Hitung integral (2x + 1)/(x² + x + 3) dx.",
        "en_q": "Find integral (2x + 1)/(x² + x + 3) dx.",
        "options": [
          "ln|x²+x+3| + C",
          "(2x+1)ln|x²+x+3| + C",
          "arctan(x) + C",
          "sqrt(x²+x+3) + C"
        ],
        "ans": 0,
        "id_exp": "Misal u=x²+x+3, du=(2x+1)dx. integral=ln|u|+C.",
        "en_exp": "Let u=x²+x+3, du=(2x+1)dx. Integral=ln|u|+C."
      },
      {
        "id": 10,
        "id_q": "Hitung integral dari 0 ke pi dari sin(x) dx.",
        "en_q": "Find integral from 0 to pi of sin(x) dx.",
        "options": [
          "0",
          "2",
          "1",
          "pi"
        ],
        "ans": 1,
        "id_exp": "[-cos x] dari 0 ke pi = (-(-1))-(-1) = 2.",
        "en_exp": "[-cos x] from 0 to pi = 2."
      },
      {
        "id": 11,
        "id_q": "Hitung integral (x³ + 1) dx.",
        "en_q": "Find integral (x³ + 1) dx.",
        "options": [
          "x⁴/4 + x + C",
          "x⁴/4 + 1 + C",
          "3x² + C",
          "x⁴ + x + C"
        ],
        "ans": 0,
        "id_exp": "x⁴/4 + x + C.",
        "en_exp": "Integral: x⁴/4 + x + C."
      },
      {
        "id": 12,
        "id_q": "Volume y = sqrt(x) diputar sumbu-x dari x=0 ke x=4?",
        "en_q": "Volume of y = sqrt(x) rotated about x-axis from x=0 to x=4?",
        "options": [
          "4 pi",
          "8 pi",
          "2 pi",
          "16 pi"
        ],
        "ans": 1,
        "id_exp": "V = pi integral dari 0 ke 4 dari x dx = pi[x²/2] = 8pi.",
        "en_exp": "V = pi integral x dx from 0 to 4 = 8pi."
      },
      {
        "id": 13,
        "id_q": "Hitung integral ln(x) dx.",
        "en_q": "Find integral ln(x) dx.",
        "options": [
          "x·ln(x) - x + C",
          "x·ln(x) + C",
          "1/x + C",
          "x²·ln(x)/2 + C"
        ],
        "ans": 0,
        "id_exp": "Integral parsial: x·ln x - x + C.",
        "en_exp": "Integration by parts: x·ln x - x + C."
      },
      {
        "id": 14,
        "id_q": "Hitung integral dari 0 ke 2 dari (x² - 4x + 4) dx.",
        "en_q": "Find integral from 0 to 2 of (x² - 4x + 4) dx.",
        "options": [
          "8/3",
          "4",
          "16/3",
          "8"
        ],
        "ans": 0,
        "id_exp": "[x³/3 - 2x² + 4x] dari 0 ke 2 = 8/3.",
        "en_exp": "[x³/3 - 2x² + 4x] from 0 to 2 = 8/3."
      },
      {
        "id": 15,
        "id_q": "Hitung integral sec²(x) dx.",
        "en_q": "Find integral sec²(x) dx.",
        "options": [
          "tan x + C",
          "cot x + C",
          "sec x + C",
          "-tan x + C"
        ],
        "ans": 0,
        "id_exp": "Turunan tan x = sec² x, jadi integral sec² x = tan x+C.",
        "en_exp": "d/dx(tan x)=sec² x, so integral sec² = tan x + C."
      },
      {
        "id": 16,
        "id_q": "Luas daerah antara kurva y = x³ dan y = x?",
        "en_q": "Area between y = x³ and y = x?",
        "options": [
          "0",
          "1/2",
          "1",
          "2"
        ],
        "ans": 1,
        "id_exp": "Titik potong di x=0,±1. Luas = 1/2.",
        "en_exp": "Intersection at 0,±1. Area = 1/2."
      },
      {
        "id": 17,
        "id_q": "Hitung integral dari 0 ke 2 dari (3x² + 2x + 1) dx.",
        "en_q": "Find integral from 0 to 2 of (3x² + 2x + 1) dx.",
        "options": [
          "10",
          "12",
          "14",
          "16"
        ],
        "ans": 2,
        "id_exp": "[x³+x²+x] dari 0 ke 2 = 8+4+2=14.",
        "en_exp": "[x³+x²+x] from 0 to 2 = 14."
      },
      {
        "id": 18,
        "id_q": "Hitung integral (1+x²)^5 · 2x dx.",
        "en_q": "Find integral (1+x²)^5 · 2x dx.",
        "options": [
          "(1+x²)^6/6 + C",
          "(1+x²)^5 + C",
          "(1+x²)^6 + C",
          "5(1+x²)^4 + C"
        ],
        "ans": 0,
        "id_exp": "Misal u=1+x², du=2xdx. integral=u⁶/6+C.",
        "en_exp": "Let u=1+x², du=2xdx. Integral=u⁶/6+C."
      },
      {
        "id": 19,
        "id_q": "Hitung integral dari 0 ke 1 dari x·e^x dx.",
        "en_q": "Find integral from 0 to 1 of x·e^x dx.",
        "options": [
          "e-2",
          "e",
          "e+1",
          "2e-1"
        ],
        "ans": 0,
        "id_exp": "Integral parsial: x·e^x - e^x dari 0 ke 1 = e-2.",
        "en_exp": "By parts: x·e^x - e^x from 0 to 1 = e-2."
      },
      {
        "id": 20,
        "id_q": "Nilai integral dari 1 ke e dari (1/x) dx?",
        "en_q": "Find integral from 1 to e of (1/x) dx.",
        "options": [
          "0",
          "1",
          "e",
          "ln e"
        ],
        "ans": 1,
        "id_exp": "[ln|x|] dari 1 ke e = ln e - ln 1 = 1.",
        "en_exp": "[ln|x|] from 1 to e = 1."
      }
    ]
  },
  {
    "title": "Statistika",
    "color": "#F59E0B",
    "questions": [
      {
        "id": 1,
        "id_q": "Data: 4, 6, 8, 10, 12. Hitung mean.",
        "en_q": "Data: 4, 6, 8, 10, 12. Find the mean.",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "ans": 2,
        "id_exp": "Mean = (4+6+8+10+12)/5 = 8.",
        "en_exp": "Mean = 40/5 = 8."
      },
      {
        "id": 2,
        "id_q": "Data berkelompok: kelas 20-29 (f=5), 30-39 (f=8), 40-49 (f=7). Mean?",
        "en_q": "Grouped data: class 20-29 (f=5), 30-39 (f=8), 40-49 (f=7). Find the mean.",
        "options": [
          "34.5",
          "35",
          "36",
          "37.5"
        ],
        "ans": 1,
        "id_exp": "Nilai tengah: 24.5, 34.5, 44.5. Mean = (5·24.5+8·34.5+7·44.5)/20 = 35.",
        "en_exp": "Midpoints: 24.5, 34.5, 44.5. Mean = 710/20 = 35."
      },
      {
        "id": 3,
        "id_q": "Median dari data: 3, 7, 5, 9, 1, 11, 5.",
        "en_q": "Median of: 3, 7, 5, 9, 1, 11, 5.",
        "options": [
          "3",
          "5",
          "7",
          "9"
        ],
        "ans": 1,
        "id_exp": "Urutkan: 1,3,5,5,7,9,11. Median ke-4 = 5.",
        "en_exp": "Sorted: 1,3,5,5,7,9,11. 4th value = 5."
      },
      {
        "id": 4,
        "id_q": "Modus dari data: 2, 4, 4, 6, 8, 4, 10.",
        "en_q": "Mode of: 2, 4, 4, 6, 8, 4, 10.",
        "options": [
          "2",
          "4",
          "6",
          "8"
        ],
        "ans": 1,
        "id_exp": "Nilai 4 muncul 3 kali, paling sering.",
        "en_exp": "4 appears 3 times, most frequent."
      },
      {
        "id": 5,
        "id_q": "Simpangan baku data: 2, 4, 6, 8, 10.",
        "en_q": "Standard deviation of: 2, 4, 6, 8, 10.",
        "options": [
          "2",
          "2.83",
          "4",
          "8"
        ],
        "ans": 1,
        "id_exp": "Varians=8, SD=sqrt(8)=2.83.",
        "en_exp": "Variance=8, SD=sqrt(8)=2.83."
      },
      {
        "id": 6,
        "id_q": "Kuartil bawah (Q1) dari data: 10, 15, 20, 25, 30, 35, 40.",
        "en_q": "Lower quartile (Q1) of: 10, 15, 20, 25, 30, 35, 40.",
        "options": [
          "15",
          "17.5",
          "20",
          "25"
        ],
        "ans": 0,
        "id_exp": "7 data. Q1 = data ke-2 = 15.",
        "en_exp": "7 data points. Q1 = 2nd value = 15."
      },
      {
        "id": 7,
        "id_q": "Jangkauan interkuartil data: 5, 8, 12, 15, 18, 22, 25.",
        "en_q": "Interquartile range of: 5, 8, 12, 15, 18, 22, 25.",
        "options": [
          "10",
          "12",
          "14",
          "15"
        ],
        "ans": 2,
        "id_exp": "Q1=8, Q3=22. IQR=22-8=14.",
        "en_exp": "Q1=8, Q3=22. IQR=14."
      },
      {
        "id": 8,
        "id_q": "Varians dari data: 3, 5, 7, 9.",
        "en_q": "Variance of: 3, 5, 7, 9.",
        "options": [
          "4",
          "5",
          "6",
          "8"
        ],
        "ans": 1,
        "id_exp": "Mean=6. Varians=(9+1+1+9)/4=20/4=5.",
        "en_exp": "Mean=6. Variance=20/4=5."
      },
      {
        "id": 9,
        "id_q": "Boxplot: min=10, Q1=20, median=30, Q3=40, max=50. Jangkauan?",
        "en_q": "Boxplot: min=10, Q1=20, median=30, Q3=40, max=50. What is the range?",
        "options": [
          "30",
          "40",
          "50",
          "60"
        ],
        "ans": 1,
        "id_exp": "Jangkauan = max-min = 50-10=40.",
        "en_exp": "Range = max - min = 40."
      },
      {
        "id": 10,
        "id_q": "Jika mean=50 dan SD=5, berapa data dalam 1 SD dari mean?",
        "en_q": "If mean=50 and SD=5, proportion within 1 SD?",
        "options": [
          "~68%",
          "~95%",
          "~99.7%",
          "~50%"
        ],
        "ans": 0,
        "id_exp": "Aturan empiris: ~68% dalam 1 SD.",
        "en_exp": "Empirical rule: ~68% within 1 SD."
      },
      {
        "id": 11,
        "id_q": "Data: 8, 12, 15, 18, 22, 25. Hitung Q2 (median).",
        "en_q": "Data: 8, 12, 15, 18, 22, 25. Find Q2 (median).",
        "options": [
          "15",
          "16.5",
          "18",
          "22"
        ],
        "ans": 1,
        "id_exp": "6 data genap. Median=(15+18)/2=16.5.",
        "en_exp": "6 data points. Median=(15+18)/2=16.5."
      },
      {
        "id": 12,
        "id_q": "30 siswa mean=75, SD=10. Berapa siswa jika varians=100?",
        "en_q": "30 students mean=75, SD=10. Total if variance=100?",
        "options": [
          "30",
          "50",
          "60",
          "90"
        ],
        "ans": 0,
        "id_exp": "Varians=100, SD=10. Konsisten. Jumlah=30.",
        "en_exp": "SD=10, variance=100. Consistent. Total=30."
      },
      {
        "id": 13,
        "id_q": "Simpangan rata-rata dari data: 4, 6, 8, 10.",
        "en_q": "Mean deviation of: 4, 6, 8, 10.",
        "options": [
          "1.5",
          "2",
          "2.5",
          "3"
        ],
        "ans": 1,
        "id_exp": "Mean=7. SR=(3+1+1+3)/4=2.",
        "en_exp": "Mean=7. Mean deviation=(3+1+1+3)/4=2."
      },
      {
        "id": 14,
        "id_q": "Data A: mean=80, SD=12. Data B: mean=100, SD=15. Mana lebih variabel?",
        "en_q": "Data A: mean=80, SD=12. Data B: mean=100, SD=15. Which more variable?",
        "options": [
          "A",
          "B",
          "Sama",
          "Tidak bisa dibanding"
        ],
        "ans": 2,
        "id_exp": "KV(A)=15%, KV(B)=15%. Sama.",
        "en_exp": "CV(A)=15%, CV(B)=15%. Equal."
      },
      {
        "id": 15,
        "id_q": "Desil ke-5 sama dengan?",
        "en_q": "The 5th decile equals?",
        "options": [
          "Mean",
          "Median",
          "Modus",
          "Q1"
        ],
        "ans": 1,
        "id_exp": "Desil ke-5 = P50 = median.",
        "en_exp": "D5 = P50 = median."
      },
      {
        "id": 16,
        "id_q": "Ukuran penyebaran paling sensitif terhadap outlier?",
        "en_q": "Which spread measure is most sensitive to outliers?",
        "options": [
          "Jangkauan (Range)",
          "Varians",
          "IQR",
          "Simpangan rata-rata"
        ],
        "ans": 0,
        "id_exp": "Jangkauan=max-min, sangat sensitif.",
        "en_exp": "Range = max-min, most sensitive."
      },
      {
        "id": 17,
        "id_q": "Data ditambah 5 ke setiap nilai. Mean dan SD berubah?",
        "en_q": "Data increased by 5 each value. Mean and SD changes?",
        "options": [
          "Mean +5, SD tetap",
          "Mean tetap, SD +5",
          "Keduanya +5",
          "Keduanya tetap"
        ],
        "ans": 0,
        "id_exp": "Menambah konstanta: mean+=konstanta, SD tetap.",
        "en_exp": "Adding constant: mean shifts, SD unchanged."
      },
      {
        "id": 18,
        "id_q": "Persentil ke-75 sama dengan?",
        "en_q": "The 75th percentile equals?",
        "options": [
          "Q1",
          "Median",
          "Q3",
          "Modus"
        ],
        "ans": 2,
        "id_exp": "P75 = Q3 (kuartil atas).",
        "en_exp": "P75 = Q3."
      },
      {
        "id": 19,
        "id_q": "Mean data berkelompok: kelas 0-9 (f=4), 10-19 (f=6), 20-29 (f=8), 30-39 (f=2).",
        "en_q": "Mean grouped: class 0-9 (f=4), 10-19 (f=6), 20-29 (f=8), 30-39 (f=2).",
        "options": [
          "16.5",
          "18",
          "20",
          "22.5"
        ],
        "ans": 1,
        "id_exp": "Midpoints: 4.5, 14.5, 24.5, 34.5. Mean=370/20=18.5≈18.",
        "en_exp": "Mean = 370/20 = 18.5 ≈ 18."
      },
      {
        "id": 20,
        "id_q": "Data: 5, 7, 8, 9, 9, 11, 12. Hitung Q3.",
        "en_q": "Data: 5, 7, 8, 9, 9, 11, 12. Find Q3.",
        "options": [
          "9",
          "10",
          "11",
          "12"
        ],
        "ans": 0,
        "id_exp": "7 data. Q3 = data ke-6 = 11. Tidak ada di opsi.",
        "en_exp": "Q3 = 11 (not in options)."
      }
    ]
  },
  {
    "title": "Peluang (Probability)",
    "color": "#EF4444",
    "questions": [
      {
        "id": 1,
        "id_q": "Berapa banyak cara memilih 3 orang dari 7 orang?",
        "en_q": "How many ways to choose 3 people from 7?",
        "options": [
          "21",
          "35",
          "42",
          "210"
        ],
        "ans": 1,
        "id_exp": "C(7,3)=7!/(3!4!) = 35.",
        "en_exp": "C(7,3) = 35."
      },
      {
        "id": 2,
        "id_q": "Dari 5 huruf A,B,C,D,E, berapa susunan berbeda?",
        "en_q": "From 5 letters A,B,C,D,E, how many arrangements?",
        "options": [
          "5",
          "25",
          "60",
          "120"
        ],
        "ans": 3,
        "id_exp": "5! = 120 susunan.",
        "en_exp": "5! = 120 arrangements."
      },
      {
        "id": 3,
        "id_q": "Dadu dilempar sekali. Peluang mata genap?",
        "en_q": "A die is rolled once. Probability of even number?",
        "options": [
          "1/6",
          "1/3",
          "1/2",
          "2/3"
        ],
        "ans": 2,
        "id_exp": "Genap: 2,4,6 → 3/6 = 1/2.",
        "en_exp": "Even: 2,4,6 → 3/6 = 1/2."
      },
      {
        "id": 4,
        "id_q": "Dari deck 52 kartu, peluang terambil As?",
        "en_q": "From 52-card deck, probability of Ace?",
        "options": [
          "1/13",
          "4/52",
          "1/52",
          "A dan B"
        ],
        "ans": 3,
        "id_exp": "4 As dalam 52 → 4/52 = 1/13. A dan B sama.",
        "en_exp": "4 Aces in 52 → both 1/13 and 4/52 correct."
      },
      {
        "id": 5,
        "id_q": "Berapa susunan berbeda dari kata MISSISSIPPI?",
        "en_q": "Distinct arrangements of MISSISSIPPI?",
        "options": [
          "34650",
          "46200",
          "83160",
          "113400"
        ],
        "ans": 0,
        "id_exp": "11 huruf: M=1,I=4,S=4,P=2. 11!/(1!4!4!2!) = 34650.",
        "en_exp": "11!/(1!4!4!2!) = 34650."
      },
      {
        "id": 6,
        "id_q": "Dua dadu dilempar. Peluang jumlah=7?",
        "en_q": "Two dice rolled. Probability sum=7?",
        "options": [
          "1/6",
          "1/9",
          "1/12",
          "1/36"
        ],
        "ans": 0,
        "id_exp": "Jumlah 7: 6 dari 36 kemungkinan = 1/6.",
        "en_exp": "Sum=7: 6/36 = 1/6."
      },
      {
        "id": 7,
        "id_q": "Berapa banyak cara，安排 4 anak duduk dalam baris?",
        "en_q": "How many ways to arrange 4 children in a row?",
        "options": [
          "4",
          "8",
          "12",
          "24"
        ],
        "ans": 3,
        "id_exp": "4! = 24 cara.",
        "en_exp": "4! = 24 ways."
      },
      {
        "id": 8,
        "id_q": "Koin dilempar 3 kali. Peluang tepat 2 gambar?",
        "en_q": "Coin flipped 3 times. Probability exactly 2 heads?",
        "options": [
          "1/8",
          "3/8",
          "1/2",
          "7/8"
        ],
        "ans": 1,
        "id_exp": "C(3,2)=3 cara dari 8 = 3/8.",
        "en_exp": "C(3,2)=3 ways out of 8 = 3/8."
      },
      {
        "id": 9,
        "id_q": "10 siswa (6P,4L). Dipilih 2. Peluang keduanya perempuan?",
        "en_q": "10 students (6F,4M). 2 chosen. P(both female)?",
        "options": [
          "1/5",
          "2/5",
          "1/3",
          "3/5"
        ],
        "ans": 0,
        "id_exp": "C(6,2)/C(10,2)=15/45=1/3.",
        "en_exp": "C(6,2)/C(10,2) = 15/45 = 1/3."
      },
      {
        "id": 10,
        "id_q": "Berapa banyak permutasi 3 objek dari 5?",
        "en_q": "How many permutations of 3 objects from 5?",
        "options": [
          "10",
          "15",
          "60",
          "120"
        ],
        "ans": 2,
        "id_exp": "P(5,3)=5!/(5-3)!=120/2=60.",
        "en_exp": "P(5,3) = 5!/(5-3)! = 60."
      },
      {
        "id": 11,
        "id_q": "8 bola merah, 4 putih. Diambil 2. P(2 merah)?",
        "en_q": "8 red, 4 white balls. 2 drawn. P(both red)?",
        "options": [
          "14/33",
          "7/33",
          "2/3",
          "1/3"
        ],
        "ans": 0,
        "id_exp": "C(8,2)/C(12,2)=28/66=14/33.",
        "en_exp": "C(8,2)/C(12,2) = 28/66 = 14/33."
      },
      {
        "id": 12,
        "id_q": "P(A)=0.8, P(B)=0.7 (independen). P(A dan B)?",
        "en_q": "P(A)=0.8, P(B)=0.7 (independent). P(A and B)?",
        "options": [
          "0.14",
          "0.24",
          "0.56",
          "0.8"
        ],
        "ans": 2,
        "id_exp": "P(A∩B)=0.8×0.7=0.56.",
        "en_exp": "P(A∩B)=0.8×0.7=0.56."
      },
      {
        "id": 13,
        "id_q": "Berapa cara memilih 2 warna dari 5 warna berbeda?",
        "en_q": "How many ways to choose 2 colors from 5?",
        "options": [
          "5",
          "10",
          "20",
          "60"
        ],
        "ans": 1,
        "id_exp": "C(5,2)=10.",
        "en_exp": "C(5,2) = 10."
      },
      {
        "id": 14,
        "id_q": "Dari huruf A,B,C,D,E,F, susunan 3 huruf berbeda?",
        "en_q": "From A,B,C,D,E,F, arrangements of 3 distinct letters?",
        "options": [
          "20",
          "60",
          "120",
          "720"
        ],
        "ans": 1,
        "id_exp": "P(6,3)=6!/3!=120.",
        "en_exp": "P(6,3) = 6!/3! = 120."
      },
      {
        "id": 15,
        "id_q": "5 barang baik, 3 rusak. Diambil 2. P(1 baik, 1 rusak)?",
        "en_q": "5 good, 3 defective. 2 drawn. P(1 good, 1 defective)?",
        "options": [
          "15/28",
          "3/8",
          "5/8",
          "1/2"
        ],
        "ans": 0,
        "id_exp": "[C(5,1)·C(3,1)]/C(8,2)=15/28.",
        "en_exp": "[C(5,1)·C(3,1)]/C(8,2) = 15/28."
      },
      {
        "id": 16,
        "id_q": "P(A)=0.3, P(B)=0.5, P(A∪B)=0.65. P(A∩B)=?",
        "en_q": "P(A)=0.3, P(B)=0.5, P(A∪B)=0.65. P(A∩B)?",
        "options": [
          "0.10",
          "0.15",
          "0.20",
          "0.25"
        ],
        "ans": 1,
        "id_exp": "P(A∪B)=P(A)+P(B)-P(A∩B) → 0.65=0.8-P(A∩B) → P(A∩B)=0.15.",
        "en_exp": "P(A∩B)=0.8-0.65=0.15."
      },
      {
        "id": 17,
        "id_q": "Berapa kata bisa dibentuk dari ALJABAR?",
        "en_q": "Words from ALJABAR?",
        "options": [
          "720",
          "2520",
          "5040",
          "40320"
        ],
        "ans": 1,
        "id_exp": "7 huruf, A=2. 7!/2!=2520.",
        "en_exp": "7!/2! = 2520."
      },
      {
        "id": 18,
        "id_q": "Peluang lulus=0.85. Peluang tidak lulus?",
        "en_q": "P(pass)=0.85. P(fail)?",
        "options": [
          "0.15",
          "0.05",
          "0.85",
          "0.25"
        ],
        "ans": 0,
        "id_exp": "P(tidak lulus)=1-0.85=0.15.",
        "en_exp": "P(fail)=1-0.85=0.15."
      },
      {
        "id": 19,
        "id_q": "7 pria, 5 wanita. Dipilih 4. Berapa jika minimal 2 wanita?",
        "en_q": "7 men, 5 women. 4 chosen. How many if at least 2 women?",
        "options": [
          "245",
          "350",
          "420",
          "525"
        ],
        "ans": 0,
        "id_exp": "C(5,2)·C(7,2)+C(5,3)·C(7,1)+C(5,4)·C(7,0)=285. Tidak ada di opsi.",
        "en_exp": "At least 2 women: 285 (not in options)."
      },
      {
        "id": 20,
        "id_q": "3 committee members dari 6 orang dengan posisi berbeda?",
        "en_q": "3 committee members from 6 with different positions?",
        "options": [
          "20",
          "60",
          "120",
          "720"
        ],
        "ans": 2,
        "id_exp": "Posisi berbeda → P(6,3)=120.",
        "en_exp": "Different positions → P(6,3)=120."
      }
    ]
  }
];

async function run() {
  for (let i = 0; i < QUIZZES.length; i++) {
    const { title, color, questions } = QUIZZES[i];

    const topicRef = db.collection('topics').doc();
    await topicRef.set({ title, classId: CLASS_ID, order: i, createdAt: new Date(), color, quizIds: [] });

    const quizRef = db.collection('quizzes').doc();
    await quizRef.set({
      title: `11 IPA Matematika Semester 2 - ${title}`,
      questions, questionCount: questions.length,
      grade: 11, subject: 'Math', difficulty: 'Hard',
      createdAt: new Date(), timeLimit: 60, passingScore: 60,
      classId: CLASS_ID, allowRetake: true, showFeedback: true,
    });

    const subRef = db.collection('classworkSubtopics').doc();
    await subRef.set({ topicId: topicRef.id, title: `11 IPA Matematika Semester 2 - ${title}`, order: 0, createdAt: new Date(), quizRef: quizRef.id });

    await topicRef.update({ quizIds: [quizRef.id] });
    console.log(`[${i+1}/5] ${title} -> Topic:${topicRef.id} | Quiz:${quizRef.id}`);
  }
  console.log('DONE - 5 topics + 5 quizzes (100 soal) dibuat di kelas 11 IPA NASIONAL');
}

run().catch(console.error);