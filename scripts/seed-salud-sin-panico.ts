import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";

const COURSE_ID = "salud-sin-panico";
const MODULE_ID = "mod-salud-sin-panico";
const QUIZ_ID = "quiz-salud-sin-panico";
const CERT_ID = "cert-salud-sin-panico";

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
    title: "Salud sin pánico",
    subtitle: "Cómo evaluar información de salud antes de creer o compartir",
    description:
      "Un audio de WhatsApp dice que el limón con bicarbonato cura la infección de orina. Tu abuela ya lo está tomando.",
    color: "#7B2D8B",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    orden: 4,
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "personas_mayores", "cuidadores"],
    casoHiloConductor:
      "Audio WhatsApp: limón con bicarbonato cura infección de orina",
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    courseId: COURSE_ID,
    titulo: "Salud sin pánico",
    orden: 1,
    color: "#7B2D8B",
    createdAt: FieldValue.serverTimestamp(),
  });

  const lessonIds = [
    "les-ssp-bienvenida",
    "les-ssp-caso",
    "les-ssp-emocion",
    "les-ssp-señales",
    "les-ssp-tipos",
    "les-ssp-kit",
    "les-ssp-responder",
    "les-ssp-decision",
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
        texto: "La desinformación médica más efectiva normalmente incluye:",
        opciones: [
          "Datos estadísticos precisos",
          "Fuente aparente + caso personal + crítica a la medicina",
          "Imágenes de laboratorio",
          "Solo testimonios sin contexto",
        ],
        correcta: 1,
      },
      {
        id: 2,
        texto: "¿Por qué un caso personal no es evidencia médica?",
        opciones: [
          "Porque la persona puede mentir",
          "Porque un caso no permite saber si funcionó por el remedio u otras razones",
          "Porque solo los médicos dan testimonios válidos",
          "Porque los casos siempre exageran",
        ],
        correcta: 1,
      },
      {
        id: 3,
        texto: "¿Por qué la desinformación en WhatsApp es resistente a la corrección?",
        opciones: [
          "WhatsApp no tiene moderación",
          "Llega de personas en las que confiamos",
          "Solo circula entre personas mayores",
          "WhatsApp bloquea los desmentidos",
        ],
        correcta: 1,
      },
      {
        id: 4,
        texto: "¿Cuál es la forma más efectiva de responder a un familiar con remedio sin evidencia?",
        opciones: [
          "Decirle que es falso de inmediato",
          "No decir nada para no pelear",
          "Preguntar con curiosidad y ofrecer buscar juntos",
          "Compartir otro remedio alternativo mejor",
        ],
        correcta: 2,
      },
      {
        id: 5,
        texto: "¿Qué significa que algo no tiene efectos secundarios?",
        opciones: [
          "Que es completamente seguro",
          "Que no ha sido suficientemente estudiado para conocer sus efectos",
          "Que fue probado en laboratorio",
          "Que la OMS lo aprobó",
        ],
        correcta: 1,
      },
      {
        id: 6,
        texto: "¿Cuál frase en un audio de salud es señal de alerta más alta?",
        opciones: [
          "Esto es lo que recomienda mi médico",
          "Hay estudios que sugieren beneficios",
          "Los laboratorios no quieren que sepas esto",
          "Hay personas a las que les ayudó",
        ],
        correcta: 2,
      },
    ],
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "Salud sin pánico",
    courseColor: "#7B2D8B",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base:
        "{nombre} completó el curso Salud sin pánico de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log("✅ Seed completo: salud-sin-panico");
  console.log(`Course: ${COURSE_ID}`);
  console.log(`Module: ${MODULE_ID}`);
  console.log(`Lessons: ${lessonIds.length}`);
  console.log(`Quiz: ${QUIZ_ID}`);
  console.log(`Certificate: ${CERT_ID}`);
}

main().catch(console.error);
