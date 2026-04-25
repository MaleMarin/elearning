import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";

const COURSE_ID = "clima-sin-catastrofe";
const MODULE_ID = "mod-clima-sin-catastrofe";
const QUIZ_ID = "quiz-clima-sin-catastrofe";
const CERT_ID = "cert-clima-sin-catastrofe";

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
    title: "Clima sin catástrofe",
    subtitle:
      "Cómo evaluar información climática sin negacionismo ni alarmismo",
    description:
      "Una nota viral dice que el volcán Villarrica emitió más CO₂ en una erupción que todos los autos del mundo en 100 años. ¿Es verdad?",
    color: "#145A32",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    orden: 7,
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "docentes", "activistas"],
    casoHiloConductor:
      "Nota viral: volcán emite más CO₂ que todos los autos del mundo",
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    courseId: COURSE_ID,
    titulo: "Clima sin catástrofe",
    orden: 1,
    color: "#145A32",
    createdAt: FieldValue.serverTimestamp(),
  });

  const lessonIds = [
    "les-csc-bienvenida",
    "les-csc-caso",
    "les-csc-emocion",
    "les-csc-señales",
    "les-csc-tecnicas",
    "les-csc-kit",
    "les-csc-comunicar",
    "les-csc-decision",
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
        texto: "¿Cuánto CO₂ emiten los volcanes comparado con la actividad humana?",
        opciones: [
          "Los volcanes emiten más",
          "Son cantidades equivalentes",
          "Los volcanes emiten aproximadamente 180 veces menos",
          "Los volcanes no emiten CO₂",
        ],
        correcta: 2,
      },
      {
        id: 2,
        texto: "¿Qué porcentaje de climatólogos publicados coincide en que el cambio climático es causado por humanos?",
        opciones: ["51%", "75%", "97%", "100%"],
        correcta: 2,
      },
      {
        id: 3,
        texto: "¿Qué es la inoculación en educación climática?",
        opciones: [
          "Vacunarse para estudiar mejor",
          "Exponer al estudiante a versiones débiles de la desinformación y sus técnicas antes de encontrarla",
          "Prohibir acceso a información negacionista",
          "Solo enseñar datos positivos",
        ],
        correcta: 1,
      },
      {
        id: 4,
        texto: "¿Cuál técnica negacionista es más difícil de detectar?",
        opciones: [
          "La conspiración",
          "La catástrofe inventada",
          "El dato real en un contexto falso",
          "La falsa equivalencia científica",
        ],
        correcta: 2,
      },
      {
        id: 5,
        texto: "¿Por qué el catastrofismo climático también puede ser problema de comunicación?",
        opciones: [
          "Porque el cambio climático no es tan grave",
          "Porque puede producir parálisis y eco-ansiedad en lugar de acción informada",
          "Porque le da argumentos a los negacionistas",
          "Porque está prohibido por la OMS",
        ],
        correcta: 1,
      },
      {
        id: 6,
        texto: "¿Cuál es una fuente confiable para verificar afirmaciones climáticas?",
        opciones: [
          "Un blog de ecologismo radical",
          "Una publicación de empresa petrolera",
          "Climate Feedback — verificador especializado",
          "Comentarios de científicos en Twitter",
        ],
        correcta: 2,
      },
    ],
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "Clima sin catástrofe",
    courseColor: "#145A32",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base:
        "{nombre} completó el curso Clima sin catástrofe de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log("✅ Seed completo: clima-sin-catastrofe");
  console.log(`Course: ${COURSE_ID}`);
  console.log(`Module: ${MODULE_ID}`);
  console.log(`Lessons: ${lessonIds.length}`);
  console.log(`Quiz: ${QUIZ_ID}`);
  console.log(`Certificate: ${CERT_ID}`);
}

main().catch(console.error);
