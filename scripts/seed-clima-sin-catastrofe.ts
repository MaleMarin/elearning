import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "clima-sin-catastrofe";
const MODULE_ID = "mod-clima-sin-catastrofe";
const QUIZ_ID = "quiz-clima-sin-catastrofe";
const CERT_ID = "cert-clima-sin-catastrofe";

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
    title: "Clima sin catástrofe",
    subtitle: "Cómo evaluar información sobre cambio climático — sin negacionismo ni alarmismo",
    color: "#145A32",
    duration: "90 minutos",
    pasos: 8,
    orden: 7,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "docentes", "activistas"],
    casoHiloConductor: "Nota viral: el volcán emite más CO₂ que todos los autos del mundo",
    objetivos: [
      "Distinguir negacionismo de escepticismo legítimo",
      "Identificar 5 técnicas del negacionismo climático",
      "Evaluar afirmaciones con fuentes verificables",
      "Comunicar clima sin alarmismo ni minimización",
      "Responder conversaciones difíciles sobre cambio climático",
    ],
    fuentes: [
      "UNESCO MGIEP Noviembre 2025 — curso gratuito desinformación climática",
      "NOAA Climate.gov — misconception-based learning",
      "Cook y Lewandowsky 2017 — Science — inoculation theory",
      "PLOS Climate Octubre 2025 — critical thinking y empatía",
      "Skeptical Science — Cranky Uncle — 5 técnicas negacionismo",
      "IPCC — 97% consenso científico",
    ],
    tecnicas_negacionismo: [
      "Falsa equivalencia científica",
      "La causa natural",
      "La catástrofe inventada",
      "La conspiración",
      "El dato real en contexto falso",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID, course_id: COURSE_ID, title: "Clima sin catástrofe",
    description: "Verificación climática con evidencia y contexto", order_index: 1, status: "published",
    created_at: now, updated_at: now,
  });

  const lessons = [
    ["clima-sin-catastrofe-01", "Te llegó esta nota", "Caso inicial", 10],
    ["clima-sin-catastrofe-02", "¿Qué sentiste?", "Reflexión", 8],
    ["clima-sin-catastrofe-03", "Mira mejor la afirmación", "Señales y contexto", 10],
    ["clima-sin-catastrofe-04", "Las 5 técnicas del negacionismo", "Cranky uncle", 15],
    ["clima-sin-catastrofe-05", "Kit de verificación climática", "5 preguntas", 15],
    ["clima-sin-catastrofe-06", "Antes de compartir", "Hoja de decisión", 10],
    ["clima-sin-catastrofe-07", "Comunicar sin catástrofe", "Verdad contextualizada", 10],
    ["clima-sin-catastrofe-08", "Decisión final", "Cierre y autoevaluación", 12],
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
      { id: 1, texto: "¿Cuánto CO₂ emiten los volcanes comparado con la actividad humana?", opciones: ["Los volcanes emiten más", "Son cantidades equivalentes", "Los volcanes emiten aproximadamente 180 veces menos", "Los volcanes no emiten CO₂"], correcta: 2 },
      { id: 2, texto: "¿Qué porcentaje de climatólogos publicados coincide en que el cambio climático es causado por humanos?", opciones: ["51%", "75%", "97%", "100%"], correcta: 2 },
      { id: 3, texto: "¿Qué es la inoculación en educación climática?", opciones: ["Vacunarse para estudiar mejor", "Exponer al estudiante a versiones débiles de la desinformación y sus técnicas antes de encontrarla", "Prohibir acceso a información negacionista", "Solo enseñar datos positivos"], correcta: 1 },
      { id: 4, texto: "¿Cuál técnica negacionista es más difícil de detectar?", opciones: ["La conspiración", "La catástrofe inventada", "El dato real en un contexto falso", "La falsa equivalencia científica"], correcta: 2 },
      { id: 5, texto: "¿Por qué el catastrofismo climático también puede ser problema de comunicación?", opciones: ["Porque el cambio climático no es tan grave", "Porque puede producir parálisis y eco-ansiedad en lugar de acción informada", "Porque le da argumentos a los negacionistas", "Porque está prohibido por la OMS"], correcta: 1 },
      { id: 6, texto: "¿Cuál es una fuente confiable para verificar afirmaciones climáticas?", opciones: ["Un blog de ecologismo radical", "Una publicación de empresa petrolera", "Climate Feedback — verificador especializado", "Comentarios de científicos en Twitter"], correcta: 2 }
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
    courseTitle: "Clima sin catástrofe",
    courseColor: "#145A32",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base: "{nombre} completó el curso Clima sin catástrofe de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    created_at: now,
    updated_at: now,
  });

  console.log("✅ Curso 'Clima sin catástrofe' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Clima sin catástrofe");
  console.error(e);
  process.exit(1);
});
