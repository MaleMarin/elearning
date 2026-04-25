import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";

const COURSE_ID = "el-que-mas-grita";
const MODULE_ID = "mod-el-que-mas-grita";
const QUIZ_ID = "quiz-el-que-mas-grita";
const CERT_ID = "cert-el-que-mas-grita";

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
    id: "el-que-mas-grita",
    title: "El que más grita",
    subtitle: "Cómo los algoritmos deciden lo que ves — y qué puedes hacer",
    description:
      "Dos vecinas, el mismo barrio, el mismo teléfono. Lo que ven en sus redes: completamente diferente.",
    color: "#1B6B3A",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    orden: 3,
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "jovenes", "docentes"],
    casoHiloConductor:
      "Dos vecinas ven resultados distintos buscando lo mismo",
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    courseId: COURSE_ID,
    titulo: "El que más grita",
    orden: 1,
    color: "#1B6B3A",
    createdAt: FieldValue.serverTimestamp(),
  });

  const lessonIds = [
    "les-egmg-bienvenida",
    "les-egmg-caso",
    "les-egmg-emocion",
    "les-egmg-aprende",
    "les-egmg-burbuja",
    "les-egmg-kit",
    "les-egmg-acciones",
    "les-egmg-decision",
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
        texto: "¿Cuál es el objetivo principal de un algoritmo de red social?",
        opciones: [
          "Mostrarte la información más verdadera",
          "Ordenar el contenido por fecha",
          "Maximizar el tiempo que pasas en la plataforma",
          "Protegerte de contenido dañino",
        ],
        correcta: 2,
      },
      {
        id: 2,
        texto: "¿Qué diferencia a una burbuja de filtro de una cámara de eco?",
        opciones: [
          "Son lo mismo",
          "La burbuja la produce el algoritmo; la cámara la construyen tus elecciones",
          "La cámara es producida por el algoritmo",
          "Solo afecta a personas mayores",
        ],
        correcta: 1,
      },
      {
        id: 3,
        texto: "Según el Reuters Institute, ¿qué produce generalmente el uso de redes sociales?",
        opciones: [
          "Menos diversidad de fuentes",
          "Mayor diversidad de fuentes",
          "La misma diversidad que sin redes",
          "Solo contenido de un partido",
        ],
        correcta: 1,
      },
      {
        id: 4,
        texto: "¿Por qué compartir algo para criticarlo puede ser contraproducente?",
        opciones: [
          "El algoritmo lo cuenta como interacción positiva y lo amplifica",
          "Los seguidores nunca leen críticas",
          "Las plataformas eliminan el contenido crítico",
          "Solo funciona con famosos",
        ],
        correcta: 0,
      },
      {
        id: 5,
        texto: "¿Cuál es la emoción más amplificada por los algoritmos?",
        opciones: ["Tristeza", "Alegría", "Calma", "Indignación"],
        correcta: 3,
      },
      {
        id: 6,
        texto: "¿Cuál acción ayuda más a diversificar lo que ves?",
        opciones: [
          "Usar más tiempo las redes",
          "Seguir solo fuentes que confirmen tus creencias",
          "Buscar el mismo tema en modo incógnito para comparar",
          "Reportar todo el contenido que no te guste",
        ],
        correcta: 2,
      },
    ],
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "El que más grita",
    courseColor: "#1B6B3A",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base:
        "{nombre} completó el curso El que más grita de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log("✅ Seed completo: el-que-mas-grita");
  console.log(`Course: ${COURSE_ID}`);
  console.log(`Module: ${MODULE_ID}`);
  console.log(`Lessons: ${lessonIds.length}`);
  console.log(`Quiz: ${QUIZ_ID}`);
  console.log(`Certificate: ${CERT_ID}`);
}

main().catch(console.error);
