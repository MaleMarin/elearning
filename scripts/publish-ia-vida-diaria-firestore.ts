/**
 * Publica en Firestore el curso Precisar «IA en la vida diaria» con los mismos IDs que `lib/content/ia-vida-diaria`
 * (demo y producción alineados).
 *
 * Requisitos: FIREBASE_SERVICE_ACCOUNT_JSON en el entorno.
 *
 * Uso (desde la raíz del repo):
 *   npx tsx scripts/publish-ia-vida-diaria-firestore.ts
 *
 * Luego, en consola o con tu flujo admin: asigna `course-ia-vida-diaria` como curso primario de la cohorte deseada.
 */

import { getFirebaseAdminFirestore } from "../lib/firebase/admin";
import {
  IA_VIDA_DIARIA_COURSE_DESCRIPTION,
  IA_VIDA_DIARIA_COURSE_ID,
  IA_VIDA_DIARIA_COURSE_TITLE,
  IA_VIDA_DIARIA_DEMO_LESSONS,
  IA_VIDA_DIARIA_MODULE_ID,
  IA_VIDA_DIARIA_MODULE_TITLE,
} from "../lib/content/ia-vida-diaria";
import { IA_VIDA_DIARIA_QUESTION_DOCS, IA_VIDA_DIARIA_QUIZ_DOC } from "../lib/content/ia-vida-diaria/quiz-data";

async function main() {
  const db = getFirebaseAdminFirestore();
  const now = new Date().toISOString();
  const batch = db.batch();

  const courseRef = db.collection("courses").doc(IA_VIDA_DIARIA_COURSE_ID);
  batch.set(
    courseRef,
    {
      title: IA_VIDA_DIARIA_COURSE_TITLE,
      description: IA_VIDA_DIARIA_COURSE_DESCRIPTION,
      status: "published",
      created_by: "script-publish-ia-vida-diaria",
      created_at: now,
      updated_at: now,
    },
    { merge: true }
  );

  const moduleRef = db.collection("modules").doc(IA_VIDA_DIARIA_MODULE_ID);
  batch.set(
    moduleRef,
    {
      course_id: IA_VIDA_DIARIA_COURSE_ID,
      title: IA_VIDA_DIARIA_MODULE_TITLE,
      description: "Un solo módulo lineal: seis lecciones de 10 minutos y cierre con quiz.",
      order_index: 0,
      status: "published",
      created_at: now,
      updated_at: now,
    },
    { merge: true }
  );

  for (const lesson of IA_VIDA_DIARIA_DEMO_LESSONS) {
    const ref = db.collection("lessons").doc(lesson.id);
    batch.set(
      ref,
      {
        module_id: IA_VIDA_DIARIA_MODULE_ID,
        title: lesson.title,
        summary: lesson.summary,
        content: lesson.content,
        video_embed_url: null,
        estimated_minutes: lesson.estimated_minutes,
        order_index: lesson.order_index,
        status: "published",
        source_community: false,
        created_at: now,
        updated_at: now,
      },
      { merge: true }
    );
  }

  for (const q of IA_VIDA_DIARIA_QUESTION_DOCS) {
    const ref = db.collection("question_bank").doc(q.id);
    const { id: _id, ...data } = q;
    batch.set(ref, data, { merge: true });
  }

  const { id: quizId, ...quizFields } = IA_VIDA_DIARIA_QUIZ_DOC;
  const quizRef = db.collection("quizzes").doc(quizId);
  batch.set(quizRef, quizFields, { merge: true });

  await batch.commit();
  console.log("OK: curso, módulo, 6 lecciones, 6 preguntas y quiz publicados en Firestore.");
  console.log(`courseId=${IA_VIDA_DIARIA_COURSE_ID} quizId=${quizId}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
