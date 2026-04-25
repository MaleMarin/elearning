import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "cuentame-sin-asustarme";
const MODULE_ID = "mod-cuentame-sin-asustarme";
const QUIZ_ID = "quiz-cuentame-sin-asustarme";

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
    title: "Cuéntame sin asustarme",
    subtitle: "Cómo hablar de tecnología con personas mayores — sin condescendencia ni pánico",
    color: "#6C3483",
    duration: "90 minutos",
    pasos: 8,
    orden: 8,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    audienciaEspecial: "acompañantes de personas mayores",
    casoHiloConductor:
      "Mamá de 72 años no quiere usar WhatsApp por miedo pero comparte cadenas",
    objetivos: [
      "Distinguir miedo legítimo de barrera trabajable",
      "Comunicar sin condescendencia ni alarma",
      "Enseñar verificación básica sin ansiedad",
      "Identificar estafas frecuentes en personas mayores",
      "Acompañar sin reemplazar autonomía digital",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID, course_id: COURSE_ID, title: "Cuéntame sin asustarme",
    description: "Acompañamiento digital intergeneracional", order_index: 1, status: "published",
    created_at: now, updated_at: now,
  });

  const lessons = [
    ["cuentame-sin-asustarme-01", "La conversación que necesitas tener", "Caso inicial", 10],
    ["cuentame-sin-asustarme-02", "¿Qué sentiste?", "Reflexión emocional", 8],
    ["cuentame-sin-asustarme-03", "Lo que ve tu mamá que tú no ves", "Cambio de perspectiva", 10],
    ["cuentame-sin-asustarme-04", "Estafas más comunes en LATAM", "Patrones y protección", 12],
    ["cuentame-sin-asustarme-05", "Kit de acompañamiento", "5 principios", 15],
    ["cuentame-sin-asustarme-06", "Kit básico de 3 pasos", "Enseñanza práctica", 10],
    ["cuentame-sin-asustarme-07", "Conversaciones reales", "Simulador por escenarios", 12],
    ["cuentame-sin-asustarme-08", "Decisión final", "Cierre + autoevaluación", 13],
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
      id: "csa-q1",
      question: "¿Qué hace más vulnerables digitalmente a personas mayores?",
      options: [
        "Menor inteligencia",
        "No nacer con tecnología",
        "Confiar más en autoridades que suplantan estafas",
        "No querer aprender",
      ],
      correctAnswer: "Confiar más en autoridades que suplantan estafas",
    },
    {
      id: "csa-q2",
      question: "¿Qué frase nunca debes usar tras una estafa?",
      options: ["¿Cuándo fue?", "Todavía podemos hacer algo", "Ya te lo había dicho", "¿Qué pasó?"],
      correctAnswer: "Ya te lo había dicho",
    },
    {
      id: "csa-q3",
      question: "Objetivo del acompañamiento digital:",
      options: [
        "Que siempre te llamen",
        "Que dejen de usar teléfono",
        "Desarrollar autonomía con apoyo cuando haga falta",
        "Instalar mismas apps que hijos",
      ],
      correctAnswer: "Desarrollar autonomía con apoyo cuando haga falta",
    },
    {
      id: "csa-q4",
      question: "Señal más común en estafas dirigidas a mayores en LATAM:",
      options: [
        "Promesas de trabajo",
        "Urgencia + autoridad institucional",
        "Ofertas de viajes",
        "Concursos de fotografía",
      ],
      correctAnswer: "Urgencia + autoridad institucional",
    },
    {
      id: "csa-q5",
      question: "Ante \"el celular me va a hackear\", respuesta útil:",
      options: [
        "No, eso no pasa",
        "Tienes razón, mejor no lo uses",
        "¿Qué es específicamente lo que te preocupa?",
        "Es fácil, no te preocupes",
      ],
      correctAnswer: "¿Qué es específicamente lo que te preocupa?",
    },
    {
      id: "csa-q6",
      question: "Si recibe mensaje urgente de banco, ¿qué hacer?",
      options: [
        "Responder con datos",
        "Hacer clic en el link",
        "No hacer clic y llamar al número al reverso de la tarjeta",
        "Ignorar siempre mensajes del banco",
      ],
      correctAnswer: "No hacer clic y llamar al número al reverso de la tarjeta",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      ...q, courseId: COURSE_ID, moduleId: MODULE_ID, type: "multiple_choice",
      difficulty: "easy", explanation: "Respuesta basada en acompañamiento intergeneracional.",
      tags: [COURSE_ID, "autoevaluacion"], createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID, courseId: COURSE_ID, moduleId: MODULE_ID,
    title: "Autoevaluación final — Cuéntame sin asustarme",
    questionCount: 6, passingScore: 67, timeLimit: 15,
    randomizeQuestions: false, randomizeOptions: false, maxAttempts: 0, showExplanations: true,
    createdAt: now, updatedAt: now,
  });

  await db.collection("certificates").doc(`cert-${COURSE_ID}`).set({
    id: `cert-${COURSE_ID}`, courseId: COURSE_ID, title: "Certificado de finalización",
    threshold: 4, totalQuestions: 6,
    template:
      "Otorgado a {{nombre}} por completar el curso Cuéntame sin asustarme.",
    created_at: now, updated_at: now,
  });

  console.log("✅ Curso 'Cuéntame sin asustarme' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Cuéntame sin asustarme");
  console.error(e);
  process.exit(1);
});
