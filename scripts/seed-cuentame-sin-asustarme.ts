import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "cuentame-sin-asustarme";
const MODULE_ID = "mod-cuentame-sin-asustarme";
const QUIZ_ID = "quiz-cuentame-sin-asustarme";
const CERT_ID = "cert-cuentame-sin-asustarme";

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
    audiencias: ["adultos", "cuidadores", "trabajadores_sociales"],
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
    fuentes: [
      "Kaspersky LATAM 2024 — fraudes digitales adultos mayores",
      "PAHO — barreras de salud digital en adultos mayores",
      "MIT Civic Media — privacidad y autonomía en LATAM",
      "danah boyd — It's Complicated",
      "UNESCO Lifelong Learning — principios de educación de adultos",
      "CONDUSEF México + PDI Chile — tipos de estafa más comunes",
    ],
    estafas_latam: [
      "Bancaria — tu cuenta será bloqueada",
      "Familiar en problema — voz clonada con IA",
      "Premio — ganaste algo de una empresa",
      "Actualización — actualice sus datos o perderá acceso",
      "Inversión — multiplica tu dinero con criptomonedas",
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

  const quiz = {
    id: QUIZ_ID,
    courseId: COURSE_ID,
    titulo: "Autoevaluación final",
    umbral_aprobacion: 4,
    preguntas: [
      { id: 1, texto: "¿Qué hace más vulnerables digitalmente a las personas mayores?", opciones: ["Menor inteligencia que los jóvenes", "No haber nacido con tecnología", "Confiar más en autoridades institucionales, que es lo que suplantan las estafas", "No querer aprender cosas nuevas"], correcta: 2 },
      { id: 2, texto: "¿Cuál frase nunca debes usar si una persona mayor cayó en una estafa?", opciones: ["¿Cuándo fue?", "Todavía podemos hacer algo", "Ya te lo había dicho", "¿Qué pasó?"], correcta: 2 },
      { id: 3, texto: "El objetivo del acompañamiento digital a personas mayores es:", opciones: ["Que siempre te llamen antes de hacer cualquier cosa", "Que dejen de usar el teléfono para temas delicados", "Que desarrollen autonomía para verificar, con apoyo cuando necesiten", "Que instalen las mismas apps que sus hijos"], correcta: 2 },
      { id: 4, texto: "¿Cuál es la señal más común en estafas a personas mayores en LATAM?", opciones: ["Promesas de trabajo bien pagado", "Urgencia + autoridad institucional (banco, gobierno, policía)", "Ofertas de viajes internacionales", "Concursos de fotografía"], correcta: 1 },
      { id: 5, texto: "Cuando una persona mayor dice \"el celular me va a hackear\", la respuesta más útil es:", opciones: ["No, eso no pasa", "Tienes razón, mejor no lo uses", "¿Qué es específicamente lo que te preocupa?", "Es muy fácil, no te preocupes"], correcta: 2 },
      { id: 6, texto: "¿Qué debe hacer una persona mayor si recibe mensaje urgente supuestamente de su banco?", opciones: ["Responder con sus datos para confirmar", "Hacer clic en el link para verificar", "No hacer clic — llamar al número al reverso de su tarjeta", "Ignorar todos los mensajes del banco"], correcta: 2 }
    ],
    questionCount: 6,
    passingScore: 67,
    created_at: now,
    updated_at: now,
  };
  await db.collection("quizzes").doc(QUIZ_ID).set(quiz);

  await db.collection("certificates").doc(CERT_ID).set({
    id: CERT_ID,
    courseId: COURSE_ID,
    courseTitle: "Cuéntame sin asustarme",
    courseColor: "#6C3483",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base: "{nombre} completó el curso Cuéntame sin asustarme de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    created_at: now,
    updated_at: now,
  });

  console.log("✅ Curso 'Cuéntame sin asustarme' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Cuéntame sin asustarme");
  console.error(e);
  process.exit(1);
});
