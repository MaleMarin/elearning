/* eslint-disable no-console */
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

type CourseDoc = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  level: string;
  duration: string;
  weeks: number;
  audiencias: string[];
  metodologia: string;
  certificado: boolean;
  publicado: boolean;
  orden: number;
  color: string;
  instructor: {
    nombre: string;
    bio: string;
    avatar: string;
  };
  objetivos: string[];
  modulos: number;
  status: "published";
  created_at: string;
  updated_at: string;
};

type ModuleDoc = {
  id: string;
  course_id: string;
  title: string;
  description: string;
  week: number;
  order_index: number;
  duration: string;
  lessonCount: number;
  status: "published";
  momento1: {
    tipo: string;
    instruccion: string;
    contenido: string;
  };
  created_at: string;
  updated_at: string;
};

type LessonDoc = {
  id: string;
  module_id: string;
  title: string;
  summary: string;
  content: string;
  estimated_minutes: number;
  order_index: number;
  status: "published";
  video_embed_url: string | null;
  created_at: string;
  updated_at: string;
};

function ensureAdmin() {
  if (getApps().length > 0) return;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    throw new Error("Falta FIREBASE_SERVICE_ACCOUNT_JSON");
  }
  const parsed = JSON.parse(raw) as {
    project_id: string;
    client_email: string;
    private_key: string;
  };
  initializeApp({
    credential: cert({
      projectId: parsed.project_id,
      clientEmail: parsed.client_email,
      privateKey: parsed.private_key.replace(/\\n/g, "\n"),
    }),
  });
}

async function seed() {
  ensureAdmin();
  const db = getFirestore();
  const now = new Date().toISOString();

  const course: CourseDoc = {
    id: "navegar-con-criterio",
    title: "Navegar con Criterio",
    subtitle: "Alfabetización mediática para el mundo de hoy",
    description:
      "Un recorrido práctico para entender cómo circula la información hoy, reconocer señales de desinformación y actuar con criterio propio — sin caer en el pánico ni en la ingenuidad.",
    coverImage: "/cursos/navegar-con-criterio/cover.jpg",
    level: "basico",
    duration: "8 horas",
    weeks: 4,
    audiencias: ["docentes", "personas_mayores", "municipios", "general"],
    metodologia: "3_momentos",
    certificado: true,
    publicado: true,
    orden: 1,
    color: "#DB5227",
    instructor: {
      nombre: "Equipo Precisar",
      bio: "ONG chileno-mexicana especializada en cultura digital crítica",
      avatar: "/team/precisar-logo.png",
    },
    objetivos: [
      "Distinguir información confiable de contenido engañoso",
      "Reconocer señales en imágenes, audios y videos sintéticos",
      "Aplicar 3 pasos concretos de verificación sin software técnico",
      "Tener conversaciones productivas sobre desinformación",
      "Actuar con criterio en tu comunidad sin generar pánico",
    ],
    modulos: 4,
    status: "published",
    created_at: now,
    updated_at: now,
  };

  const modules: ModuleDoc[] = [
    {
      id: "mod-ecosistema",
      course_id: course.id,
      title: "El ecosistema de la información",
      description:
        "Cómo funciona el entorno informativo actual y por qué es tan diferente a hace 20 años.",
      week: 1,
      order_index: 1,
      duration: "2 horas",
      lessonCount: 2,
      status: "published",
      momento1: {
        tipo: "situacion",
        instruccion: "Antes del taller (15 min)",
        contenido:
          'Te llegó este mensaje al celular de un familiar: "¡Vacuna el perro ANTES del martes! El gobierno va a eutanasiar perros no vacunados por el brote. Comparte urgente." ¿Qué harías? Anota tu respuesta honesta.',
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: "mod-senales",
      course_id: course.id,
      title: "Reconocer señales",
      description:
        "Qué buscar en una imagen, audio, video o texto antes de compartirlo.",
      week: 2,
      order_index: 2,
      duration: "2 horas",
      lessonCount: 2,
      status: "published",
      momento1: {
        tipo: "observacion",
        instruccion: "Antes del taller (10 min)",
        contenido:
          'Mira esta imagen durante 30 segundos. [imagen de persona generada por IA] Anota: ¿qué te llama la atención? ¿hay algo que se siente "raro"? No busques la respuesta — solo observa y escribe.',
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: "mod-verificar",
      course_id: course.id,
      title: "Verificar sin software",
      description:
        "3 pasos que cualquier persona puede hacer desde su celular.",
      week: 3,
      order_index: 3,
      duration: "2 horas",
      lessonCount: 2,
      status: "published",
      momento1: {
        tipo: "tarea",
        instruccion: "Antes del taller (20 min)",
        contenido:
          "Elige una noticia o mensaje que hayas recibido esta semana que te haya generado duda. No la compartas ni la deseches todavía. Tráela al taller.",
      },
      created_at: now,
      updated_at: now,
    },
    {
      id: "mod-comunidad",
      course_id: course.id,
      title: "Actuar en comunidad",
      description:
        "Cómo construir criterio colectivo — en tu familia, tu escuela, tu barrio.",
      week: 4,
      order_index: 4,
      duration: "2 horas",
      lessonCount: 2,
      status: "published",
      momento1: {
        tipo: "mapa",
        instruccion: "Antes del taller (15 min)",
        contenido:
          "Dibuja (en papel, en tu celular, como quieras) un mapa de dónde te llega información. ¿De quién? ¿Por qué medio? ¿En qué contexto? Tráelo al taller.",
      },
      created_at: now,
      updated_at: now,
    },
  ];

  const lessons: LessonDoc[] = [
    {
      id: "les-que-es-desinformacion",
      module_id: "mod-ecosistema",
      title: "¿Qué cambió en cómo nos informamos?",
      summary: "Antes y después del ecosistema informativo y por qué compartimos.",
      content:
        "El ecosistema informativo actual combina velocidad, emoción y algoritmos. En esta lección entiendes por qué la desinformación no siempre es mentira directa y cómo se acelera su circulación.",
      estimated_minutes: 45,
      order_index: 1,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-como-viaja-desinformacion",
      module_id: "mod-ecosistema",
      title: "Cómo viaja la desinformación",
      summary: "Rutas de propagación y efecto por-si-acaso.",
      content:
        "Analiza la anatomía de una cadena viral y por qué la corrección llega menos que el contenido original.",
      estimated_minutes: 45,
      order_index: 2,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-senales-contenido-real",
      module_id: "mod-senales",
      title: "Señales en imágenes y videos",
      summary: "Ocho señales de observación para pausar y verificar.",
      content:
        "Recorre señales visuales y contextuales para decidir cuándo necesitas verificar más antes de compartir.",
      estimated_minutes: 50,
      order_index: 1,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-ia-y-contenido-sintetico",
      module_id: "mod-senales",
      title: "IA y contenido sintético",
      summary: "Qué puede hacer la IA y dónde siguen sus límites prácticos.",
      content:
        "Comprende cómo se produce contenido sintético y qué preguntas conviene hacer para no caer en pánico ni ingenuidad.",
      estimated_minutes: 50,
      order_index: 2,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-verificar-en-3-pasos",
      module_id: "mod-verificar",
      title: "Los 3 pasos de verificación",
      summary: "Pausa, fuente original y contraste independiente.",
      content:
        "Método cotidiano de verificación desde celular para tomar decisiones informadas en pocos minutos.",
      estimated_minutes: 60,
      order_index: 1,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-conversaciones-dificiles",
      module_id: "mod-verificar",
      title: "Conversaciones difíciles",
      summary: "Cómo corregir sin atacar y cómo sostener vínculos.",
      content:
        "Estrategias de conversación para intervenir desinformación sin dañar relaciones.",
      estimated_minutes: 45,
      order_index: 2,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-comunidad-y-criterio",
      module_id: "mod-comunidad",
      title: "Tu comunidad y la información",
      summary: "Acciones concretas para construir criterio colectivo.",
      content:
        "Plan de acción comunitario para reforzar prácticas de verificación y cuidado digital.",
      estimated_minutes: 45,
      order_index: 1,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
    {
      id: "les-evaluacion-final",
      module_id: "mod-comunidad",
      title: "Evaluación final + Momento 3",
      summary: "Evaluación de cierre y reflexión final del curso.",
      content:
        "Lección de cierre con evaluación de 10 preguntas y reflexión post-curso.",
      estimated_minutes: 30,
      order_index: 2,
      status: "published",
      video_embed_url: null,
      created_at: now,
      updated_at: now,
    },
  ];

  const quizzes = [
    {
      id: "quiz-mod-ecosistema",
      title: "Quiz módulo 1 - Ecosistema de la información",
      moduleId: "mod-ecosistema",
      questionCount: 5,
    },
    {
      id: "quiz-mod-senales",
      title: "Quiz módulo 2 - Reconocer señales",
      moduleId: "mod-senales",
      questionCount: 5,
    },
    {
      id: "quiz-mod-verificar",
      title: "Quiz módulo 3 - Verificar sin software",
      moduleId: "mod-verificar",
      questionCount: 5,
    },
    {
      id: "quiz-mod-comunidad",
      title: "Quiz módulo 4 - Actuar en comunidad",
      moduleId: "mod-comunidad",
      questionCount: 10,
    },
  ] as const;

  const questionSeed = [
    {
      id: "q-ecosistema-1",
      quizId: "quiz-mod-ecosistema",
      moduleId: "mod-ecosistema",
      question: "¿Qué describe mejor la desinformación?",
      options: [
        "Solo contenido inventado por gobiernos",
        "Contenido falso o impreciso que circula en distintos contextos",
        "Opiniones políticas",
        "Información académica difícil",
      ],
      correctAnswer: "Contenido falso o impreciso que circula en distintos contextos",
      explanation: "La desinformación puede existir con o sin intención explícita.",
    },
    {
      id: "q-ecosistema-2",
      quizId: "quiz-mod-ecosistema",
      moduleId: "mod-ecosistema",
      question: "¿Qué emoción se asocia más con compartidos impulsivos?",
      options: ["Calma", "Indignación", "Neutralidad", "Sueño"],
      correctAnswer: "Indignación",
      explanation: "La indignación acelera la reacción y reduce verificación.",
    },
    {
      id: "q-senales-1",
      quizId: "quiz-mod-senales",
      moduleId: "mod-senales",
      question: "¿Cuál es una señal frecuente en imágenes sintéticas?",
      options: ["Manos extrañas", "Colores vivos", "Formato JPG", "Muchos likes"],
      correctAnswer: "Manos extrañas",
      explanation: "La anatomía de manos sigue siendo un punto de falla común.",
    },
    {
      id: "q-senales-2",
      quizId: "quiz-mod-senales",
      moduleId: "mod-senales",
      question: "¿Para qué sirve la búsqueda inversa?",
      options: [
        "Subir resolución",
        "Encontrar contexto y aparición previa de una imagen",
        "Traducir subtítulos",
        "Ocultar metadatos",
      ],
      correctAnswer: "Encontrar contexto y aparición previa de una imagen",
      explanation: "Ayuda a validar origen, fecha y reutilización.",
    },
    {
      id: "q-verificar-1",
      quizId: "quiz-mod-verificar",
      moduleId: "mod-verificar",
      question: "¿Cuál es el primer paso del método Precisar?",
      options: ["Compartir", "Pausar", "Contrastar", "Denunciar"],
      correctAnswer: "Pausar",
      explanation: "Sin pausa no hay criterio.",
    },
    {
      id: "q-verificar-2",
      quizId: "quiz-mod-verificar",
      moduleId: "mod-verificar",
      question: "Si no encuentras evidencia suficiente, ¿qué haces?",
      options: [
        "Compartes igual",
        "Declaras que es verdad",
        "No compartes por ahora",
        "Editas la noticia",
      ],
      correctAnswer: "No compartes por ahora",
      explanation: "La incertidumbre responsable evita daño.",
    },
    {
      id: "q-comunidad-1",
      quizId: "quiz-mod-comunidad",
      moduleId: "mod-comunidad",
      question: "¿Qué acción fortalece criterio colectivo?",
      options: [
        "Preguntar por la fuente en tu grupo",
        "Ridiculizar errores",
        "Dejar de conversar",
        "Reenviar sin contexto",
      ],
      correctAnswer: "Preguntar por la fuente en tu grupo",
      explanation: "La pregunta crea práctica social de verificación.",
    },
    {
      id: "q-comunidad-2",
      quizId: "quiz-mod-comunidad",
      moduleId: "mod-comunidad",
      question: "Responsabilidad sin culpa significa...",
      options: [
        "No hacerse cargo",
        "Aprender y ajustar prácticas",
        "Culpar al algoritmo",
        "Eliminar redes sociales",
      ],
      correctAnswer: "Aprender y ajustar prácticas",
      explanation: "La mejora práctica es el foco del curso.",
    },
  ] as const;

  await db.collection("courses").doc(course.id).set(course, { merge: true });

  for (const m of modules) {
    await db.collection("modules").doc(m.id).set(m, { merge: true });
  }

  for (const l of lessons) {
    await db.collection("lessons").doc(l.id).set(l, { merge: true });
  }

  for (const quiz of quizzes) {
    await db.collection("quizzes").doc(quiz.id).set(
      {
        courseId: course.id,
        title: quiz.title,
        questionCount: quiz.questionCount,
        passingScore: quiz.id === "quiz-mod-comunidad" ? 70 : 60,
        timeLimit: quiz.id === "quiz-mod-comunidad" ? 18 : 12,
        randomizeQuestions: true,
        randomizeOptions: true,
        maxAttempts: 3,
        showExplanations: true,
        moduleId: quiz.moduleId,
        createdAt: now,
        updatedAt: now,
      },
      { merge: true }
    );
  }

  for (const q of questionSeed) {
    await db.collection("question_bank").doc(q.id).set(
      {
        courseId: course.id,
        moduleId: q.moduleId,
        question: q.question,
        type: "multiple_choice",
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        difficulty: "medium",
        tags: ["navegar-con-criterio", q.moduleId],
        createdAt: now,
      },
      { merge: true }
    );
  }

  await db.collection("certificates").doc("tpl-navegar-con-criterio").set(
    {
      id: "tpl-navegar-con-criterio",
      courseId: course.id,
      title: "Certificado Navegar con Criterio",
      minScore: 70,
      requiredQuizId: "quiz-mod-comunidad",
      requiredLessons: lessons.map((l) => l.id),
      createdAt: now,
      updatedAt: now,
    },
    { merge: true }
  );

  const created = {
    courseId: course.id,
    moduleIds: modules.map((m) => m.id),
    lessonIds: lessons.map((l) => l.id),
    quizIds: quizzes.map((q) => q.id),
    certificateTemplateId: "tpl-navegar-con-criterio",
  };

  console.log("✅ Curso Navegar con Criterio creado correctamente");
  console.log(JSON.stringify(created, null, 2));
  console.log("Para ejecutar: npx ts-node scripts/seed-navegar-con-criterio.ts");
}

seed().catch((err) => {
  console.error("Error sembrando Navegar con Criterio:", err);
  process.exit(1);
});
