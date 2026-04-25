import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";

const COURSE_ID = "grupo-de-profes";
const MODULE_ID = "mod-grupo-de-profes";
const QUIZ_ID = "quiz-grupo-de-profes";
const CERT_ID = "cert-grupo-de-profes";

async function main() {
  if (!getApps().length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!raw) {
      console.error(
        "❌ FIREBASE_SERVICE_ACCOUNT_JSON no está definido.\n" +
          "Corre el seed con la variable en el comando:\n\n" +
          "FIREBASE_SERVICE_ACCOUNT_JSON='$(cat ruta/a/serviceAccount.json)' " +
          "npx ts-node --project tsconfig.json scripts/seed-{nombre}.ts\n\n" +
          "O define la variable en tu .env.local antes de correr."
      );
      process.exit(1);
    }
    const serviceAccount = JSON.parse(raw);
    initializeApp({ credential: cert(serviceAccount) });
  }

  const db = getFirestore();

  await db.collection("courses").doc(COURSE_ID).set({
    id: COURSE_ID,
    title: "Lo que llega al grupo de profes",
    subtitle:
      "Desinformación en el aula — cómo responder sin perder el criterio",
    description:
      "Un estudiante llega al aula diciendo que ChatGPT le dijo que el Holocausto fue exagerado. El resto de la clase ya está buscando en sus celulares.",
    color: "#B85C00",
    level: "intermedio",
    duration: "90 minutos",
    pasos: 8,
    orden: 5,
    certificado: true,
    publicado: true,
    audiencias: ["docentes"],
    audienciaRestringida: true,
    casoHiloConductor:
      "Estudiante dice que ChatGPT le dijo que el Holocausto fue exagerado",
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    courseId: COURSE_ID,
    titulo: "Lo que llega al grupo de profes",
    orden: 1,
    color: "#B85C00",
    createdAt: FieldValue.serverTimestamp(),
  });

  const lessonIds = [
    "les-gdp-bienvenida",
    "les-gdp-caso",
    "les-gdp-emocion",
    "les-gdp-señales",
    "les-gdp-ia-limites",
    "les-gdp-kit",
    "les-gdp-gestionar",
    "les-gdp-decision",
  ];

  for (let i = 0; i < lessonIds.length; i++) {
    await db.collection("lessons").doc(lessonIds[i]).set({
      id: lessonIds[i],
      courseId: COURSE_ID,
      moduleId: MODULE_ID,
      orden: i + 1,
      createdAt: FieldValue.serverTimestamp(),
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID,
    courseId: COURSE_ID,
    titulo: "Autoevaluación final",
    umbral_aprobacion: 4,
    preguntas: [
      {
        id: 1,
        texto: "Según la teoría de inoculación, ¿qué es más efectivo?",
        opciones: [
          "Corregir la desinformación después de que circuló",
          "Ignorarla para no darle visibilidad",
          "Exponer al estudiante a la técnica de desinformación antes de que la encuentre",
          "Prohibir dispositivos en el aula",
        ],
        correcta: 2,
      },
      {
        id: 2,
        texto: "Cuando un estudiante comparte algo falso frente al grupo, ¿qué conviene primero?",
        opciones: [
          "Corregirlo públicamente de inmediato",
          "Pedir que apague el dispositivo",
          "Agradecer la pregunta y usarla como punto de partida",
          "Ignorarlo",
        ],
        correcta: 2,
      },
      {
        id: 3,
        texto: "¿Por qué ChatGPT puede generar contenido negacionista?",
        opciones: [
          "Fue diseñado con agenda política",
          "Genera texto probable basado en internet sin verificar veracidad",
          "Los estudiantes le hacen preguntas tendenciosas",
          "No fue entrenado en español",
        ],
        correcta: 1,
      },
      {
        id: 4,
        texto: "¿Qué es el efecto de rebote (backfire effect)?",
        opciones: [
          "Cuando la desinformación se vuelve viral al ser desmentida",
          "Cuando la corrección directa refuerza la creencia errónea",
          "Cuando los estudiantes comparten el desmentido",
          "Cuando el docente pierde autoridad",
        ],
        correcta: 1,
      },
      {
        id: 5,
        texto: "¿Qué diferencia una pregunta histórica legítima del negacionismo?",
        opciones: [
          "La pregunta legítima la hace el docente",
          "El negacionismo no tiene preguntas",
          "La pregunta legítima busca evidencia; el negacionismo busca crear duda donde hay consenso",
          "Solo los historiadores pueden hacer preguntas legítimas",
        ],
        correcta: 2,
      },
      {
        id: 6,
        texto: "Al cerrar una actividad sobre desinformación, ¿cuál es el mejor cierre?",
        opciones: [
          "Revelar qué era verdad y qué era falso",
          "Que los estudiantes practiquen la capacidad de evaluación para usarla solos",
          "Quiz de opción múltiple",
          "Nota en el cuaderno",
        ],
        correcta: 1,
      },
    ],
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "Lo que llega al grupo de profes",
    courseColor: "#B85C00",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base:
        "{nombre} completó el curso Lo que llega al grupo de profes de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log("✅ Seed completo: grupo-de-profes");
  console.log(`Course: ${COURSE_ID}`);
  console.log(`Module: ${MODULE_ID}`);
  console.log(`Lessons: ${lessonIds.length}`);
  console.log(`Quiz: ${QUIZ_ID}`);
  console.log(`Certificate: ${CERT_ID}`);
}

main().catch(console.error);
