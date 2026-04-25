import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "salud-sin-panico";
const MODULE_ID = "mod-salud-sin-panico";
const QUIZ_ID = "quiz-salud-sin-panico";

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
    title: "Salud sin pánico",
    subtitle: "Cómo evaluar información de salud antes de creer o compartir",
    color: "#7B2D8B",
    duration: "90 minutos",
    pasos: 8,
    orden: 4,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    casoHiloConductor: "Audio de WhatsApp: limón con bicarbonato cura infección de orina",
    objetivos: [
      "Distinguir información verificable de remedio sin evidencia",
      "Identificar señales de desinformación médica en WhatsApp",
      "Aplicar el Kit de Verificación de Salud en 5 preguntas",
      "Tener conversaciones empáticas sobre remedios sin evidencia",
      "Saber cuándo ir a una fuente médica verificable",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    course_id: COURSE_ID,
    title: "Salud sin pánico",
    description: "Verificar información de salud sin alarmismo",
    order_index: 1,
    status: "published",
    created_at: now,
    updated_at: now,
  });

  const lessons = [
    ["salud-sin-panico-01", "Te llegó este audio", "Caso inicial", 10],
    ["salud-sin-panico-02", "¿Qué sentiste?", "Reflexión emocional", 8],
    ["salud-sin-panico-03", "Mira mejor el audio", "Señales de desinformación", 10],
    ["salud-sin-panico-04", "Así funciona la desinformación médica", "Categorías y riesgos", 12],
    ["salud-sin-panico-05", "Kit de Verificación de Salud", "Herramienta práctica", 15],
    ["salud-sin-panico-06", "Antes de responder", "Hoja de decisión", 10],
    ["salud-sin-panico-07", "Conversaciones que cuidan", "Modelo CEA", 12],
    ["salud-sin-panico-08", "Decisión final", "Cierre y quiz", 13],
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
      id: "ssp-q1",
      question: "La desinformación médica más efectiva normalmente incluye:",
      options: [
        "Datos estadísticos precisos",
        "Una fuente aparentemente legítima + caso personal + crítica a la medicina",
        "Imágenes de laboratorio",
        "Solo testimonios sin más contexto",
      ],
      correctAnswer:
        "Una fuente aparentemente legítima + caso personal + crítica a la medicina",
    },
    {
      id: "ssp-q2",
      question: "¿Por qué un caso personal no es evidencia médica?",
      options: [
        "Porque la persona puede mentir",
        "Porque un solo caso no permite saber causalidad",
        "Porque solo médicos pueden testimoniar",
        "Porque siempre exagera",
      ],
      correctAnswer: "Porque un solo caso no permite saber causalidad",
    },
    {
      id: "ssp-q3",
      question: "¿Por qué WhatsApp es resistente a la corrección?",
      options: [
        "Porque no hay moderación",
        "Porque llega de personas en las que confiamos",
        "Porque solo circula en personas mayores",
        "Porque bloquea desmentidos",
      ],
      correctAnswer: "Porque llega de personas en las que confiamos",
    },
    {
      id: "ssp-q4",
      question: "¿Cuál es la respuesta más efectiva ante un familiar?",
      options: [
        "Decir de inmediato que es falso",
        "No decir nada",
        "Preguntar con curiosidad y buscar juntos información verificada",
        "Compartir otro remedio alternativo",
      ],
      correctAnswer:
        "Preguntar con curiosidad y buscar juntos información verificada",
    },
    {
      id: "ssp-q5",
      question: "¿Qué significa que algo \"no tiene efectos secundarios\"?",
      options: [
        "Que es completamente seguro",
        "Que no ha sido suficientemente estudiado",
        "Que fue probado en laboratorio",
        "Que la OMS lo aprobó",
      ],
      correctAnswer: "Que no ha sido suficientemente estudiado",
    },
    {
      id: "ssp-q6",
      question: "¿Qué frase es señal de alerta alta?",
      options: [
        "Esto recomienda mi médico",
        "Hay estudios que sugieren beneficios",
        "Los laboratorios no quieren que sepas esto",
        "Hay personas a las que les ayudó",
      ],
      correctAnswer: "Los laboratorios no quieren que sepas esto",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      ...q, courseId: COURSE_ID, moduleId: MODULE_ID,
      type: "multiple_choice", difficulty: "easy",
      explanation: "Respuesta basada en evidencia del módulo.",
      tags: [COURSE_ID, "autoevaluacion"], createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID, courseId: COURSE_ID, moduleId: MODULE_ID,
    title: "Autoevaluación final — Salud sin pánico",
    questionCount: 6, passingScore: 67, timeLimit: 15,
    randomizeQuestions: false, randomizeOptions: false, maxAttempts: 0, showExplanations: true,
    createdAt: now, updatedAt: now,
  });

  await db.collection("certificates").doc(`cert-${COURSE_ID}`).set({
    id: `cert-${COURSE_ID}`, courseId: COURSE_ID, title: "Certificado de finalización",
    threshold: 4, totalQuestions: 6,
    template: "Otorgado a {{nombre}} por completar el curso Salud sin pánico de Precisar Aprende.",
    created_at: now, updated_at: now,
  });

  console.log("✅ Curso 'Salud sin pánico' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Salud sin pánico");
  console.error(e);
  process.exit(1);
});
