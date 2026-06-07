// build_g11_ipa_science.mjs
// Adds Science topics + subtopics to 11 IPA NASIONAL class (WHKRrz84eZoyo4jSZrDu).
// No quizRef — these are placeholders for later wiring.
// Run: node build_g11_ipa_science.mjs

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const CLASS_ID = 'WHKRrz84eZoyo4jSZrDu';

// Physics topics — prefixed G11IPAp-XX
const PHYSICS_TOPICS = [
  { code: 'G11IPAp-01', title: 'Vektor', color: '#3B82F6' },
  { code: 'G11IPAp-02', title: 'Kinematika Gerak Lurus', color: '#3B82F6' },
  { code: 'G11IPAp-03', title: 'Dinamika Gerak (Hukum Newton)', color: '#3B82F6' },
  { code: 'G11IPAp-04', title: 'Usaha dan Energi', color: '#3B82F6' },
  { code: 'G11IPAp-05', title: 'Momentum dan Impuls', color: '#3B82F6' },
  { code: 'G11IPAp-06', title: 'Gerak Melingkar', color: '#3B82F6' },
  { code: 'G11IPAp-07', title: 'Gravitasi', color: '#3B82F6' },
  { code: 'G11IPAp-08', title: 'Fluida Statis dan Dinamis', color: '#3B82F6' },
  { code: 'G11IPAp-09', title: 'Suhu dan Kalor', color: '#3B82F6' },
  { code: 'G11IPAp-10', title: 'Termodinamika', color: '#3B82F6' },
];

// Chemistry topics — prefixed G11IPAk-XX
const CHEMISTRY_TOPICS = [
  { code: 'G11IPAk-01', title: 'Stoikiometri', color: '#10B981' },
  { code: 'G11IPAk-02', title: 'Larutan dan Konsentrasi', color: '#10B981' },
  { code: 'G11IPAk-03', title: 'Reaksi Kimia dan Hukum Kekekalan Massa', color: '#10B981' },
  { code: 'G11IPAk-04', title: 'Termokimia', color: '#10B981' },
  { code: 'G11IPAk-05', title: 'Kesetimbangan Kimia', color: '#10B981' },
  { code: 'G11IPAk-06', title: 'Asam dan Basa', color: '#10B981' },
  { code: 'G11IPAk-07', title: 'Redoks dan Elektrokimia', color: '#10B981' },
  { code: 'G11IPAk-08', title: 'Kimia Organik', color: '#10B981' },
];

// Biology topics — prefixed G11IPAb-XX
const BIOLOGY_TOPICS = [
  { code: 'G11IPAb-01', title: 'Sel dan Teori Sel', color: '#F59E0B' },
  { code: 'G11IPAb-02', title: 'Struktur dan Fungsi Sel', color: '#F59E0B' },
  { code: 'G11IPAb-03', title: 'Pembelahan Sel (Mitosis dan Meiosis)', color: '#F59E0B' },
  { code: 'G11IPAb-04', title: 'Metabolisme Sel (Katabolisme dan Anabolisme)', color: '#F59E0B' },
  { code: 'G11IPAb-05', title: 'Genetika dan Pewarisan Sifat', color: '#F59E0B' },
  { code: 'G11IPAb-06', title: 'Evolusi', color: '#F59E0B' },
  { code: 'G11IPAb-07', title: 'Ekologi', color: '#F59E0B' },
];

const now = FieldValue.serverTimestamp();

async function topicExists(title) {
  const snap = await db.collection('classworkTopics')
    .where('classId', '==', CLASS_ID)
    .where('title', '==', title)
    .limit(1).get();
  return snap.size > 0;
}

async function createTopic(title, order, color) {
  const exists = await topicExists(title);
  if (exists) {
    console.log(`  SKIP (exists): ${title}`);
    return null;
  }
  const ref = db.collection('classworkTopics').doc();
  await ref.set({
    classId: CLASS_ID,
    title,
    order,
    color: color || null,
    createdAt: now,
    updatedAt: now,
  });
  console.log(`  CREATED: ${title} → ${ref.id}`);
  return ref.id;
}

async function createSubtopic(topicId, title, order) {
  const ref = db.collection('classworkSubtopics').doc();
  await ref.set({
    classId: CLASS_ID,
    topicId,
    title,
    order,
    type: 'Quiz',
    status: 'Edited',
    quizRef: null, // No quiz yet — placeholder
    createdAt: now,
    updatedAt: now,
  });
  console.log(`    SUB → ${title}`);
  return ref.id;
}

async function main() {
  console.log(`\n=== Building G11 IPA Science topics for class ${CLASS_ID} ===\n`);

  // Physics
  console.log('[Physics]');
  let order = 1;
  for (const t of PHYSICS_TOPICS) {
    const tid = await createTopic(t.title, order++, t.color);
    if (tid) {
      await createSubtopic(tid, `${t.code} — ${t.title}`, 1);
    }
  }

  // Chemistry
  console.log('\n[Chemistry]');
  for (const t of CHEMISTRY_TOPICS) {
    const tid = await createTopic(t.title, order++, t.color);
    if (tid) {
      await createSubtopic(tid, `${t.code} — ${t.title}`, 1);
    }
  }

  // Biology
  console.log('\n[Biology]');
  for (const t of BIOLOGY_TOPICS) {
    const tid = await createTopic(t.title, order++, t.color);
    if (tid) {
      await createSubtopic(tid, `${t.code} — ${t.title}`, 1);
    }
  }

  console.log('\n✅ Done. Topics exist in DB but will not appear in student UI until quizRef is wired.');
}

main().catch(console.error);
