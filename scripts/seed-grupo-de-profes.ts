import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "grupo-de-profes";
const MODULE_ID = "mod-grupo-de-profes";
const QUIZ_ID = "quiz-grupo-de-profes";

function initAdmin() {
  if (getApps().length > 0) return;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("Falta FIREBASE_SERVICE_ACCOUNT_JSON");
  initializeApp({ credential: cert(JSON.parse(raw)) });
}

async function run() {
  initAdmin();
  const db = getFirestore();
  const now = new Date().toISOString();

  await db.collection("courses").doc(COURSE_ID).set({
    id: COURSE_ID,
    title: "Lo que llega al grupo de profes",
    subtitle: "Desinformación en el aula — cómo responder sin perder el criterio",
    color: "#B85C00",
    duration: "90 minutos",
    pasos: 8,
    orden: 5,
    level: "basico",
    audienceRestriction: "docentes",
    status: "published",
    certificado: true,
    publicado: true,
    casoHiloConductor:
      "Estudiante dice que ChatGPT le dijo que el Holocausto fue exagerado",
    objetivos: [
      "Responder sin atacar ni ignorar al estudiante",
      "Diseñar actividades que construyan criterio",
      "Usar desinformación como punto de partida pedagógico",
      "Hablar de IA con límites claros",
      "Gestionar grupo ante contenido sensible",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID, course_id: COURSE_ID, title: "Grupo de profes",
    description: "Herramientas pedagógicas para aula", order_index: 1, status: "published",
    created_at: now, updated_at: now,
  });

  const lessons = [
    ["grupo-de-profes-01", "Te llegó esto en el aula", "Caso inicial", 10],
    ["grupo-de-profes-02", "¿Qué sentiste?", "Reflexión docente", 8],
    ["grupo-de-profes-03", "Mira mejor lo que pasó", "Análisis de señales", 10],
    ["grupo-de-profes-04", "Qué hace la IA y qué no", "Límites de IA en historia", 12],
    ["grupo-de-profes-05", "Kit pedagógico de 5 movimientos", "Repertorio docente", 15],
    ["grupo-de-profes-06", "Diseñar una actividad", "Generador didáctico", 12],
    ["grupo-de-profes-07", "Gestionar contenido sensible", "Microguía de aula", 11],
    ["grupo-de-profes-08", "Decisión final", "Cierre y autoevaluación", 12],
  ] as const;

  for (let i = 0; i < lessons.length; i++) {
    const [id, title, summary, mins] = lessons[i];
    await db.collection("lessons").doc(id).set({
      id, module_id: MODULE_ID, title, summary,
      content: `${title}. Contenido del curso ${COURSE_ID}.`,
      estimated_minutes: mins, order_index: i + 1, status: "published",
      created_at: now, updated_at: now,
    });
  }

  const questions = [
    {
      id: "gdp-q1",
      question: "Según inoculation theory, ¿qué es más efectivo?",
      options: [
        "Corregir después",
        "Ignorar desinformación",
        "Exponer versión débil de desinformación y sus técnicas antes",
        "Prohibir herramientas digitales",
      ],
      correctAnswer:
        "Exponer versión débil de desinformación y sus técnicas antes",
    },
    {
      id: "gdp-q2",
      question: "Cuando un estudiante comparte algo falso, ¿qué conviene primero?",
      options: [
        "Corregirlo públicamente",
        "Pedir que apague dispositivo",
        "Agradecer la pregunta y usarla pedagógicamente",
        "Ignorarlo",
      ],
      correctAnswer: "Agradecer la pregunta y usarla pedagógicamente",
    },
    {
      id: "gdp-q3",
      question: "¿Por qué ChatGPT puede generar contenido negacionista?",
      options: [
        "Agenda política del proveedor",
        "Genera texto probable sin verificar veracidad",
        "Preguntas tendenciosas",
        "No fue entrenado en español",
      ],
      correctAnswer: "Genera texto probable sin verificar veracidad",
    },
    {
      id: "gdp-q4",
      question: "¿Qué es backfire effect?",
      options: [
        "Se vuelve viral tras desmentido",
        "Corrección directa puede reforzar creencia errónea",
        "Estudiantes comparten desmentido",
        "Docente pierde autoridad",
      ],
      correctAnswer: "Corrección directa puede reforzar creencia errónea",
    },
    {
      id: "gdp-q5",
      question: "¿Qué distingue pregunta histórica legítima de técnica negacionista?",
      options: [
        "La hace el docente",
        "Negacionismo no pregunta",
        "La legítima busca evidencia; negacionismo crea duda donde hay consenso",
        "Solo historiadores preguntan",
      ],
      correctAnswer:
        "La legítima busca evidencia; negacionismo crea duda donde hay consenso",
    },
    {
      id: "gdp-q6",
      question: "¿Cuál es mejor cierre pedagógico?",
      options: [
        "Revelar verdad/falsedad",
        "Practicar capacidad de evaluación autónoma",
        "Quiz de alternativa",
        "Apunte en cuaderno",
      ],
      correctAnswer: "Practicar capacidad de evaluación autónoma",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      ...q, courseId: COURSE_ID, moduleId: MODULE_ID, type: "multiple_choice",
      difficulty: "easy", explanation: "Respuesta basada en pedagogía crítica.",
      tags: [COURSE_ID, "autoevaluacion"], createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID, courseId: COURSE_ID, moduleId: MODULE_ID,
    title: "Autoevaluación final — Grupo de profes",
    questionCount: 6, passingScore: 67, timeLimit: 15,
    randomizeQuestions: false, randomizeOptions: false, maxAttempts: 0, showExplanations: true,
    createdAt: now, updatedAt: now,
  });

  await db.collection("certificates").doc(`cert-${COURSE_ID}`).set({
    id: `cert-${COURSE_ID}`, courseId: COURSE_ID, title: "Certificado de finalización",
    threshold: 4, totalQuestions: 6,
    requiresGeneratorCompletion: true,
    template:
      "Otorgado a {{nombre}} por completar el curso Lo que llega al grupo de profes.",
    created_at: now, updated_at: now,
  });

  console.log("✅ Curso 'Lo que llega al grupo de profes' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso grupo de profes");
  console.error(e);
  process.exit(1);
});
