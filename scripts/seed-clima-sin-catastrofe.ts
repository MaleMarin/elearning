import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "clima-sin-catastrofe";
const MODULE_ID = "mod-clima-sin-catastrofe";
const QUIZ_ID = "quiz-clima-sin-catastrofe";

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
    title: "Clima sin catástrofe",
    subtitle: "Cómo evaluar información sobre cambio climático — sin negacionismo ni alarmismo",
    color: "#145A32",
    duration: "90 minutos",
    pasos: 8,
    orden: 7,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    casoHiloConductor: "Nota viral sobre CO2 del volcán vs autos",
    objetivos: [
      "Distinguir negacionismo de escepticismo legítimo",
      "Identificar 5 técnicas del negacionismo climático",
      "Evaluar afirmaciones con fuentes verificables",
      "Comunicar clima sin alarmismo ni minimización",
      "Responder conversaciones difíciles sobre cambio climático",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID, course_id: COURSE_ID, title: "Clima sin catástrofe",
    description: "Verificación climática con evidencia y contexto", order_index: 1, status: "published",
    created_at: now, updated_at: now,
  });

  const lessons = [
    ["clima-sin-catastrofe-01", "Te llegó esta nota", "Caso inicial", 10],
    ["clima-sin-catastrofe-02", "¿Qué sentiste?", "Reflexión", 8],
    ["clima-sin-catastrofe-03", "Mira mejor la afirmación", "Señales y contexto", 10],
    ["clima-sin-catastrofe-04", "Las 5 técnicas del negacionismo", "Cranky uncle", 15],
    ["clima-sin-catastrofe-05", "Kit de verificación climática", "5 preguntas", 15],
    ["clima-sin-catastrofe-06", "Antes de compartir", "Hoja de decisión", 10],
    ["clima-sin-catastrofe-07", "Comunicar sin catástrofe", "Verdad contextualizada", 10],
    ["clima-sin-catastrofe-08", "Decisión final", "Cierre y autoevaluación", 12],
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
      id: "csc-q1",
      question: "¿Cuánto CO2 emiten volcanes comparado con actividad humana?",
      options: [
        "Los volcanes emiten más",
        "Son equivalentes",
        "Volcanes emiten aprox. 180 veces menos",
        "Volcanes no emiten CO2",
      ],
      correctAnswer: "Volcanes emiten aprox. 180 veces menos",
    },
    {
      id: "csc-q2",
      question: "¿Qué porcentaje de climatólogos coincide en causa humana?",
      options: ["51%", "75%", "97%", "100%"],
      correctAnswer: "97%",
    },
    {
      id: "csc-q3",
      question: "¿Qué es inoculación en educación climática?",
      options: [
        "Vacunarse para estudiar",
        "Exponer versión débil de desinformación y sus técnicas antes",
        "Prohibir contenido negacionista",
        "Solo enseñar datos positivos",
      ],
      correctAnswer:
        "Exponer versión débil de desinformación y sus técnicas antes",
    },
    {
      id: "csc-q4",
      question: "¿Cuál técnica negacionista es más difícil de detectar?",
      options: [
        "Conspiración",
        "Catástrofe inventada",
        "Dato real en contexto falso",
        "Falsa equivalencia científica",
      ],
      correctAnswer: "Dato real en contexto falso",
    },
    {
      id: "csc-q5",
      question: "¿Por qué el catastrofismo también puede ser problema?",
      options: [
        "Porque no es grave",
        "Puede producir parálisis y eco-ansiedad",
        "Porque ayuda a negacionistas",
        "Porque OMS lo prohíbe",
      ],
      correctAnswer: "Puede producir parálisis y eco-ansiedad",
    },
    {
      id: "csc-q6",
      question: "¿Cuál es fuente confiable para verificar clima?",
      options: [
        "Blog ecologista radical",
        "Publicación de petrolera",
        "Climate Feedback",
        "Comentarios en X",
      ],
      correctAnswer: "Climate Feedback",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      ...q, courseId: COURSE_ID, moduleId: MODULE_ID, type: "multiple_choice",
      difficulty: "easy", explanation: "Respuesta basada en consenso científico.",
      tags: [COURSE_ID, "autoevaluacion"], createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID, courseId: COURSE_ID, moduleId: MODULE_ID,
    title: "Autoevaluación final — Clima sin catástrofe",
    questionCount: 6, passingScore: 67, timeLimit: 15,
    randomizeQuestions: false, randomizeOptions: false, maxAttempts: 0, showExplanations: true,
    createdAt: now, updatedAt: now,
  });

  await db.collection("certificates").doc(`cert-${COURSE_ID}`).set({
    id: `cert-${COURSE_ID}`, courseId: COURSE_ID, title: "Certificado de finalización",
    threshold: 4, totalQuestions: 6,
    template:
      "Otorgado a {{nombre}} por completar el curso Clima sin catástrofe.",
    created_at: now, updated_at: now,
  });

  console.log("✅ Curso 'Clima sin catástrofe' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Clima sin catástrofe");
  console.error(e);
  process.exit(1);
});
