import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "quien-hablo";
const MODULE_ID = "mod-quien-hablo";
const QUIZ_ID = "quiz-quien-hablo";

function initAdmin() {
  if (getApps().length > 0) return;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("Falta FIREBASE_SERVICE_ACCOUNT_JSON");
  const serviceAccount = JSON.parse(raw);
  initializeApp({ credential: cert(serviceAccount) });
}

async function run() {
  initAdmin();
  const db = getFirestore();
  const now = new Date().toISOString();

  await db.collection("courses").doc(COURSE_ID).set({
    id: COURSE_ID,
    title: "¿Quién habló?",
    subtitle: "Lo que pasa cuando la IA suena como alguien que conoces",
    description:
      "Un recorrido de 90 minutos alrededor de un caso real: te llega un audio de WhatsApp con la voz de tu mamá pidiendo dinero urgente. ¿Cómo sabes si es ella? ¿Cómo funciona la IA que puede clonar una voz? ¿Qué haces antes de actuar? Este módulo no genera miedo — te da herramientas concretas.",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    certificado: true,
    publicado: true,
    status: "published",
    orden: 2,
    color: "#023661",
    casoHiloConductor: "Audio de voz clonada por WhatsApp",
    objetivos: [
      "Entender cómo la IA puede clonar una voz humana",
      "Reconocer señales auditivas de voz sintética",
      "Aplicar el Kit de Verificación antes de actuar",
      "Saber qué hacer si recibes un audio sospechoso",
      "Explicarle esto a alguien de tu entorno sin generar pánico",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    course_id: COURSE_ID,
    title: "¿Quién habló?",
    description: "Caso de voz clonada con IA por WhatsApp",
    order_index: 1,
    status: "published",
    created_at: now,
    updated_at: now,
  });

  const lessons = [
    { id: "les-audio-inesperado", title: "Te llegó un audio", summary: "Caso interactivo con decisión inicial", estimated_minutes: 10, content: "Escuchas un audio urgente y eliges tu primera reacción.", order_index: 1 },
    { id: "les-que-sentiste", title: "¿Qué sentiste?", summary: "Reflexión emocional", estimated_minutes: 8, content: "Nombras la emoción que se activó antes de verificar.", order_index: 2 },
    { id: "les-escucha-de-nuevo", title: "Escucha de nuevo", summary: "Señales auditivas del caso", estimated_minutes: 10, content: "Analizas el audio con marcadores y señales concretas.", order_index: 3 },
    { id: "les-como-funciona-ia-voz", title: "Cómo funciona la IA que hace esto", summary: "Explicación simple en 4 etapas", estimated_minutes: 15, content: "Comprendes cómo se clona una voz sin tecnicismos.", order_index: 4 },
    { id: "les-kit-verificacion-ia", title: "Tu Kit de Verificación", summary: "Herramienta de 5 preguntas", estimated_minutes: 15, content: "Aplicas una matriz de señales para decidir con calma.", order_index: 5 },
    { id: "les-antes-de-actuar", title: "Antes de actuar", summary: "Hoja de decisión", estimated_minutes: 10, content: "Conviertes el análisis en una acción concreta y segura.", order_index: 6 },
    { id: "les-responder-sin-daño", title: "Responder sin hacer daño", summary: "Guía VAR para comunicar sin pánico", estimated_minutes: 10, content: "Aprendes a avisar sin amplificar miedo ni ruido.", order_index: 7 },
    { id: "les-decision-quien-hablo", title: "Tu decisión final", summary: "Cierre del caso + autoevaluación", estimated_minutes: 10, content: "Comparas tu decisión inicial y final con evidencia.", order_index: 8 },
  ];

  for (const lesson of lessons) {
    await db.collection("lessons").doc(lesson.id).set({
      id: lesson.id,
      module_id: MODULE_ID,
      title: lesson.title,
      summary: lesson.summary,
      content: lesson.content,
      estimated_minutes: lesson.estimated_minutes,
      order_index: lesson.order_index,
      status: "published",
      created_at: now,
      updated_at: now,
    });
  }

  const questions = [
    {
      id: "qh-q1",
      question: "¿Cuánto audio real de una persona necesita la IA para clonar su voz hoy?",
      options: ["Al menos 1 hora de grabación", "30 minutos de conversación", "Aproximadamente 3 segundos", "Solo funciona con famosos o políticos"],
      correctAnswer: "Aproximadamente 3 segundos",
      explanation: "Los modelos actuales pueden aproximar una voz con fragmentos muy breves.",
    },
    {
      id: "qh-q2",
      question: "¿Cuál es la señal más común en los audios clonados por IA?",
      options: ["Hablan en otro idioma", "El número siempre está guardado en tus contactos", "La respiración suena artificial y el ritmo es demasiado constante", "La calidad del audio es muy mala"],
      correctAnswer: "La respiración suena artificial y el ritmo es demasiado constante",
      explanation: "El ritmo plano y la respiración extraña son señales frecuentes.",
    },
    {
      id: "qh-q3",
      question: "Recibes un audio urgente de un número desconocido que suena como tu mamá. ¿Qué haces primero?",
      options: ["Transfieres el dinero y verificas después", "Llamas al número de siempre de tu mamá", "Le respondes por WhatsApp para confirmar", "Le preguntas el nombre de tu mascota"],
      correctAnswer: "Llamas al número de siempre de tu mamá",
      explanation: "La verificación fuera del canal sospechoso es la más fiable.",
    },
    {
      id: "qh-q4",
      question: "¿Por qué las estafas de voz con IA no usan tu nombre?",
      options: ["Porque no saben cómo te llamas", "Porque los nombres propios son difíciles de sintetizar con precisión", "Porque las leyes lo prohíben", "Porque prefieren ser formales"],
      correctAnswer: "Porque los nombres propios son difíciles de sintetizar con precisión",
      explanation: "Evitar nombres reduce el riesgo de sonar poco natural.",
    },
    {
      id: "qh-q5",
      question: "¿Cuál es la forma más efectiva de verificar si un audio es real?",
      options: ["Usar una aplicación de detección de IA", "Escucharlo varias veces con atención", "Llamar directamente a la persona por su número habitual", "Preguntarle su fecha de nacimiento por WhatsApp"],
      correctAnswer: "Llamar directamente a la persona por su número habitual",
      explanation: "Es la validación más simple y robusta.",
    },
    {
      id: "qh-q6",
      question: "Si confirmas que recibiste una estafa de voz clonada, ¿qué NO deberías hacer?",
      options: ["Guardar los mensajes como evidencia", "Reportarlo a las autoridades", "Reenviar el audio a tu red para que \"vean cómo suena\"", "Avisar a personas cercanas que podrían recibir el mismo audio"],
      correctAnswer: "Reenviar el audio a tu red para que \"vean cómo suena\"",
      explanation: "Reenviar el audio amplifica el contenido fraudulento.",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      id: q.id,
      courseId: COURSE_ID,
      moduleId: MODULE_ID,
      question: q.question,
      type: "multiple_choice",
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      difficulty: "easy",
      tags: ["quien-hablo", "voz-ia", "autoevaluacion"],
      createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID,
    courseId: COURSE_ID,
    moduleId: MODULE_ID,
    title: "Autoevaluación final — ¿Quién habló?",
    questionCount: 6,
    passingScore: 67,
    timeLimit: 15,
    randomizeQuestions: false,
    randomizeOptions: false,
    maxAttempts: 0,
    showExplanations: true,
    createdAt: now,
    updatedAt: now,
  });

  await db.collection("certificates").doc(`cert-${COURSE_ID}`).set({
    id: `cert-${COURSE_ID}`,
    courseId: COURSE_ID,
    title: "Certificado de finalización",
    threshold: 4,
    totalQuestions: 6,
    template: "Otorgado a {{nombre}} por completar el curso ¿Quién habló? y aplicar verificación responsable.",
    created_at: now,
    updated_at: now,
  });

  console.log("✅ Curso '¿Quién habló?' creado");
  console.log("   Course ID: quien-hablo");
  console.log("   Lecciones: 8");
  console.log("   Quiz: 6 preguntas, umbral 4/6");
  console.log("   Para ejecutar:");
  console.log("   npx ts-node scripts/seed-quien-hablo.ts");
}

run().catch((error) => {
  console.error("❌ Error al crear curso ¿Quién habló?");
  console.error(error);
  process.exit(1);
});
