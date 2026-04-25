import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "el-que-mas-grita";
const MODULE_ID = "mod-el-que-mas-grita";
const QUIZ_ID = "quiz-el-que-mas-grita";

function initAdmin() {
  if (getApps().length > 0) return;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("Falta FIREBASE_SERVICE_ACCOUNT_JSON");
  initializeApp({ credential: cert(JSON.parse(raw)) });
}

async function run() {
  initAdmin();
  const db = getFirestore();
  const now = new Date().toISOString();

  await db.collection("courses").doc(COURSE_ID).set({
    id: COURSE_ID,
    title: "El que más grita",
    subtitle: "Cómo los algoritmos deciden lo que ves — y qué puedes hacer",
    color: "#1B6B3A",
    duration: "90 minutos",
    pasos: 8,
    orden: 3,
    level: "basico",
    status: "published",
    certificado: true,
    publicado: true,
    casoHiloConductor: "Dos vecinas, el mismo barrio, resultados distintos",
    objetivos: [
      "Entender cómo funciona un algoritmo de recomendación",
      "Distinguir burbuja de filtro de cámara de eco",
      "Reconocer cuándo el contenido busca indignación en lugar de información",
      "Aplicar 3 acciones concretas para diversificar lo que ves",
      "Explicarle esto a alguien sin tecnicismos",
    ],
    fuentes: [
      "Reuters Institute for the Study of Journalism",
      "MDPI Societies — Systematic Review 2025",
      "Eli Pariser — The Filter Bubble",
      "MIT Media Lab",
    ],
    created_at: now,
    updated_at: now,
  });

  await db.collection("modules").doc(MODULE_ID).set({
    id: MODULE_ID,
    course_id: COURSE_ID,
    title: "El que más grita",
    description: "Algoritmos, burbujas y acciones concretas",
    order_index: 1,
    status: "published",
    created_at: now,
    updated_at: now,
  });

  const lessons = [
    ["el-que-mas-grita-01", "Lo que ven Elena y Rosa", "Caso interactivo con decisión inicial", 10],
    ["el-que-mas-grita-02", "¿Qué te hizo reaccionar?", "Reflexión emocional", 8],
    ["el-que-mas-grita-03", "Cómo aprende un algoritmo", "Diagrama de aprendizaje algorítmico", 12],
    ["el-que-mas-grita-04", "Burbuja vs cámara de eco", "Comparador conceptual", 12],
    ["el-que-mas-grita-05", "El Kit de 3 preguntas", "Herramienta de verificación", 12],
    ["el-que-mas-grita-06", "3 acciones concretas", "Guía práctica semanal", 12],
    ["el-que-mas-grita-07", "Responder sin ser megáfono", "Opciones y consecuencias", 12],
    ["el-que-mas-grita-08", "Tu decisión final", "Cierre y autoevaluación", 12],
  ] as const;

  for (let i = 0; i < lessons.length; i++) {
    const [id, title, summary, mins] = lessons[i];
    await db.collection("lessons").doc(id).set({
      id,
      module_id: MODULE_ID,
      title,
      summary,
      content: `${title}. Contenido del curso ${COURSE_ID}.`,
      estimated_minutes: mins,
      order_index: i + 1,
      status: "published",
      created_at: now,
      updated_at: now,
    });
  }

  const questions = [
    {
      id: "eqmg-q1",
      question: "¿Cuál es el objetivo principal de un algoritmo de red social?",
      options: [
        "Mostrarte la información más verdadera",
        "Ordenar el contenido por fecha de publicación",
        "Maximizar el tiempo que pasas en la plataforma",
        "Protegerte de contenido dañino",
      ],
      correctAnswer: "Maximizar el tiempo que pasas en la plataforma",
    },
    {
      id: "eqmg-q2",
      question: "¿Qué diferencia a una burbuja de filtro de una cámara de eco?",
      options: [
        "Son exactamente lo mismo",
        "La burbuja la produce el algoritmo; la cámara de eco la construyen tus propias elecciones",
        "La cámara de eco es producida por el algoritmo",
        "La burbuja de filtro solo afecta a personas mayores",
      ],
      correctAnswer:
        "La burbuja la produce el algoritmo; la cámara de eco la construyen tus propias elecciones",
    },
    {
      id: "eqmg-q3",
      question: "Según Reuters Institute, ¿qué produce generalmente el uso de redes sociales?",
      options: [
        "Menos diversidad de fuentes",
        "Mayor diversidad de fuentes",
        "La misma diversidad que sin redes",
        "Solo contenido de un partido político",
      ],
      correctAnswer: "Mayor diversidad de fuentes",
    },
    {
      id: "eqmg-q4",
      question: "¿Por qué compartir algo para criticarlo puede ser contraproducente?",
      options: [
        "Porque el algoritmo puede interpretarlo como interacción positiva y amplificarlo",
        "Porque los seguidores nunca leen críticas",
        "Porque las plataformas eliminan críticas",
        "Porque solo funciona para celebridades",
      ],
      correctAnswer:
        "Porque el algoritmo puede interpretarlo como interacción positiva y amplificarlo",
    },
    {
      id: "eqmg-q5",
      question: "¿Cuál es la emoción más amplificada por los algoritmos?",
      options: ["Tristeza", "Alegría", "Calma", "Indignación"],
      correctAnswer: "Indignación",
    },
    {
      id: "eqmg-q6",
      question: "¿Cuál acción ayuda más a diversificar lo que ves?",
      options: [
        "Usar más tiempo las redes",
        "Seguir solo fuentes afines",
        "Buscar el mismo tema en modo incógnito para comparar",
        "Reportar todo lo que no te guste",
      ],
      correctAnswer: "Buscar el mismo tema en modo incógnito para comparar",
    },
  ];

  for (const q of questions) {
    await db.collection("question_bank").doc(q.id).set({
      ...q,
      courseId: COURSE_ID,
      moduleId: MODULE_ID,
      type: "multiple_choice",
      difficulty: "easy",
      explanation: "Respuesta basada en el módulo.",
      tags: [COURSE_ID, "autoevaluacion"],
      createdAt: now,
    });
  }

  await db.collection("quizzes").doc(QUIZ_ID).set({
    id: QUIZ_ID,
    courseId: COURSE_ID,
    moduleId: MODULE_ID,
    title: "Autoevaluación final — El que más grita",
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
      "Otorgado a {{nombre}} por completar el curso El que más grita de Precisar Aprende.",
    created_at: now,
    updated_at: now,
  });

  console.log("✅ Curso 'El que más grita' creado");
}

run().catch((e) => {
  console.error("❌ Error al crear curso El que más grita");
  console.error(e);
  process.exit(1);
});
