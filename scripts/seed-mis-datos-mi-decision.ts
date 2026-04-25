import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "mis-datos-mi-decision";
const MODULE_ID = "mod-mis-datos-mi-decision";
const QUIZ_ID = "quiz-mis-datos-mi-decision";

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
    title: "Mis datos, mi decisión",
    subtitle: "Lo que saben de ti las aplicaciones que usas — y qué puedes controlar",
    color: "#1A5276",
    duration: "90 minutos",
    pasos: 8,
    orden: 6,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    casoHiloConductor: "Anuncio que aparece después de una conversación",
    objetivos: [
      "Entender qué datos recopilan apps",
      "Distinguir lo que hacen de lo que parecen hacer",
      "Aplicar configuraciones básicas de privacidad",
      "Entender políticas de privacidad en simple",
      "Conocer derechos digitales en Chile y México",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID, course_id: COURSE_ID, title: "Mis datos, mi decisión",
    description: "Privacidad práctica sin tecnicismos", order_index: 1, status: "published",
    created_at: now, updated_at: now,
  });

  const lessons = [
    ["mis-datos-mi-decision-01", "El anuncio extraño", "Caso inicial", 10],
    ["mis-datos-mi-decision-02", "¿Qué sentiste?", "Reflexión", 8],
    ["mis-datos-mi-decision-03", "Qué datos se conectan", "Mapa de señales", 10],
    ["mis-datos-mi-decision-04", "Cómo funciona realmente", "Sin mito de micrófono", 12],
    ["mis-datos-mi-decision-05", "Kit de privacidad básica", "5 configuraciones clave", 15],
    ["mis-datos-mi-decision-06", "Antes de aceptar permisos", "Decisión informada", 10],
    ["mis-datos-mi-decision-07", "Tus derechos digitales", "Chile y México", 12],
    ["mis-datos-mi-decision-08", "Decisión final", "Cierre + autoevaluación", 13],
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
      id: "mdmd-q1",
      question: "¿Por qué es más probable algoritmo y no micrófono siempre activo?",
      options: [
        "Micrófonos no funcionan",
        "Micrófono siempre activo consume batería y sería detectable",
        "Está prohibido por ley",
        "No hay reconocimiento de voz",
      ],
      correctAnswer: "Micrófono siempre activo consume batería y sería detectable",
    },
    {
      id: "mdmd-q2",
      question: "¿Qué significa privacidad por diseño?",
      options: [
        "Interfaz amigable",
        "Protección de datos desde el inicio del desarrollo",
        "Usuario diseña ajustes",
        "Logo de candado",
      ],
      correctAnswer: "Protección de datos desde el inicio del desarrollo",
    },
    {
      id: "mdmd-q3",
      question: "En Chile, para eliminar datos personales, ¿qué ejerces?",
      options: [
        "Derecho al silencio",
        "Derecho de cancelación/acceso equivalente en Ley 19.628",
        "Derecho de autor",
        "Transparencia pública",
      ],
      correctAnswer:
        "Derecho de cancelación/acceso equivalente en Ley 19.628",
    },
    {
      id: "mdmd-q4",
      question: "¿Qué configuración de privacidad es más importante?",
      options: [
        "Apagar Bluetooth siempre",
        "No instalar apps gratuitas",
        "Revisar permisos de ubicación, micrófono y contactos",
        "Usar solo WiFi pública",
      ],
      correctAnswer: "Revisar permisos de ubicación, micrófono y contactos",
    },
    {
      id: "mdmd-q5",
      question: "¿Qué es consentimiento informado en privacidad digital?",
      options: [
        "Empresa informa qué datos toma y para qué antes de aceptar",
        "Documento notarial",
        "Política larga técnica",
        "Aprobación gubernamental",
      ],
      correctAnswer:
        "Empresa informa qué datos toma y para qué antes de aceptar",
    },
    {
      id: "mdmd-q6",
      question: "¿Por qué leer completa la política no es solución práctica?",
      options: [
        "Está en inglés",
        "Tiene copyright",
        "Suelen ser muy largas y técnicas",
        "Solo aplica en UE",
      ],
      correctAnswer: "Suelen ser muy largas y técnicas",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      ...q, courseId: COURSE_ID, moduleId: MODULE_ID, type: "multiple_choice",
      difficulty: "easy", explanation: "Respuesta basada en fundamentos de privacidad.",
      tags: [COURSE_ID, "autoevaluacion"], createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID, courseId: COURSE_ID, moduleId: MODULE_ID,
    title: "Autoevaluación final — Mis datos, mi decisión",
    questionCount: 6, passingScore: 67, timeLimit: 15,
    randomizeQuestions: false, randomizeOptions: false, maxAttempts: 0, showExplanations: true,
    createdAt: now, updatedAt: now,
  });

  await db.collection("certificates").doc(`cert-${COURSE_ID}`).set({
    id: `cert-${COURSE_ID}`, courseId: COURSE_ID, title: "Certificado de finalización",
    threshold: 4, totalQuestions: 6,
    template:
      "Otorgado a {{nombre}} por completar el curso Mis datos, mi decisión.",
    created_at: now, updated_at: now,
  });

  console.log("✅ Curso 'Mis datos, mi decisión' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Mis datos, mi decisión");
  console.error(e);
  process.exit(1);
});
