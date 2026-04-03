/**
 * Curso: IA en la vida diaria — identificadores estables (demo + script Firestore).
 * @see lib/content/ia-vida-diaria/index.ts
 */

export const IA_VIDA_DIARIA_COURSE_ID = "course-ia-vida-diaria";
export const IA_VIDA_DIARIA_MODULE_ID = "mod-ia-vida-diaria-main";
export const IA_VIDA_DIARIA_QUIZ_ID = "quiz-ia-vida-diaria-final";

export const IA_VIDA_DIARIA_COURSE_TITLE = "Precisar — IA en la vida diaria: entenderla, usarla y decidir con criterio";

/** Título corto para hero / tarjetas (sin prefijo de marca). */
export const IA_VIDA_DIARIA_SHORT_TITLE = "IA en la vida diaria";

/** Subtítulo pedagógico del curso. */
export const IA_VIDA_DIARIA_TAGLINE = "Entenderla, usarla y decidir con criterio";

export const IA_VIDA_DIARIA_COURSE_DESCRIPTION =
  "60 min · Modalidad breve, participativa y práctica · Sin requisitos previos · Personas comunes, sin conocimientos técnicos. Propósito: entender qué es la IA, cómo operan los algoritmos, cómo ya influyen en la vida diaria, para qué sirven en el trabajo y cómo relacionarse con estas herramientas sin miedo, sin mitos y sin ingenuidad.";

export const IA_VIDA_DIARIA_MODULE_TITLE = "Módulo 1 · IA y algoritmos para la vida diaria";

export type IaVidaDiariaLessonMeta = {
  id: string;
  title: string;
  summary: string;
  estimated_minutes: number;
  order_index: number;
};

export const IA_VIDA_DIARIA_LESSON_METAS: IaVidaDiariaLessonMeta[] = [
  {
    id: "les-ia-vd-01",
    title: "Qué es la IA y qué no es",
    summary: "Bajar mitos y entender la IA con palabras sencillas.",
    estimated_minutes: 10,
    order_index: 0,
  },
  {
    id: "les-ia-vd-02",
    title: "Cómo funciona la IA, sin tecnicismos",
    summary: "Patrones, probabilidades y límites: sin formulas.",
    estimated_minutes: 10,
    order_index: 1,
  },
  {
    id: "les-ia-vd-03",
    title: "Algoritmos e IA en tu día a día",
    summary: "Dónde ya cruzas camino con recomendaciones, clasificación y predicción.",
    estimated_minutes: 10,
    order_index: 2,
  },
  {
    id: "les-ia-vd-04",
    title: "Para qué sirve la IA en el trabajo y en la vida práctica",
    summary: "Ahorrar tiempo sin perder el criterio ni la responsabilidad.",
    estimated_minutes: 10,
    order_index: 3,
  },
  {
    id: "les-ia-vd-05",
    title: "IA, algoritmos e información: por qué no basta con creer",
    summary: "Ordenar la atención, verificar fuentes y no dejarse llevar solo por el titular.",
    estimated_minutes: 10,
    order_index: 4,
  },
  {
    id: "les-ia-vd-06",
    title: "Cómo relacionarse bien con la IA",
    summary: "Reglas prácticas con el método CLARO y semáforo de confianza.",
    estimated_minutes: 10,
    order_index: 5,
  },
];
