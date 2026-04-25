import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "el-que-mas-grita";
const MODULE_ID = "mod-el-que-mas-grita";
const QUIZ_ID = "quiz-el-que-mas-grita";
const CERT_ID = "cert-el-que-mas-grita";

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
      id: "el-que-mas-grita",
      title: "El que más grita",
      subtitle: "Cómo los algoritmos deciden lo que ves — y qué puedes hacer",
      description:
        "Dos vecinas, el mismo barrio, el mismo teléfono. Lo que ven en sus redes: completamente diferente. Este módulo explica por qué — y qué puedes hacer al respecto.",
      color: "#1B6B3A",
      level: "basico",
      duration: "90 minutos",
      pasos: 8,
      orden: 3,
      certificado: true,
      publicado: true,
      status: "published",
      audiencias: ["adultos", "jovenes", "docentes"],
      objetivos: [
        "Entender cómo funciona un algoritmo de recomendación",
        "Distinguir burbuja de filtro de cámara de eco",
        "Reconocer cuándo el contenido busca indignación",
        "Aplicar 3 acciones concretas para diversificar lo que ves",
        "Explicarle esto a alguien sin tecnicismos",
      ],
      casoHiloConductor:
        "Dos vecinas ven resultados distintos buscando lo mismo",
      fuentes: [
        "Reuters Institute — Echo chambers literature review",
        "MDPI Societies 2025 — Systematic Review filter bubbles",
        "MIT/Vosoughi et al 2018 — desinformación viaja 6x más rápido",
        "Eli Pariser — The Filter Bubble",
      ],
      created_at: now,
      updated_at: now,
    });

    await db.collection("modules").doc(MODULE_ID).set({
      id: "mod-el-que-mas-grita",
      courseId: "el-que-mas-grita",
      course_id: "el-que-mas-grita",
      titulo: "El que más grita",
      title: "El que más grita",
      orden: 1,
      order_index: 1,
      color: "#1B6B3A",
      status: "published",
      created_at: now,
      updated_at: now,
    });

    const lessons = [
      {
        id: "les-egmg-bienvenida",
        moduleId: "mod-el-que-mas-grita",
        courseId: "el-que-mas-grita",
        slug: "les-egmg-bienvenida",
        titulo: "Bienvenida",
        paso: 0,
        tipo: "bienvenida",
        duracion: "3 min",
        contenido: {
          texto: "Dos personas. El mismo barrio. El mismo teléfono. Lo mismo que buscan. Lo que ven: completamente diferente.",
          dato_destacado: "El contenido que genera indignación tiene 6 veces más probabilidad de ser amplificado por los algoritmos que el contenido neutral.",
          fuente_dato: "MIT, Vosoughi et al. 2018"
        }
      },
      {
        id: "les-egmg-caso",
        slug: "les-egmg-caso",
        titulo: "Lo que ven Elena y Rosa",
        paso: 1,
        tipo: "caso_interactivo",
        duracion: "10 min",
        contenido: {
          escenario: "Elena y Rosa viven en la misma cuadra de Quilpué, Chile. Las dos buscan \"candidato alcalde Quilpué\" el mismo día en sus teléfonos.",
          descripcion_pantallas: "Elena ve artículos sobre propuestas económicas. Rosa ve críticas y alertas de corrupción.",
          opciones: [
            { id: "A", texto: "Alguien les está enviando información diferente a propósito" },
            { id: "B", texto: "Sus teléfonos tienen configuraciones distintas" },
            { id: "C", texto: "Un algoritmo aprendió sus preferencias y muestra lo que cree que les gustará", correcta: true },
            { id: "D", texto: "La información que buscan no existe en el teléfono de la otra" }
          ],
          guardar_respuesta_inicial: true
        }
      },
      {
        id: "les-egmg-emocion",
        slug: "les-egmg-emocion",
        titulo: "¿Qué te hizo reaccionar?",
        paso: 2,
        tipo: "selector_emocion",
        duracion: "8 min",
        contenido: {
          pregunta: "¿Cuál emoción usualmente te engancha más en redes?",
          emociones: [
            { id: "curiosidad", label: "Curiosidad", respuesta: "La curiosidad es la emoción más saludable. No tiene la urgencia del miedo ni la virulencia de la indignación." },
            { id: "indignacion", label: "Indignación", respuesta: "La indignación es la emoción que más beneficia a los algoritmos. Un post que te hace enojar genera más clics que uno que informa." },
            { id: "miedo", label: "Miedo", respuesta: "El miedo activa el mismo mecanismo. Un titular que asusta tiene más probabilidad de ser amplificado." },
            { id: "entretenimiento", label: "Entretenimiento", respuesta: "El entretenimiento es un gancho poderoso y menos obvio. El humor también puede usarse para manipular." },
            { id: "identificacion", label: "Identificación con mi grupo", respuesta: "El sentido de pertenencia es una emoción poderosa. El contenido que confirma nuestra identidad genera adhesión fuerte." }
          ],
          cierre: "Los algoritmos no son neutrales. Están diseñados para maximizar el tiempo en la plataforma. Y lo que más tiempo retiene es la emoción intensa."
        }
      },
      {
        id: "les-egmg-aprende",
        slug: "les-egmg-aprende",
        titulo: "Cómo aprende un algoritmo",
        paso: 3,
        tipo: "diagrama_interactivo",
        duracion: "12 min",
        contenido: {
          etapas: [
            { numero: 1, titulo: "Observa todo lo que haces", descripcion: "El algoritmo registra qué haces: en qué te detienes, cuánto miras algo, qué das like, qué compartes, qué buscas. Cada acción es un dato." },
            { numero: 2, titulo: "Encuentra patrones", descripcion: "Con esos datos, infiere qué tipo de persona eres y qué contenido probablemente te va a retener más tiempo." },
            { numero: 3, titulo: "Te muestra lo que predice que te gustará", descripcion: "El objetivo no es mostrarte lo más verdadero. Es mostrarte lo que tiene más probabilidades de que te quedes." },
            { numero: 4, titulo: "Se refuerza solo", descripcion: "Cuanto más tiempo pasas con cierto contenido, más te muestra de ese tipo. El círculo se cierra." }
          ],
          dato_destacado: "No eres el cliente de las redes sociales. Eres el producto que le venden a los anunciantes."
        }
      },
      {
        id: "les-egmg-burbuja",
        slug: "les-egmg-burbuja",
        titulo: "Burbuja vs cámara de eco",
        paso: 4,
        tipo: "comparador",
        duracion: "10 min",
        contenido: {
          concepto_a: {
            nombre: "Burbuja de filtro",
            produce: "El algoritmo, sin que tú lo elijas",
            como: "El sistema filtra por ti basándose en tu historial",
            ejemplo: "Buscas \"dieta\" una vez y durante semanas aparece contenido de nutrición",
            dato: "Reuters Institute 2020: los algoritmos generalmente producen MÁS diversidad, no menos"
          },
          concepto_b: {
            nombre: "Cámara de eco",
            produce: "Tú, con tus propias elecciones",
            como: "Sigues solo a personas que piensan como tú, bloqueas al resto",
            ejemplo: "Sigues solo cuentas de tu partido y dejas de ver perspectivas distintas",
            dato: "Esta SÍ produce polarización más profunda que los algoritmos solos"
          },
          cierre: "El algoritmo te empuja. Tú decides cuánto. La cámara de eco más peligrosa es la que construyes tú mismo."
        }
      },
      {
        id: "les-egmg-kit",
        slug: "les-egmg-kit",
        titulo: "El kit de 3 preguntas",
        paso: 5,
        tipo: "kit_verificacion",
        duracion: "12 min",
        contenido: {
          intro: "Antes de reaccionar a algo que ves en redes, hazte estas 3 preguntas.",
          preguntas: [
            { id: 1, texto: "¿Por qué me está apareciendo esto ahora?", ayuda: "¿Lo busqué? ¿Alguien me lo recomendó? ¿O simplemente apareció solo?" },
            { id: 2, texto: "¿Qué emoción me genera — y es proporcional al tema?", ayuda: "¿La intensidad de mi reacción corresponde a la importancia real del asunto?" },
            { id: 3, texto: "¿Estoy viendo solo una versión del tema?", ayuda: "¿He visto perspectivas distintas sobre esto en el último tiempo?" }
          ],
          opciones_respuesta: ["CLARO", "DUDOSO", "NO LO SÉ"],
          respuestas_orientativas: {
            mayoria_claro: "Estás navegando con criterio. Seguir diversificando activamente te ayuda a mantenerlo.",
            mayoria_dudoso: "Hay señales de que podrías estar en una burbuja sobre este tema.",
            mayoria_no_se: "Reconocer que no sabes es el primer paso. Las 3 acciones del siguiente paso son para ti."
          }
        }
      },
      {
        id: "les-egmg-acciones",
        slug: "les-egmg-acciones",
        titulo: "3 acciones concretas",
        paso: 6,
        tipo: "guia_practica",
        duracion: "10 min",
        contenido: {
          acciones: [
            { numero: 1, titulo: "Busca el mismo tema en modo incógnito", descripcion: "Abre una pestaña privada y busca algo sobre lo que tienes una opinión fuerte. Compara. La diferencia es tu burbuja." },
            { numero: 2, titulo: "Sigue al menos una fuente que no piensa como tú", descripcion: "No para pelear. Para ver cómo se construye el mundo desde otro lugar." },
            { numero: 3, titulo: "Cuando algo te genere indignación fuerte, espera 10 minutos", descripcion: "La indignación es lo que el algoritmo necesita para que actúes impulsivamente. 10 minutos te dan tiempo para decidir." }
          ],
          ejercicio: "¿Cuándo notaste que el algoritmo te mostraba algo diseñado para hacerte reaccionar? ¿Cómo te diste cuenta?",
          guardar_en_firestore: true
        }
      },
      {
        id: "les-egmg-decision",
        slug: "les-egmg-decision",
        titulo: "Tu decisión final",
        paso: 7,
        tipo: "decision_final",
        duracion: "10 min",
        contenido: {
          mostrar_respuesta_inicial: true,
          campos: [
            "Lo que entiendo ahora que no entendía antes sobre los algoritmos",
            "Una vez en que creo que un algoritmo me mostró algo para hacerme reaccionar",
            "La acción concreta que voy a aplicar esta semana",
            "¿Cómo le explicaría esto a alguien en 2 oraciones?",
            "¿Cambió mi respuesta inicial? (sí/no + por qué)"
          ],
          cierre: "Los algoritmos no desaparecen. Pero ahora sabes cómo funcionan — y eso cambia cómo navegas."
        }
      }
    ];

    for (const lesson of lessons) {
      await db.collection("lessons").doc(lesson.id).set({
        ...lesson,
        module_id: MODULE_ID,
        title: lesson.titulo,
        order_index: lesson.paso + 1,
        status: "published",
        created_at: now,
        updated_at: now,
      });
    }

    const quiz = {
      id: "quiz-el-que-mas-grita",
      courseId: "el-que-mas-grita",
      titulo: "Autoevaluación final",
      umbral_aprobacion: 4,
      preguntas: [
        {
          id: 1,
          texto: "¿Cuál es el objetivo principal de un algoritmo de red social?",
          opciones: ["Mostrarte la información más verdadera", "Ordenar el contenido por fecha", "Maximizar el tiempo que pasas en la plataforma", "Protegerte de contenido dañino"],
          correcta: 2
        },
        {
          id: 2,
          texto: "¿Qué diferencia a una burbuja de filtro de una cámara de eco?",
          opciones: ["Son lo mismo", "La burbuja la produce el algoritmo; la cámara la construyen tus elecciones", "La cámara es producida por el algoritmo", "Solo afecta a personas mayores"],
          correcta: 1
        },
        {
          id: 3,
          texto: "Según el Reuters Institute, ¿qué produce generalmente el uso de redes sociales?",
          opciones: ["Menos diversidad de fuentes", "Mayor diversidad de fuentes", "La misma diversidad que sin redes", "Solo contenido de un partido"],
          correcta: 1
        },
        {
          id: 4,
          texto: "¿Por qué compartir algo para criticarlo puede ser contraproducente?",
          opciones: ["El algoritmo lo cuenta como interacción positiva y lo amplifica", "Los seguidores nunca leen críticas", "Las plataformas eliminan el contenido crítico", "Solo funciona con famosos"],
          correcta: 0
        },
        {
          id: 5,
          texto: "¿Cuál es la emoción más amplificada por los algoritmos?",
          opciones: ["Tristeza", "Alegría", "Calma", "Indignación"],
          correcta: 3
        },
        {
          id: 6,
          texto: "¿Cuál acción ayuda más a diversificar lo que ves?",
          opciones: ["Usar más tiempo las redes", "Seguir solo fuentes que confirmen tus creencias", "Buscar el mismo tema en modo incógnito para comparar", "Reportar todo el contenido que no te guste"],
          correcta: 2
        }
      ],
      questionCount: 6,
      passingScore: 67,
      title: "Autoevaluación final — El que más grita",
      created_at: now,
      updated_at: now,
    };
    await db.collection("quizzes").doc(QUIZ_ID).set(quiz);

    await db.collection("certificates").doc(CERT_ID).set({
      id: "cert-el-que-mas-grita",
      courseId: "el-que-mas-grita",
      courseTitle: "El que más grita",
      courseColor: "#1B6B3A",
      template: {
        fondo: "#F5F0E8",
        logo: "/public/logo-precisar.png",
        texto_base: "{nombre} completó el curso El que más grita de Precisar Aprende.",
        licencia: "CC BY 4.0",
        verificacion_url: "https://precisar.net/verificar/",
      },
      created_at: now,
      updated_at: now,
    });

    console.log("✅ Seed completado: El que más grita");
    console.log(`   Curso: ${COURSE_ID}`);
    console.log(`   Módulo: ${MODULE_ID}`);
    console.log(`   Lecciones: ${lessons.length}`);
    console.log(`   Quiz: ${QUIZ_ID} (${quiz.preguntas.length} preguntas, umbral ${quiz.umbral_aprobacion}/6)`);
    console.log(`   Certificado: ${CERT_ID}`);
    console.log("   Ejecutar: npx tsx scripts/seed-el-que-mas-grita.ts");
  } catch (error) {
    console.error("❌ Error al crear seed el-que-mas-grita");
    console.error(error);
    process.exit(1);
  }
}

run();
