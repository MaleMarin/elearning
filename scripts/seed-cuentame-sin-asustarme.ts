import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { FieldValue } from "firebase-admin/firestore";

const COURSE_ID = "cuentame-sin-asustarme";
const MODULE_ID = "mod-cuentame-sin-asustarme";
const QUIZ_ID = "quiz-cuentame-sin-asustarme";
const CERT_ID = "cert-cuentame-sin-asustarme";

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
    title: "Cuéntame sin asustarme",
    subtitle:
      "Cómo hablar de tecnología con personas mayores sin condescendencia ni pánico",
    description:
      "Tu mamá de 72 años te llama asustada: una cadena dice que el gobierno va a cerrar las cuentas bancarias de quienes no actualicen sus datos antes del viernes. Ya es miércoles.",
    color: "#6C3483",
    level: "basico",
    duration: "90 minutos",
    pasos: 8,
    orden: 8,
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "cuidadores", "trabajadores_sociales"],
    audienciaEspecial: "acompañantes de personas mayores",
    casoHiloConductor:
      "Mamá asustada por cadena del gobierno sobre cuentas bancarias",
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    courseId: COURSE_ID,
    titulo: "Cuéntame sin asustarme",
    orden: 1,
    color: "#6C3483",
    createdAt: FieldValue.serverTimestamp(),
  });

  const lessonIds = [
    "les-csa-bienvenida",
    "les-csa-caso",
    "les-csa-emocion",
    "les-csa-perspectiva",
    "les-csa-estafas",
    "les-csa-kit",
    "les-csa-enseñar",
    "les-csa-decision",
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
        texto: "¿Qué hace más vulnerables digitalmente a las personas mayores?",
        opciones: [
          "Menor inteligencia que los jóvenes",
          "No haber nacido con tecnología",
          "Confiar más en autoridades institucionales, que es lo que suplantan las estafas",
          "No querer aprender cosas nuevas",
        ],
        correcta: 2,
      },
      {
        id: 2,
        texto: "¿Cuál frase nunca debes usar si una persona mayor cayó en una estafa?",
        opciones: [
          "¿Cuándo fue?",
          "Todavía podemos hacer algo",
          "Ya te lo había dicho",
          "¿Qué pasó?",
        ],
        correcta: 2,
      },
      {
        id: 3,
        texto: "El objetivo del acompañamiento digital a personas mayores es:",
        opciones: [
          "Que siempre te llamen antes de hacer cualquier cosa",
          "Que dejen de usar el teléfono para temas delicados",
          "Que desarrollen autonomía para verificar, con apoyo cuando necesiten",
          "Que instalen las mismas apps que sus hijos",
        ],
        correcta: 2,
      },
      {
        id: 4,
        texto: "¿Cuál es la señal más común en estafas a personas mayores en LATAM?",
        opciones: [
          "Promesas de trabajo bien pagado",
          "Urgencia + autoridad institucional (banco, gobierno, policía)",
          "Ofertas de viajes internacionales",
          "Concursos de fotografía",
        ],
        correcta: 1,
      },
      {
        id: 5,
        texto: "Cuando una persona mayor dice \"el celular me va a hackear\", la respuesta más útil es:",
        opciones: [
          "No, eso no pasa",
          "Tienes razón, mejor no lo uses",
          "¿Qué es específicamente lo que te preocupa?",
          "Es muy fácil, no te preocupes",
        ],
        correcta: 2,
      },
      {
        id: 6,
        texto: "¿Qué debe hacer una persona mayor si recibe mensaje urgente supuestamente de su banco?",
        opciones: [
          "Responder con sus datos para confirmar",
          "Hacer clic en el link para verificar",
          "No hacer clic — llamar al número al reverso de su tarjeta",
          "Ignorar todos los mensajes del banco",
        ],
        correcta: 2,
      },
    ],
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "Cuéntame sin asustarme",
    courseColor: "#6C3483",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base:
        "{nombre} completó el curso Cuéntame sin asustarme de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  console.log("✅ Seed completo: cuentame-sin-asustarme");
  console.log(`Course: ${COURSE_ID}`);
  console.log(`Module: ${MODULE_ID}`);
  console.log(`Lessons: ${lessonIds.length}`);
  console.log(`Quiz: ${QUIZ_ID}`);
  console.log(`Certificate: ${CERT_ID}`);
}

main().catch(console.error);
