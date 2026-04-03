import { IA_VIDA_DIARIA_COURSE_ID, IA_VIDA_DIARIA_MODULE_ID, IA_VIDA_DIARIA_QUIZ_ID } from "./meta";

const now = new Date().toISOString();

/** Preguntas para Firestore (question_bank) y modo demo. */
export const IA_VIDA_DIARIA_QUESTION_DOCS = [
  {
    id: "qb-ia-vd-01",
    courseId: IA_VIDA_DIARIA_COURSE_ID,
    moduleId: IA_VIDA_DIARIA_MODULE_ID,
    question: "¿Cuál de estas frases describe mejor qué es la IA?",
    type: "multiple_choice",
    options: [
      "Una persona digital que siempre entiende lo que dice",
      "Un conjunto de tecnologías que reconocen patrones y ayudan en tareas como clasificar, recomendar o generar contenido",
      "Un sistema que siempre entrega respuestas verdaderas",
      "Una versión más rápida de internet",
    ],
    correctAnswer:
      "Un conjunto de tecnologías que reconocen patrones y ayudan en tareas como clasificar, recomendar o generar contenido",
    explanation:
      "La IA no es una persona ni una garantía de verdad. Es un conjunto de tecnologías que detectan patrones y realizan tareas específicas.",
    difficulty: "easy",
    tags: ["ia", "conceptos"],
    createdAt: now,
  },
  {
    id: "qb-ia-vd-02",
    courseId: IA_VIDA_DIARIA_COURSE_ID,
    moduleId: IA_VIDA_DIARIA_MODULE_ID,
    question: "¿Qué significa que una IA aprende patrones?",
    type: "multiple_choice",
    options: [
      "Que memoriza una sola respuesta correcta",
      "Que entiende el mundo igual que un ser humano",
      "Que aprende relaciones a partir de muchos ejemplos y responde según esas regularidades",
      "Que inventa información para sonar más inteligente",
    ],
    correctAnswer: "Que aprende relaciones a partir de muchos ejemplos y responde según esas regularidades",
    explanation: "La IA aprende a partir de muchos ejemplos y luego responde según patrones y probabilidades.",
    difficulty: "easy",
    tags: ["patrones", "modelo"],
    createdAt: now,
  },
  {
    id: "qb-ia-vd-03",
    courseId: IA_VIDA_DIARIA_COURSE_ID,
    moduleId: IA_VIDA_DIARIA_MODULE_ID,
    question: "¿Cuál de estos es un buen uso de IA en el trabajo?",
    type: "multiple_choice",
    options: [
      "Enviar sin leer un correo redactado por IA",
      "Usar IA para crear un primer borrador y luego revisarlo con criterio",
      "Confiar ciegamente en todas las cifras que entregue",
      "Subir datos sensibles sin revisar permisos ni privacidad",
    ],
    correctAnswer: "Usar IA para crear un primer borrador y luego revisarlo con criterio",
    explanation: "La IA funciona mejor como apoyo. El criterio y la revisión siguen siendo humanos.",
    difficulty: "medium",
    tags: ["trabajo", "ética"],
    createdAt: now,
  },
  {
    id: "qb-ia-vd-04",
    courseId: IA_VIDA_DIARIA_COURSE_ID,
    moduleId: IA_VIDA_DIARIA_MODULE_ID,
    question: "¿Por qué no basta con que un contenido se vea profesional?",
    type: "multiple_choice",
    options: [
      "Porque el diseño bonito siempre engaña",
      "Porque una IA o una persona pueden producir contenido convincente sin que sea verificable",
      "Porque toda publicación en redes es falsa",
      "Porque los videos cortos nunca sirven",
    ],
    correctAnswer: "Porque una IA o una persona pueden producir contenido convincente sin que sea verificable",
    explanation: "Que algo suene seguro o se vea limpio no garantiza que sea verdadero o confiable.",
    difficulty: "medium",
    tags: ["información", "algoritmos"],
    createdAt: now,
  },
  {
    id: "qb-ia-vd-05",
    courseId: IA_VIDA_DIARIA_COURSE_ID,
    moduleId: IA_VIDA_DIARIA_MODULE_ID,
    question: "¿Qué representa la R del método CLARO?",
    type: "multiple_choice",
    options: ["Respuesta automática", "Rapidez", "Revisión", "Repetición"],
    correctAnswer: "Revisión",
    explanation: "La R corresponde a Revisión: verificar datos, nombres, cifras, fuentes y afirmaciones importantes.",
    difficulty: "easy",
    tags: ["claro", "cierre"],
    createdAt: now,
  },
  {
    id: "qb-ia-vd-06",
    courseId: IA_VIDA_DIARIA_COURSE_ID,
    moduleId: IA_VIDA_DIARIA_MODULE_ID,
    question: "¿Cuál de estas tareas estaría más cerca del color rojo en el semáforo de confianza?",
    type: "multiple_choice",
    options: [
      "Pedir un resumen de una reunión",
      "Ordenar ideas para una presentación",
      "Tomar una decisión médica delicada sin revisión profesional",
      "Pedir tres títulos posibles para un correo",
    ],
    correctAnswer: "Tomar una decisión médica delicada sin revisión profesional",
    explanation:
      "Las decisiones médicas, legales o financieras delicadas no deben delegarse a una IA sin supervisión experta.",
    difficulty: "easy",
    tags: ["semáforo", "riesgo"],
    createdAt: now,
  },
];

export type QuizPlayerQuestion = {
  id: string;
  question: string;
  type: string;
  options: string[];
  correctAnswer: string | string[];
  explanation: string;
  difficulty: string;
  tags: string[];
};

export function getIaVidaDiariaQuizPlayerQuestions(): QuizPlayerQuestion[] {
  return IA_VIDA_DIARIA_QUESTION_DOCS.map((q) => ({
    id: q.id,
    question: q.question,
    type: q.type,
    options: q.options,
    correctAnswer: q.correctAnswer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    tags: q.tags,
  }));
}

/** Documento quiz en Firestore (colección quizzes). */
export const IA_VIDA_DIARIA_QUIZ_DOC = {
  id: IA_VIDA_DIARIA_QUIZ_ID,
  courseId: IA_VIDA_DIARIA_COURSE_ID,
  title: "Quiz final · IA en la vida diaria (Precisar)",
  questionCount: 6,
  passingScore: 70,
  timeLimit: 15,
  randomizeQuestions: false,
  randomizeOptions: true,
  maxAttempts: 0,
  showExplanations: true,
  moduleId: IA_VIDA_DIARIA_MODULE_ID,
  createdAt: now,
  updatedAt: now,
};

export function gradeIaVidaDiariaDemoAnswers(
  answers: Record<string, string | number>
): { score: number; passed: boolean; questions: QuizPlayerQuestion[] } {
  const list = getIaVidaDiariaQuizPlayerQuestions();
  let correct = 0;
  for (const q of list) {
    const userVal = answers[q.id];
    const correctVal = Array.isArray(q.correctAnswer) ? q.correctAnswer : [q.correctAnswer];
    let match = false;
    if (q.options.length && typeof userVal === "number" && q.options[userVal] !== undefined) {
      const selectedText = q.options[userVal];
      match = correctVal.some((c) => String(c).trim().toLowerCase() === String(selectedText).trim().toLowerCase());
    } else {
      match = correctVal.some((c) => String(userVal).trim().toLowerCase() === String(c).trim().toLowerCase());
    }
    if (match) correct++;
  }
  const score = list.length ? Math.round((correct / list.length) * 100) : 0;
  const passed = score >= IA_VIDA_DIARIA_QUIZ_DOC.passingScore;
  return { score, passed, questions: list };
}
