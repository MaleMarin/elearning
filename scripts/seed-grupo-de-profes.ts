import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "grupo-de-profes";
const MODULE_ID = "mod-grupo-de-profes";
const QUIZ_ID = "quiz-grupo-de-profes";
const CERT_ID = "cert-grupo-de-profes";

function initAdmin() {
  if (getApps().length > 0) return;
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("Falta FIREBASE_SERVICE_ACCOUNT_JSON");
  const serviceAccount = JSON.parse(raw);
  initializeApp({ credential: cert(serviceAccount) });
}

async function run() {
  try {
    initAdmin();
    const db = getFirestore();
    const now = new Date().toISOString();

    await db.collection("courses").doc(COURSE_ID).set({
      id: "grupo-de-profes",
      title: "Lo que llega al grupo de profes",
      subtitle: "Desinformación en el aula — cómo responder sin perder el criterio",
      color: "#B85C00",
      level: "intermedio",
      duration: "90 minutos",
      pasos: 8,
      orden: 5,
      certificado: true,
      publicado: true,
      status: "published",
      audiencias: ["docentes"],
      audienciaRestringida: true,
      requiere_generador: true,
      objetivos: [
        "Responder a desinformación en el aula sin atacar ni ignorar al estudiante",
        "Diseñar actividades que construyan criterio",
        "Usar la desinformación como punto de partida pedagógico",
        "Hablar de IA con estudiantes de forma honesta sobre sus límites",
        "Gestionar el grupo cuando aparece contenido sensible o falso"
      ],
      casoHiloConductor: "Estudiante dice que ChatGPT le dijo que el Holocausto fue exagerado",
      fuentes: [
        "Common Sense Education 2025 — 140+ lecciones AMI",
        "Cook y Lewandowsky — Inoculation theory 2017",
        "UNESCO MIL para docentes 2025",
        "danah boyd — It's Complicated"
      ],
      created_at: now,
      updated_at: now,
    });

    await db.collection("modules").doc(MODULE_ID).set({
      id: MODULE_ID,
      courseId: COURSE_ID,
      course_id: COURSE_ID,
      titulo: "Lo que llega al grupo de profes",
      title: "Lo que llega al grupo de profes",
      orden: 1,
      order_index: 1,
      color: "#B85C00",
      status: "published",
      created_at: now,
      updated_at: now,
    });

    const lessons = [
      { id: "les-gdp-bienvenida", slug: "les-gdp-bienvenida", titulo: "Bienvenida docente", paso: 0, tipo: "bienvenida", duracion: "8 min", contenido: { texto: "Partimos desde un caso sensible en aula para responder con criterio y cuidado pedagógico." } },
      { id: "les-gdp-caso", slug: "les-gdp-caso", titulo: "Caso en aula: respuesta inicial", paso: 1, tipo: "caso_interactivo", duracion: "12 min", contenido: { escenario: "Estudiante afirma que ChatGPT confirmó una tesis negacionista.", opciones: ["Corregir de inmediato", "Ignorar", "Tomar la pregunta como punto de partida"] } },
      { id: "les-gdp-emocion", slug: "les-gdp-emocion", titulo: "Qué se activa en el grupo", paso: 2, tipo: "selector_emocion", duracion: "10 min", contenido: { emociones: ["Tensión", "Miedo a descontrol", "Defensiva", "Curiosidad"] } },
      { id: "les-gdp-ia", slug: "les-gdp-ia", titulo: "Qué hace la IA y qué no", paso: 3, tipo: "explicacion", duracion: "12 min", contenido: { ideas: ["Predice texto probable", "No verifica verdad por sí sola", "Puede reproducir sesgos de datos"] } },
      { id: "les-gdp-inoculacion", slug: "les-gdp-inoculacion", titulo: "Inoculación pedagógica", paso: 4, tipo: "guia_practica", duracion: "12 min", contenido: { pasos: ["Mostrar técnica", "Desarmar técnica", "Practicar con ejemplo"] } },
      { id: "les-gdp-actividad", slug: "les-gdp-actividad", titulo: "Diseña tu actividad", paso: 5, tipo: "laboratorio", duracion: "14 min", contenido: { consigna: "Diseña una actividad de 20 minutos para evaluar una afirmación polémica con evidencia." } },
      { id: "les-gdp-manejo", slug: "les-gdp-manejo", titulo: "Manejo de momentos críticos", paso: 6, tipo: "decision_accion", duracion: "12 min", contenido: { estrategias: ["Reconocer emoción", "Pedir evidencia", "Separar persona de idea", "Cerrar con tarea crítica"] } },
      { id: "les-gdp-decision", slug: "les-gdp-decision", titulo: "Tu cierre docente", paso: 7, tipo: "decision_final", duracion: "10 min", contenido: { campos: ["Mi protocolo de respuesta", "Qué cambiaré en clase esta semana"] } }
    ];

    for (const lesson of lessons) {
      await db.collection("lessons").doc(lesson.id).set({
        ...lesson,
        moduleId: MODULE_ID,
        module_id: MODULE_ID,
        courseId: COURSE_ID,
        course_id: COURSE_ID,
        status: "published",
        created_at: now,
        updated_at: now,
      });
    }

    const quiz = {
      id: QUIZ_ID,
      courseId: COURSE_ID,
      titulo: "Autoevaluación final",
      umbral_aprobacion: 4,
      preguntas: [
        { id: 1, texto: "Según la teoría de inoculación, ¿qué es más efectivo?", opciones: ["Corregir la desinformación después de que circuló", "Ignorarla para no darle visibilidad", "Exponer al estudiante a la técnica de desinformación antes de que la encuentre", "Prohibir dispositivos en el aula"], correcta: 2 },
        { id: 2, texto: "Cuando un estudiante comparte algo falso frente al grupo, ¿qué conviene primero?", opciones: ["Corregirlo públicamente de inmediato", "Pedir que apague el dispositivo", "Agradecer la pregunta y usarla como punto de partida", "Ignorarlo"], correcta: 2 },
        { id: 3, texto: "¿Por qué ChatGPT puede generar contenido negacionista?", opciones: ["Fue diseñado con agenda política", "Genera texto probable basado en internet sin verificar veracidad", "Los estudiantes le hacen preguntas tendenciosas", "No fue entrenado en español"], correcta: 1 },
        { id: 4, texto: "¿Qué es el efecto de rebote (backfire effect)?", opciones: ["Cuando la desinformación se vuelve viral al ser desmentida", "Cuando la corrección directa refuerza la creencia errónea", "Cuando los estudiantes comparten el desmentido", "Cuando el docente pierde autoridad"], correcta: 1 },
        { id: 5, texto: "¿Qué diferencia una pregunta histórica legítima del negacionismo?", opciones: ["La pregunta legítima la hace el docente", "El negacionismo no tiene preguntas", "La pregunta legítima busca evidencia; el negacionismo busca crear duda donde hay consenso", "Solo los historiadores pueden hacer preguntas legítimas"], correcta: 2 },
        { id: 6, texto: "Al cerrar una actividad sobre desinformación, ¿cuál es el mejor cierre?", opciones: ["Revelar qué era verdad y qué era falso", "Que los estudiantes practiquen la capacidad de evaluación para usarla solos", "Quiz de opción múltiple", "Nota en el cuaderno"], correcta: 1 }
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
      courseTitle: "Lo que llega al grupo de profes",
      courseColor: "#B85C00",
      template: {
        fondo: "#F5F0E8",
        logo: "/public/logo-precisar.png",
        texto_base: "{nombre} completó el curso Lo que llega al grupo de profes de Precisar Aprende.",
        licencia: "CC BY 4.0",
        verificacion_url: "https://precisar.net/verificar/",
      },
      created_at: now,
      updated_at: now,
    });

    console.log("✅ Seed completado: grupo-de-profes");
    console.log(`   Curso: ${COURSE_ID}`);
    console.log(`   Módulo: ${MODULE_ID}`);
    console.log(`   Lecciones: ${lessons.length}`);
    console.log(`   Quiz: ${QUIZ_ID} (${quiz.preguntas.length} preguntas, umbral ${quiz.umbral_aprobacion}/6)`);
    console.log(`   Certificado: ${CERT_ID}`);
  } catch (e) {
    console.error("❌ Error al crear curso grupo de profes");
    console.error(e);
    process.exit(1);
  }
}
run();
