import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "mis-datos-mi-decision";
const MODULE_ID = "mod-mis-datos-mi-decision";
const QUIZ_ID = "quiz-mis-datos-mi-decision";
const CERT_ID = "cert-mis-datos-mi-decision";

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
    title: "Mis datos, mi decisión",
    subtitle: "Lo que saben de ti las aplicaciones que usas — y qué puedes controlar",
    color: "#1A5276",
    duration: "90 minutos",
    pasos: 8,
    orden: 6,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    audiencias: ["adultos", "personas_mayores", "municipios"],
    casoHiloConductor: "Anuncio que aparece después de una conversación",
    objetivos: [
      "Entender qué datos recopilan apps",
      "Distinguir lo que hacen de lo que parecen hacer",
      "Aplicar configuraciones básicas de privacidad",
      "Entender políticas de privacidad en simple",
      "Conocer derechos digitales en Chile y México",
    ],
    fuentes: [
      "Harvard Online — Data Privacy and Technology",
      "IAPP Foundations of Privacy — FIPs",
      "MIT Civic Media — Youth and Privacy in the Americas",
      "Ley 19.628 Chile + LFPDPPP México",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID, course_id: COURSE_ID, title: "Mis datos, mi decisión",
    description: "Privacidad práctica sin tecnicismos", order_index: 1, status: "published",
    created_at: now, updated_at: now,
  });

  const lessons = [
    ["mis-datos-mi-decision-01", "El anuncio extraño", "Caso inicial", 10],
    ["mis-datos-mi-decision-02", "¿Qué sentiste?", "Reflexión", 8],
    ["mis-datos-mi-decision-03", "Qué datos se conectan", "Mapa de señales", 10],
    ["mis-datos-mi-decision-04", "Cómo funciona realmente", "Sin mito de micrófono", 12],
    ["mis-datos-mi-decision-05", "Kit de privacidad básica", "5 configuraciones clave", 15],
    ["mis-datos-mi-decision-06", "Antes de aceptar permisos", "Decisión informada", 10],
    ["mis-datos-mi-decision-07", "Tus derechos digitales", "Chile y México", 12],
    ["mis-datos-mi-decision-08", "Decisión final", "Cierre + autoevaluación", 13],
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
      { id: 1, texto: "¿Por qué es más probable que un anuncio coincidente venga del algoritmo y no del micrófono?", opciones: ["Los micrófonos no funcionan en teléfonos modernos", "Activar el micrófono constantemente consume batería y sería detectable", "Las empresas tienen prohibido usar el micrófono", "La tecnología de voz no existe en teléfonos"], correcta: 1 },
      { id: 2, texto: "¿Qué significa privacidad por diseño?", opciones: ["Que las apps tienen colores amigables", "Que la protección de datos se incorpora desde el inicio del desarrollo", "Que el usuario diseña sus configuraciones", "Que la app tiene un logo de candado"], correcta: 1 },
      { id: 3, texto: "En Chile, si quieres que una empresa elimine tus datos, ¿qué derecho ejerces?", opciones: ["Derecho al silencio", "Derecho de cancelación bajo la ley 19.628", "Derecho de autor", "Derecho de acceso a información pública"], correcta: 1 },
      { id: 4, texto: "¿Qué configuración de privacidad es más importante en un teléfono?", opciones: ["Apagar el Bluetooth siempre", "No instalar apps gratuitas", "Revisar qué apps tienen acceso a ubicación, micrófono y contactos", "Usar solo redes WiFi públicas"], correcta: 2 },
      { id: 5, texto: "¿Qué es el consentimiento informado en privacidad digital?", opciones: ["Que la empresa te informa qué datos recopila y para qué, antes de que aceptes", "Que el usuario firma documento notarial", "Que la app tiene política de privacidad aunque sea larga", "Que el gobierno aprueba la política"], correcta: 0 },
      { id: 6, texto: "¿Por qué leer completa una política de privacidad no es solución práctica?", opciones: ["Están en inglés", "Tienen copyright", "Son deliberadamente largas y técnicas — nadie tiene tiempo ni contexto para leerlas", "Solo aplican en la Unión Europea"], correcta: 2 }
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
    courseTitle: "Mis datos, mi decisión",
    courseColor: "#1A5276",
    template: {
      fondo: "#F5F0E8",
      logo: "/public/logo-precisar.png",
      texto_base: "{nombre} completó el curso Mis datos, mi decisión de Precisar Aprende.",
      licencia: "CC BY 4.0",
      verificacion_url: "https://precisar.net/verificar/",
    },
    created_at: now,
    updated_at: now,
  });

  console.log("✅ Curso 'Mis datos, mi decisión' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso Mis datos, mi decisión");
  console.error(e);
  process.exit(1);
});
