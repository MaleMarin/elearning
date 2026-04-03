/**
 * Manifiesto único del curso «IA en la vida diaria» (IDs, módulo, lecciones, quiz).
 * El texto largo de cada lección vive en `bodies.ts`; metadatos en `meta.ts`.
 */

import {
  IA_VIDA_DIARIA_COURSE_DESCRIPTION,
  IA_VIDA_DIARIA_COURSE_ID,
  IA_VIDA_DIARIA_COURSE_TITLE,
  IA_VIDA_DIARIA_LESSON_METAS,
  IA_VIDA_DIARIA_MODULE_ID,
  IA_VIDA_DIARIA_MODULE_TITLE,
  IA_VIDA_DIARIA_QUIZ_ID,
  IA_VIDA_DIARIA_SHORT_TITLE,
  IA_VIDA_DIARIA_TAGLINE,
} from "./meta";

export const IA_VIDA_DIARIA_COURSE_MANIFEST = {
  id: IA_VIDA_DIARIA_COURSE_ID,
  slug: "ia-en-la-vida-diaria",
  title: IA_VIDA_DIARIA_COURSE_TITLE,
  shortTitle: IA_VIDA_DIARIA_SHORT_TITLE,
  tagline: IA_VIDA_DIARIA_TAGLINE,
  description: IA_VIDA_DIARIA_COURSE_DESCRIPTION,
  totalDurationMinutes: 60,
  module: {
    id: IA_VIDA_DIARIA_MODULE_ID,
    title: IA_VIDA_DIARIA_MODULE_TITLE,
  },
  finalQuizId: IA_VIDA_DIARIA_QUIZ_ID,
  lessons: IA_VIDA_DIARIA_LESSON_METAS.map((m) => ({
    id: m.id,
    title: m.title,
    summary: m.summary,
    estimatedMinutes: m.estimated_minutes,
    orderIndex: m.order_index,
  })),
} as const;

export type IaVidaDiariaCourseManifest = typeof IA_VIDA_DIARIA_COURSE_MANIFEST;
