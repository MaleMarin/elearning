export * from "./meta";
export * from "./bodies";
export * from "./quiz-data";
export * from "./course";

import {
  IA_VIDA_DIARIA_COURSE_DESCRIPTION,
  IA_VIDA_DIARIA_COURSE_ID,
  IA_VIDA_DIARIA_COURSE_TITLE,
  IA_VIDA_DIARIA_LESSON_METAS,
  IA_VIDA_DIARIA_MODULE_ID,
  IA_VIDA_DIARIA_MODULE_TITLE,
  IA_VIDA_DIARIA_QUIZ_ID,
} from "./meta";
import { IA_VIDA_DIARIA_LESSON_BODIES } from "./bodies";

/** Curso publicado para mocks demo (misma forma que antes en demo-mock). */
export const IA_VIDA_DIARIA_DEMO_COURSE = {
  id: IA_VIDA_DIARIA_COURSE_ID,
  title: IA_VIDA_DIARIA_COURSE_TITLE,
  description: IA_VIDA_DIARIA_COURSE_DESCRIPTION,
  status: "published" as const,
};

export const IA_VIDA_DIARIA_DEMO_MODULES = [
  { id: IA_VIDA_DIARIA_MODULE_ID, title: IA_VIDA_DIARIA_MODULE_TITLE, order_index: 0 },
];

export const IA_VIDA_DIARIA_DEMO_LESSONS = IA_VIDA_DIARIA_LESSON_METAS.map((m) => ({
  id: m.id,
  title: m.title,
  module_id: IA_VIDA_DIARIA_MODULE_ID,
  order_index: m.order_index,
  summary: m.summary,
  content: IA_VIDA_DIARIA_LESSON_BODIES[m.id] ?? "",
  estimated_minutes: m.estimated_minutes,
  status: "published" as const,
}));

export function getFinalQuizIdForCourse(courseId: string | null | undefined): string | null {
  if (courseId === IA_VIDA_DIARIA_COURSE_ID) return IA_VIDA_DIARIA_QUIZ_ID;
  return null;
}

export function isIaVidaDiariaCourse(courseId: string | null | undefined): boolean {
  return courseId === IA_VIDA_DIARIA_COURSE_ID;
}
