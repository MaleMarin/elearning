import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "antes-de-compartir";
const MODULE_ID = "mod-antes-de-compartir";
const QUIZ_ID = "quiz-antes-de-compartir";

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
    title: "Antes de Compartir",
    subtitle: "Lo que pasa entre que ves algo y lo reenvías",
    description:
      "Un recorrido práctico de 90 minutos. Trabajas un solo caso real desde el principio hasta el final: ves una publicación ambigua, identificas qué te hizo reaccionar, aprendes a observar señales, aplicas el Kit de Pausa y tomas una decisión fundamentada.",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    certificado: true,
    publicado: true,
    status: "published",
    orden: 1,
    color: "#DB5227",
    casoHiloConductor: "Artemis II",
    objetivos: [
      "Reconocer qué emoción te activa antes de reaccionar",
      "Identificar señales que fabrican urgencia y pánico",
      "Aplicar el Kit de Pausa antes de compartir",
      "Usar la estructura VMV para responder sin amplificar errores",
      "Tomar una decisión fundamentada con evidencia disponible",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    course_id: COURSE_ID,
    title: "Antes de Compartir",
    description: "Caso Artemis II de principio a fin",
    order_index: 1,
    status: "published",
    created_at: now,
    updated_at: now,
  });

  const lessons = [
    {
      id: "les-te-llego-esto",
      title: "Te llegó esto",
      summary: "Caso interactivo con decisión inicial",
      estimated_minutes: 10,
      content:
        "Presentamos la publicación de Artemis II y registramos tu primera decisión sin corregirte todavía.",
      order_index: 1,
    },
    {
      id: "les-lo-que-te-hizo-reaccionar",
      title: "Lo que te hizo reaccionar",
      summary: "Reflexión guiada + emoción principal",
      estimated_minutes: 8,
      content:
        "Identifica qué emoción se activó antes de verificar: apuro, preocupación, desconfianza, curiosidad o alarma.",
      order_index: 2,
    },
    {
      id: "les-mira-mejor",
      title: "Mira mejor antes de creer",
      summary: "Análisis guiado de señales",
      estimated_minutes: 10,
      content:
        "Revisamos frases clave del caso para separar hechos, inferencias y conclusiones sin evidencia.",
      order_index: 3,
    },
    {
      id: "les-asi-se-fabrica-el-panico",
      title: "Así se fabrica el pánico",
      summary: "Diferencias entre desinformación y descontexto",
      estimated_minutes: 12,
      content:
        "No todo error es desinformación. Revisamos cómo emociones y urgencia empujan a compartir sin verificar.",
      order_index: 4,
    },
    {
      id: "les-kit-de-pausa",
      title: "Tu Kit de Pausa",
      summary: "Herramienta de 5 preguntas",
      estimated_minutes: 15,
      content:
        "Aplicas el kit con categorías claro, dudoso y falta información para ordenar la evidencia disponible.",
      order_index: 5,
    },
    {
      id: "les-laboratorio-verificacion",
      title: "Laboratorio de verificación",
      summary: "Hoja de decisión con base en el kit",
      estimated_minutes: 15,
      content:
        "Con la matriz de decisión eliges si no compartir, verificar más, compartir con contexto o responder sin amplificar.",
      order_index: 6,
    },
    {
      id: "les-responder-sin-eco",
      title: "Responder sin hacer eco",
      summary: "Microguía y simulador VMV",
      estimated_minutes: 12,
      content:
        "Practicas el modelo Verdad - Mito breve - Verdad reforzada para evitar el efecto megáfono.",
      order_index: 7,
    },
    {
      id: "les-decision-final",
      title: "Tu decisión final",
      summary: "Cierre del caso y reflexión final",
      estimated_minutes: 10,
      content:
        "Comparas la decisión inicial con tu decisión final fundamentada y pasas a la autoevaluación.",
      order_index: 8,
    },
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
      id: "adc-q1",
      question:
        "¿Qué vuelve especialmente riesgosa a la desinformación?",
      options: [
        "Que siempre está escrita con mala ortografía",
        "Que apela a reacciones rápidas y emocionales antes de verificar",
        "Que solo circula en temas políticos",
        "Que se publica únicamente en medios grandes",
      ],
      correctAnswer:
        "Que apela a reacciones rápidas y emocionales antes de verificar",
      explanation:
        "La velocidad emocional reduce el tiempo de verificación y aumenta el error.",
    },
    {
      id: "adc-q2",
      question:
        "Antes de compartir un contenido dudoso, ¿qué conviene hacer primero?",
      options: [
        "Reenviarlo solo a personas conocidas",
        "Guardarlo para revisarlo semanas después",
        "Identificar qué afirma y revisar de dónde viene",
        "Responder de inmediato para desmentirlo",
      ],
      correctAnswer: "Identificar qué afirma y revisar de dónde viene",
      explanation: "Primero se define la afirmación y su origen verificable.",
    },
    {
      id: "adc-q3",
      question:
        "¿Qué significa que una fuente sea familiar pero no necesariamente confiable?",
      options: [
        "Que una persona conocida siempre tiene razón",
        "Que la cercanía afectiva no garantiza que la información sea correcta",
        "Que los mensajes de amistades no se pueden verificar",
        "Que solo los medios tradicionales son confiables",
      ],
      correctAnswer:
        "Que la cercanía afectiva no garantiza que la información sea correcta",
      explanation:
        "Confiar en la persona no reemplaza la verificación de la evidencia.",
    },
    {
      id: "adc-q4",
      question: "¿Cuál es el riesgo principal del efecto megáfono?",
      options: [
        "Que la respuesta sea demasiado corta",
        "Que el mensaje pierda formalidad",
        "Que, al desmentir, aumente la circulación del mito",
        "Que el contenido ya no pueda borrarse",
      ],
      correctAnswer: "Que, al desmentir, aumente la circulación del mito",
      explanation:
        "Si repites o amplificas el mensaje original, el mito gana alcance.",
    },
    {
      id: "adc-q5",
      question: "¿Qué estructura propone el modelo VMV?",
      options: [
        "Mito - verdad - mito",
        "Verdad - mito breve - verdad reforzada",
        "Duda - opinión - enlace",
        "Pregunta - ejemplo - cierre emocional",
      ],
      correctAnswer: "Verdad - mito breve - verdad reforzada",
      explanation:
        "Empieza y termina con evidencia, dejando el mito en segundo plano.",
    },
    {
      id: "adc-q6",
      question:
        "Si no tienes evidencia suficiente, ¿cuál es la mejor salida?",
      options: [
        "Compartir igual, pero con una advertencia",
        "No compartir todavía y seguir verificando",
        "Pedir a otras personas que lo compartan",
        "Publicarlo solo en grupos pequeños",
      ],
      correctAnswer: "No compartir todavía y seguir verificando",
      explanation:
        "Pausar evita amplificación prematura y permite confirmar.",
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
      tags: ["antes-de-compartir", "autoevaluacion", "artemis-ii"],
      createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID,
    courseId: COURSE_ID,
    moduleId: MODULE_ID,
    title: "Autoevaluación final — Antes de Compartir",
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
    template:
      "Otorgado a {{nombre}} por completar el curso Antes de Compartir con criterio y evidencia.",
    created_at: now,
    updated_at: now,
  });

  console.log("✅ Curso 'Antes de Compartir' creado");
  console.log("   Course ID: antes-de-compartir");
  console.log("   Lecciones: 8");
  console.log("   Quiz: 6 preguntas, umbral 4/6");
  console.log("   Para ejecutar: npx ts-node scripts/seed-antes-de-compartir.ts");
}

run().catch((error) => {
  console.error("❌ Error al crear curso Antes de Compartir");
  console.error(error);
  process.exit(1);
});
