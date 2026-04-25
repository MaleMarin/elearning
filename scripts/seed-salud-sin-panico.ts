import "dotenv/config";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const COURSE_ID = "salud-sin-panico";
const MODULE_ID = "mod-salud-sin-panico";
const QUIZ_ID = "quiz-salud-sin-panico";
const CERT_ID = "cert-salud-sin-panico";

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
      id: "salud-sin-panico",
      title: "Salud sin pánico",
      subtitle: "Cómo evaluar información de salud antes de creer o compartir",
      description: "Un audio de WhatsApp dice que el limón con bicarbonato cura la infección de orina. Tu abuela ya lo está tomando. ¿Qué haces?",
      color: "#7B2D8B",
      level: "basico",
      duration: "90 minutos",
      pasos: 8,
      orden: 4,
      certificado: true,
      publicado: true,
      status: "published",
      audiencias: ["adultos", "personas_mayores", "cuidadores"],
      objetivos: [
        "Distinguir información de salud verificable de remedio sin evidencia",
        "Identificar señales de desinformación médica en WhatsApp",
        "Aplicar el Kit de Verificación de Salud",
        "Tener conversaciones empáticas sobre remedios sin evidencia",
        "Saber cuándo ir a una fuente médica verificable"
      ],
      casoHiloConductor: "Audio WhatsApp: limón con bicarbonato cura infección de orina",
      fuentes: [
        "PAHO/OPS Octubre 2025 — Guías contra desinformación de vacunas",
        "NIH/PMC 2024 — 70 estudios sobre desinformación de salud en redes",
        "Harvard/Brown 2024 — confianza en médicos cayó a 40.1% en 2024",
        "Cook y Lewandowsky — teoría de inoculación en salud"
      ],
      created_at: now,
      updated_at: now,
    });

    await db.collection("modules").doc(MODULE_ID).set({
      id: MODULE_ID,
      courseId: COURSE_ID,
      course_id: COURSE_ID,
      titulo: "Salud sin pánico",
      title: "Salud sin pánico",
      orden: 1,
      order_index: 1,
      color: "#7B2D8B",
      status: "published",
      created_at: now,
      updated_at: now,
    });

    const lessons = [
      {
        id: "les-ssp-bienvenida", slug: "les-ssp-bienvenida", titulo: "Bienvenida", duracion: "3 min", paso: 0, tipo: "bienvenida",
        contenido: {
          texto: "Este módulo trabaja un caso que llega a millones de personas en América Latina cada semana: un audio con un remedio que \"siempre funciona\". No vamos a decir que es falso. Vamos a aprender cómo saberlo.",
          dato_destacado: "La desinformación médica en WhatsApp es la más difícil de corregir porque viene de personas en las que confiamos.",
          fuente_dato: "PAHO/OPS, 2025"
        }
      },
      {
        id: "les-ssp-caso", slug: "les-ssp-caso", titulo: "Caso del audio", duracion: "10 min", paso: 1, tipo: "caso_audio",
        contenido: {
          escenario: "En el grupo familiar de WhatsApp, tu tía publica un audio.",
          transcripcion: "Miren, esto me lo pasó la señora del trabajo que es enfermera auxiliar. El limón exprimido con una cucharadita de bicarbonato en ayunas durante 7 días limpia las bacterias del tracto urinario. Mi vecina lo hizo y ya no tiene infección. Mucho mejor que los antibióticos que te destrozan la flora intestinal.",
          contexto: "Tu abuela ya lo está tomando.",
          opciones: [
            { id: "A", texto: "Nada — si a la vecina le funcionó, algo tendrá" },
            { id: "B", texto: "Le digo que está bien para no pelearme" },
            { id: "C", texto: "Le pregunto dónde leyó eso y busco más información", mejor: true },
            { id: "D", texto: "Le digo de inmediato que es falso y que pare", nota: "Puede ser correcto en el fondo pero tiene un problema de forma" }
          ]
        }
      },
      {
        id: "les-ssp-emocion", slug: "les-ssp-emocion", titulo: "¿Qué te activó?", duracion: "8 min", paso: 2, tipo: "selector_emocion",
        contenido: {
          emociones: [
            { id: "preocupacion", label: "Preocupación", respuesta: "La preocupación por la salud de alguien querido es exactamente lo que activa la desinformación médica." },
            { id: "irritacion", label: "Irritación", respuesta: "La irritación puede hacer que respondamos de una manera que cierra la conversación en lugar de abrirla." },
            { id: "duda", label: "Duda", respuesta: "La duda es la mejor respuesta inicial. Señala que algo no cuadra sin cerrarse a la posibilidad." },
            { id: "ayudar", label: "Deseo de ayudar", respuesta: "Querer ayudar es bueno. ¿Ayudamos más diciéndole que está mal, o acompañándola a verificar?" },
            { id: "incomodidad", label: "Incomodidad", respuesta: "La incomodidad de no saber cómo responder es válida. Este módulo te da herramientas." }
          ]
        }
      },
      {
        id: "les-ssp-señales", slug: "les-ssp-señales", titulo: "Señales de alerta", duracion: "12 min", paso: 3, tipo: "analisis_señales",
        contenido: {
          transcripcion_anotada: [
            { frase: "señora del trabajo que es enfermera auxiliar", señal: "Fuente de segunda mano con autoridad implícita — no verificable" },
            { frase: "mi vecina lo hizo y ya no tiene infección", señal: "Anécdota personal — un caso no es evidencia científica" },
            { frase: "mucho mejor que los antibióticos", señal: "Comparación con tratamiento médico establecido — señal de alerta alta" },
            { frase: "que te destrozan la flora intestinal", señal: "Afirmación médica presentada como hecho — requiere fuente" }
          ],
          explicacion: "La desinformación médica efectiva siempre tiene una estructura: fuente que parece legítima + caso de éxito personal + razón para desconfiar de la medicina convencional."
        }
      },
      {
        id: "les-ssp-tipos", slug: "les-ssp-tipos", titulo: "Tipos de desinformación médica", duracion: "10 min", paso: 4, tipo: "explicacion",
        contenido: {
          categorias: [
            { nombre: "Remedio popular sin evidencia", descripcion: "Sin estudios que respalden, pero tampoco evidencia de daño. Riesgo: retrasar un tratamiento que sí funciona.", ejemplo: "El audio del limón con bicarbonato." },
            { nombre: "Remedio con evidencia parcial exagerada", descripcion: "Algo con algún beneficio presentado como cura universal. Riesgo: sobreestimar el efecto.", ejemplo: "\"El jengibre baja la presión\" aplicado como si fuera absoluto." },
            { nombre: "Remedio peligroso presentado como natural", descripcion: "Sustancias que pueden dañar. Riesgo real, especialmente con medicamentos.", ejemplo: "Dióxido de cloro, turpentino o bleach durante COVID." }
          ],
          por_que_confiamos: "La confianza en los médicos en América Latina cayó significativamente tras la pandemia. Cuando las instituciones fallan, buscamos autoridad en nuestras redes cercanas. No es irracionalidad — es una respuesta humana comprensible."
        }
      },
      {
        id: "les-ssp-kit", slug: "les-ssp-kit", titulo: "Kit de verificación", duracion: "12 min", paso: 5, tipo: "kit_verificacion",
        contenido: {
          preguntas: [
            { id: 1, texto: "¿Tiene una fuente médica con nombre?", opciones_respuesta: ["✅ Cita institución o médico identificable", "⚠️ Menciona expertos sin especificar", "❌ La fuente es alguien del trabajo o un familiar"] },
            { id: 2, texto: "¿El resultado se basa en un caso o en múltiples?", opciones_respuesta: ["✅ Referencia a estudios con grupos", "⚠️ Menciona muchas personas sin datos", "❌ Se basa en mi vecina o yo lo hice"] },
            { id: 3, texto: "¿Compara negativamente con medicina convencional?", opciones_respuesta: ["✅ No hace comparaciones negativas", "⚠️ Sugiere que es complementario sin evidencia", "❌ Dice que es mejor que medicamentos"] },
            { id: 4, texto: "¿Genera urgencia o exclusividad?", opciones_respuesta: ["✅ Sin lenguaje de urgencia o secreto", "⚠️ Pocas personas saben esto", "❌ Comparte antes de que lo borren"] },
            { id: 5, texto: "¿Aparece en fuentes médicas verificables?", opciones_respuesta: ["✅ OPS, OMS, Minsal", "⚠️ Solo en blogs sin respaldo", "❌ No aparece en ningún medio médico"] }
          ],
          fuentes_recomendadas: [
            { nombre: "OPS/PAHO", url: "https://www.paho.org/es" },
            { nombre: "OMS/WHO", url: "https://www.who.int/es" },
            { nombre: "Medline Plus en español", url: "https://medlineplus.gov/spanish/" }
          ]
        }
      },
      {
        id: "les-ssp-responder", slug: "les-ssp-responder", titulo: "Cómo responder", duracion: "10 min", paso: 6, tipo: "decision_accion",
        contenido: {
          opciones: [
            { id: "verificar", label: "No decir nada todavía — verificar primero", orientacion: "Válido cuando falta evidencia. La desinformación no siempre requiere respuesta urgente." },
            { id: "preguntar", label: "Preguntarle sobre la fuente con curiosidad", orientacion: "La mejor primera respuesta. Cómo hacerlo: ¿Y eso de dónde lo sacaste? Tengo curiosidad." },
            { id: "juntos", label: "Buscar juntos si hay información médica", orientacion: "La forma más efectiva. Cómo hacerlo: ¿Quieres que busquemos juntos qué dicen los médicos sobre esto?" },
            { id: "profesional", label: "Hablar con un profesional de salud", orientacion: "Siempre la mejor opción cuando hay un síntoma real de por medio." }
          ]
        }
      },
      {
        id: "les-ssp-decision", slug: "les-ssp-decision", titulo: "Tu decisión final", duracion: "10 min", paso: 7, tipo: "decision_final",
        contenido: {
          modelo: "CEA — Contexto, Evidencia, Alternativa",
          ejemplo_modelo: {
            contexto: "Entiendo que quieres cuidarte y que eso te lo mandó alguien en quien confías.",
            evidencia: "Busqué y no encontré estudios que respalden eso. Para la infección urinaria lo que funciona son los antibióticos correctos.",
            alternativa: "¿Quieres que busquemos juntos un médico al que puedas consultar?"
          },
          que_no_funciona: ["Eso es un bulo, no lo tomes", "Cómo puedes creer esas cosas", "Te lo dije — nunca crees a los médicos"],
          por_que: "La corrección directa activa resistencia (backfire effect). La información empática y acompañada baja esa resistencia. (PAHO, 2025)"
        }
      }
    ];

    for (const lesson of lessons) {
      await db.collection("lessons").doc(lesson.id).set({
        ...lesson,
        moduleId: MODULE_ID,
        module_id: MODULE_ID,
        courseId: COURSE_ID,
        course_id: COURSE_ID,
        title: lesson.titulo,
        order_index: lesson.paso + 1,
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
        { id: 1, texto: "La desinformación médica más efectiva normalmente incluye:", opciones: ["Datos estadísticos precisos", "Fuente aparente + caso personal + crítica a la medicina", "Imágenes de laboratorio", "Solo testimonios sin contexto"], correcta: 1 },
        { id: 2, texto: "¿Por qué un caso personal no es evidencia médica?", opciones: ["Porque la persona puede mentir", "Porque un caso no permite saber si funcionó por el remedio u otras razones", "Porque solo los médicos dan testimonios válidos", "Porque los casos siempre exageran"], correcta: 1 },
        { id: 3, texto: "¿Por qué la desinformación en WhatsApp es resistente a la corrección?", opciones: ["WhatsApp no tiene moderación", "Llega de personas en las que confiamos", "Solo circula entre personas mayores", "WhatsApp bloquea los desmentidos"], correcta: 1 },
        { id: 4, texto: "¿Cuál es la forma más efectiva de responder a un familiar con remedio sin evidencia?", opciones: ["Decirle que es falso de inmediato", "No decir nada para no pelear", "Preguntar con curiosidad y ofrecer buscar juntos", "Compartir otro remedio alternativo mejor"], correcta: 2 },
        { id: 5, texto: "¿Qué significa que algo no tiene efectos secundarios?", opciones: ["Que es completamente seguro", "Que no ha sido suficientemente estudiado para conocer sus efectos", "Que fue probado en laboratorio", "Que la OMS lo aprobó"], correcta: 1 },
        { id: 6, texto: "¿Cuál frase en un audio de salud es señal de alerta más alta?", opciones: ["Esto es lo que recomienda mi médico", "Hay estudios que sugieren beneficios", "Los laboratorios no quieren que sepas esto", "Hay personas a las que les ayudó"], correcta: 2 }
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
      courseTitle: "Salud sin pánico",
      courseColor: "#7B2D8B",
      template: {
        fondo: "#F5F0E8",
        logo: "/public/logo-precisar.png",
        texto_base: "{nombre} completó el curso Salud sin pánico de Precisar Aprende.",
        licencia: "CC BY 4.0",
        verificacion_url: "https://precisar.net/verificar/",
      },
      created_at: now,
      updated_at: now,
    });

    console.log("✅ Seed completado: Salud sin pánico");
    console.log(`   Curso: ${COURSE_ID}`);
    console.log(`   Módulo: ${MODULE_ID}`);
    console.log(`   Lecciones: ${lessons.length}`);
    console.log(`   Quiz: ${QUIZ_ID} (${quiz.preguntas.length} preguntas, umbral ${quiz.umbral_aprobacion}/6)`);
    console.log(`   Certificado: ${CERT_ID}`);
    console.log("   Ejecutar: npx tsx scripts/seed-salud-sin-panico.ts");
  } catch (e) {
    console.error("❌ Error al crear curso Salud sin pánico");
    console.error(e);
    process.exit(1);
  }
}
run();
