// fix_g11_ipa_math.mjs
// 1. Set Ezra as tutor for G11 IPA Math
// 2. Remove non-Math topics from G11 IPA Math
// 3. Remove non-Math topics from 11 IPA NASIONAL
// Run: node fix_g11_ipa_math.mjs

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const SA = '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
initializeApp({ credential: cert(SA) });
const db = getFirestore();

const now = FieldValue.serverTimestamp();

const G11IPA_MATH_ID   = 'wovFXwW1RK5avnB0VaeW';
const IPA_NASIONAL_ID  = 'WHKRrz84eZoyo4jSZrDu';
const EZRA_TUTOR_ID    = '5VjkeLYp6HNUnc2HR4J7g0qkg3q1';

// Topics whose title starts with G11I- are Math; everything else is Science
function isScienceTopic(title) {
  return !title.startsWith('G11I-');
}

async function removeScienceTopics(classId, label) {
  const topics = await db.collection('classworkTopics')
    .where('classId', '==', classId)
    .get();

  const toDelete = topics.docs.filter(d => isScienceTopic(d.data().title));
  console.log(`${label}: removing ${toDelete.length} science topics...`);

  const batch = db.batch();
  toDelete.forEach(doc => {
    batch.delete(doc.ref);
  });
  await batch.commit();

  // Also delete orphaned subtopics (those belonging to deleted topics)
  const deletedTopicIds = new Set(toDelete.map(d => d.id));
  const allSubs = await db.collection('classworkSubtopics')
    .where('classId', '==', classId)
    .get();

  const orphanSubs = allSubs.docs.filter(d => deletedTopicIds.has(d.data().topicId));
  console.log(`  → ${toDelete.length} topics deleted. ${orphanSubs.length} orphaned subtopics to clean.`);
  const batch2 = db.batch();
  orphanSubs.forEach(doc => batch2.delete(doc.ref));
  await batch2.commit();
  console.log(`  → Cleaned ${orphanSubs.length} orphaned subtopics.`);
}

async function main() {
  // 1. Update tutor for G11 IPA Math
  console.log('\n[1] Setting Ezra as tutor for G11 IPA Math...');
  await db.collection('classes').doc(G11IPA_MATH_ID).update({
    tutorId: EZRA_TUTOR_ID,
    updatedAt: now,
  });
  console.log('  ✅ Tutor updated.');

  // 2. Clean G11 IPA Math — keep only G11I-* topics
  console.log('\n[2] Cleaning G11 IPA Math (Math only)...');
  await removeScienceTopics(G11IPA_MATH_ID, '  G11 IPA Math');

  // 3. Clean 11 IPA NASIONAL — remove science topics too
  console.log('\n[3] Cleaning 11 IPA NASIONAL (Math only)...');
  await removeScienceTopics(IPA_NASIONAL_ID, '  11 IPA NASIONAL');

  // Verify G11 IPA Math
  const remaining = await db.collection('classworkTopics')
    .where('classId', '==', G11IPA_MATH_ID).get();
  console.log(`\n[Verify] G11 IPA Math now has ${remaining.size} topics.`);
  remaining.docs.forEach(d => console.log('  -', d.data().title));

  console.log('\n✅ Done.');
}

main().catch(console.error);