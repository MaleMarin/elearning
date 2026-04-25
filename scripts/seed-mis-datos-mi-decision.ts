import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";

const COURSE_ID = "mis-datos-mi-decision";
const MODULE_ID = "mod-mis-datos-mi-decision";
const QUIZ_ID = "quiz-mis-datos-mi-decision";
const CERT_ID = "cert-mis-datos-mi-decision";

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
    title: "Mis datos, mi decisión",
    subtitle: "Lo que saben de ti las aplicaciones — y qué puedes controlar",
    description:
      "Estabas hablando en voz alta sobre comprar una caminadora. No buscaste nada. A los 10 minutos aparece un anuncio de caminadoras en Instagram.",
    color: "#1A5276",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    orden: 6,
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "personas_mayores", "municipios"],
    casoHiloConductor: "Anuncio que aparece después de conversación en voz alta",
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    courseId: COURSE_ID,
    titulo: "Mis datos, mi decisión",
    orden: 1,
    color: "#1A5276",
    createdAt: FieldValue.serverTimestamp(),
  });

  const lessonIds = [
    "les-mdd-bienvenida",
    "les-mdd-caso",
    "les-mdd-emocion",
    "les-mdd-como-funciona",
    "les-mdd-kit-privacidad",
    "les-mdd-politicas",
    "les-mdd-derechos",
    "les-mdd-decision",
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
        texto: "¿Por qué es más probable que un anuncio coincidente venga del algoritmo y no del micrófono?",
        opciones: [
          "Los micrófonos no funcionan en teléfonos modernos",
          "Activar el micrófono constantemente consume batería y sería detectable",
          "Las empresas tienen prohibido usar el micrófono",
          "La tecnología de voz no existe en teléfonos",
        ],
        correcta: 1,
      },
      {
        id: 2,
        texto: "¿Qué significa privacidad por diseño?",
        opciones: [
          "Que las apps tienen colores amigables",
          "Que la protección de datos se incorpora desde el inicio del desarrollo",
          "Que el usuario diseña sus configuraciones",
          "Que la app tiene un logo de candado",
        ],
        correcta: 1,
      },
      {
        id: 3,
        texto: "En Chile, si quieres que una empresa elimine tus datos, ¿qué derecho ejerces?",
        opciones: [
          "Derecho al silencio",
          "Derecho de cancelación bajo la ley 19.628",
          "Derecho de autor",
          "Derecho de acceso a información pública",
        ],
        correcta: 1,
      },
      {
        id: 4,
        texto: "¿Qué configuración de privacidad es más importante en un teléfono?",
        opciones: [
          "Apagar el Bluetooth siempre",
          "No instalar apps gratuitas",
          "Revisar qué apps tienen acceso a ubicación, micrófono y contactos",
          "Usar solo redes WiFi públicas",
        ],
        correcta: 2,
      },
      {
        id: 5,
        texto: "¿Qué es el consentimiento informado en privacidad digital?",
        opciones: [
          "Que la empresa te informa qué datos recopila y para qué, antes de que aceptes",
          "Que el usuario firma documento notarial",
          "Que la app tiene política de privacidad aunque sea larga",
          "Que el gobierno aprueba la política",
        ],
        correcta: 0,
      },
      {
        id: 6,
        texto: "¿Por qué leer completa una política de privacidad no es solución práctica?",
        opciones: [
          "Están en inglés",
          "Tienen copyright",
          "Son deliberadamente largas y técnicas — nadie tiene tiempo ni contexto para leerlas",
          "Solo aplican en la Unión Europea",
        ],
        correcta: 2,
      },
    ],
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "Mis datos, mi decisión",
    courseColor: "#1A5276",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base:
        "{nombre} completó el curso Mis datos, mi decisión de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log("✅ Seed completo: mis-datos-mi-decision");
  console.log(`Course: ${COURSE_ID}`);
  console.log(`Module: ${MODULE_ID}`);
  console.log(`Lessons: ${lessonIds.length}`);
  console.log(`Quiz: ${QUIZ_ID}`);
  console.log(`Certificate: ${CERT_ID}`);
}

main().catch(console.error);
