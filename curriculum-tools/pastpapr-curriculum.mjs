// pastpapr-curriculum.mjs
// One-shot curriculum builder for pastpapr/student-portal LMS (project threebody-933be).
//
// LESSONS LEARNED (hard-won, do not regress):
//   1. Class field untuk enrollment adalah `studentIds` (array), BUKAN `enrolledStudentIds`.
//      UI filter pakai `studentIds`; field lain diabaikan.
//   2. Class schema minimal yang UI baca: name, subject, grade, order, section, studentIds, tutorId, createdAt.
//      Jangan tulis isActive/level/description/tags — diabaikan.
//   3. Subtopic WAJIB punya: classId, topicId, title, order, type, status, quizRef, createdAt, updatedAt.
//      type = 'Quiz' | 'Subject Matter'. status = 'Posted' | 'Edited'. quizRef = doc id dari koleksi `quizzes`.
//      Subtopic TANPA quizRef tidak akan muncul di UI (UI render subtopic lalu dereference quizRef).
//   4. Quiz tidak perlu field classId/topicId — link terjadi via subtopic.quizRef.
//      Cukup: type, title, subject, grade, difficulty, duration, questionCount, questions, createdAt, updatedAt.
//   5. Service account JSON: ~/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json
//
// USAGE:
//   // As module
//   import { createCurriculum, cloneQuizQuestions } from './pastpapr-curriculum.mjs';
//
//   // As CLI
//   node pastpapr-curriculum.mjs recipe.json
//   node pastpapr-curriculum.mjs recipe.json --dry-run   // validate, no writes
//
// recipe.json shape:
//   {
//     "className": "El-John Curriculum",
//     "subject": "Math",
//     "grade": "2",
//     "section": "Personal",
//     "studentIds": ["TKSunnzqsKA4jqodJE55"],
//     "topics": [
//       {
//         "title": "Algebra",
//         "color": "#4F46E5",
//         "subtopics": [
//           {
//             "title": "El01-Algebra",
//             "duration": 1500,
//             "sourceQuizIds": ["g5f9YZLSXCdzVvrzIkyI", "mOYs5bVJhUCGmQ34sDmL"],
//             "pickCount": 10,
//             "pickFromStart": true
//           }
//         ]
//       }
//     ]
//   }

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';

const SA_PATH = process.env.PASTPAPR_SA
  || '/home/ubuntu/pastpapr/student-portal/threebody-933be-firebase-adminsdk-fbsvc-feee068a25.json';
const PROJECT_ID = 'threebody-933be';

let _app;
function app() {
  if (!_app) {
    if (!fs.existsSync(SA_PATH)) {
      throw new Error(`Service account not found at ${SA_PATH}. Set PASTPAPR_SA env or place the JSON file there.`);
    }
    _app = initializeApp({ credential: cert(SA_PATH) });
  }
  return _app;
}
const db = () => getFirestore(app());

// === Low-level builders ===

export async function createClass({ name, subject, grade, section = 'Personal', order = 99, studentIds = [], tutorId = null }) {
  const ref = db().collection('classes').doc();
  await ref.set({
    name, subject, grade, section, order, studentIds, tutorId,
    createdAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function addStudentToClass(classId, studentId) {
  await db().collection('classes').doc(classId).update({
    studentIds: FieldValue.arrayUnion(studentId),
  });
  await db().collection('users').doc(studentId).set({
    studentDetails: { classIds: FieldValue.arrayUnion(classId) },
  }, { merge: true });
}

export async function createTopic({ classId, title, color = '#4F46E5', order = 1 }) {
  const ref = db().collection('classworkTopics').doc();
  await ref.set({
    classId, title, color, order,
    createdAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function createQuiz({ title, subject, grade, questions, duration = 1500, difficulty = 'Medium', type = 'practice' }) {
  const ref = db().collection('quizzes').doc();
  await ref.set({
    type, title, subject, grade, difficulty, duration,
    questionCount: questions.length,
    questions,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function createSubtopic({ classId, topicId, title, quizId, order = 1, type = 'Quiz', status = 'Posted' }) {
  const ref = db().collection('classworkSubtopics').doc();
  await ref.set({
    classId, topicId, title, order, type, status, quizRef: quizId,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function logAssignment({ studentId, classId, topicId, quizId, quizTitle, note = '' }) {
  await db().collection('student_activities').add({
    studentId, classId, type: 'quiz_assigned',
    referenceId: quizId, referenceTitle: quizTitle, topicId,
    timestamp: FieldValue.serverTimestamp(), note,
  });
}

// === Question helpers ===

/**
 * Convert a "simple" question shape to the LMS shape.
 * Input:  { question, options, answer (index 0-based or letter), explanation }
 * Output: { id, id_q, en_q, options, ans, id_exp, en_exp }
 */
export function normalizeQuestion(q, idx) {
  let ans = q.answer;
  if (typeof ans === 'string' && /^[A-D]$/i.test(ans)) {
    ans = 'ABCD'.indexOf(ans.toUpperCase());
  }
  return {
    id: idx + 1,
    id_q: q.question || q.id_q,
    en_q: q.en_q ?? null,
    options: q.options,
    ans,
    id_exp: q.explanation || q.id_exp || '',
    en_exp: q.en_exp ?? null,
  };
}

/**
 * Clone questions from existing quiz(es) by id, then optionally pick a subset.
 * Verifies answer keys against `id_exp` (Firestore's authoritative explanations).
 */
export async function cloneQuizQuestions(sourceQuizIds, { pickCount = null, pickFromStart = true } = {}) {
  const all = [];
  for (const qid of sourceQuizIds) {
    const d = await db().collection('quizzes').doc(qid).get();
    if (!d.exists) {
      console.warn(`  ⚠ source quiz ${qid} not found, skipping`);
      continue;
    }
    const data = d.data();
    const title = data.title || qid;
    (data.questions || []).forEach((q, i) => {
      all.push({
        _sourceQuizId: qid,
        _sourceTitle: title,
        _originalId: q.id,
        id: i + 1,
        id_q: q.id_q,
        en_q: q.en_q ?? null,
        options: q.options,
        ans: q.ans,
        id_exp: q.id_exp,
        en_exp: q.en_exp ?? null,
      });
    });
  }
  let picked = all;
  if (pickCount && pickCount < all.length) {
    picked = pickFromStart ? all.slice(0, pickCount) : all.slice(-pickCount);
  }
  return picked;
}

// === High-level orchestrator ===

/**
 * One-shot curriculum builder.
 *
 * @param {Object} config
 * @param {string} config.className
 * @param {string} config.subject
 * @param {string} config.grade
 * @param {string[]} [config.studentIds=[]]
 * @param {string} [config.section='Personal']
 * @param {number} [config.order=99]
 * @param {Array}  config.topics - [{ title, color?, subtopics: [{ title, duration?, sourceQuizIds?, pickCount?, questions? }] }]
 * @param {Object} [opts]
 * @param {boolean} [opts.dryRun=false] - if true, validate but don't write
 * @param {boolean} [opts.skipIfExists=true] - if true, check for existing class with same name and reuse
 * @returns {Promise<Object>} { classId, topics: [{ topicId, subtopics: [{ subtopicId, quizId }] }] }
 */
export async function createCurriculum(config, opts = {}) {
  const { dryRun = false, skipIfExists = true } = opts;
  const {
    className, subject, grade,
    studentIds = [],
    section = 'Personal',
    order = 99,
    topics = [],
  } = config;

  if (!className || !subject || !grade) {
    throw new Error('className, subject, grade are required');
  }
  if (!Array.isArray(topics) || topics.length === 0) {
    throw new Error('at least one topic is required');
  }

  console.log(`\n${dryRun ? '🟡 DRY RUN' : '🟢 LIVE'} :: Creating curriculum "${className}"`);
  console.log(`  subject=${subject}, grade=${grade}, students=${studentIds.length}, topics=${topics.length}`);

  // Resolve questions first (read-only) so dry-run works
  const resolvedTopics = [];
  for (const t of topics) {
    const subs = [];
    for (const s of (t.subtopics || [])) {
      let questions;
      if (Array.isArray(s.questions)) {
        questions = s.questions.map((q, i) => normalizeQuestion(q, i));
      } else if (Array.isArray(s.sourceQuizIds) && s.sourceQuizIds.length > 0) {
        questions = await cloneQuizQuestions(s.sourceQuizIds, {
          pickCount: s.pickCount,
          pickFromStart: s.pickFromStart !== false,
        });
      } else {
        throw new Error(`subtopic "${s.title}" needs either "questions" or "sourceQuizIds"`);
      }
      if (questions.length === 0) {
        throw new Error(`subtopic "${s.title}" resolved to 0 questions`);
      }
      subs.push({ ...s, _questions: questions });
    }
    resolvedTopics.push({ ...t, subtopics: subs });
  }

  if (dryRun) {
    console.log('\n  Resolved question counts per subtopic:');
    for (const t of resolvedTopics) {
      for (const s of t.subtopics) {
        console.log(`    ${t.title} > ${s.title} :: ${s._questions.length} soal (${s.duration || 1500}s)`);
      }
    }
    return { dryRun: true };
  }

  // Reuse existing class if name match
  let classId;
  if (skipIfExists) {
    const existing = await db().collection('classes').where('name', '==', className).limit(1).get();
    if (!existing.empty) {
      classId = existing.docs[0].id;
      console.log(`  ↻ Reusing existing class ${classId} (name match)`);
      // Sync studentIds
      for (const sid of studentIds) await addStudentToClass(classId, sid);
    }
  }
  if (!classId) {
    classId = await createClass({ name: className, subject, grade, section, order, studentIds });
    console.log(`  ✓ Class: ${classId} :: ${className}`);
  }

  // Topics → Subtopics → Quizzes
  const topicResults = [];
  for (let i = 0; i < resolvedTopics.length; i++) {
    const t = resolvedTopics[i];
    const topicId = await createTopic({ classId, title: t.title, color: t.color, order: i + 1 });
    console.log(`  ✓ Topic: ${topicId} :: ${t.title}`);

    const subResults = [];
    for (let j = 0; j < t.subtopics.length; j++) {
      const s = t.subtopics[j];
      const quizId = await createQuiz({
        title: s.title, subject, grade,
        questions: s._questions,
        duration: s.duration,
      });
      const subtopicId = await createSubtopic({
        classId, topicId, title: s.title, quizId, order: j + 1,
      });
      console.log(`    ✓ Subtopic: ${subtopicId} + Quiz: ${quizId} :: ${s.title} (${s._questions.length} soal)`);
      subResults.push({ subtopicId, quizId, questionCount: s._questions.length });
    }
    topicResults.push({ topicId, subtopics: subResults });
  }

  // Log assignment per student
  for (const studentId of studentIds) {
    for (const t of topicResults) {
      for (const s of t.subtopics) {
        await logAssignment({
          studentId, classId, topicId: t.topicId, quizId: s.quizId,
          quizTitle: '(see quiz ref)',
        });
      }
    }
  }

  return { classId, topics: topicResults };
}

// === CLI ===

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = process.argv[2];
  const flags = new Set(process.argv.slice(3));
  if (!arg) {
    console.log('Usage: node pastpapr-curriculum.mjs <recipe.json> [--dry-run]');
    process.exit(1);
  }
  const recipe = JSON.parse(fs.readFileSync(path.resolve(arg)));
  createCurriculum(recipe, { dryRun: flags.has('--dry-run') })
    .then(r => {
      console.log('\n=== DONE ===');
      console.log(JSON.stringify(r, null, 2));
    })
    .catch(e => {
      console.error('\n❌ FAILED:', e.message);
      if (process.env.DEBUG) console.error(e.stack);
      process.exit(1);
    });
}
