import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionQueEsDesinformacionPage() {
  return (
    <NavegarLessonPage
      lessonTitle="¿Qué cambio en cómo nos informamos?"
      subtitle="Lección 1.1 - Ecosistema de la información"
      duration="45 min"
      moduleId="mod-ecosistema"
      moduleTitle="El ecosistema de la información"
      moduleInstruction="Antes del taller (15 min)"
      moduleMomentContent='Te llegó este mensaje al celular de un familiar: "¡Vacuna el perro ANTES del martes! El gobierno va a eutanasiar perros no vacunados por el brote. Comparte urgente." ¿Qué harías?'
      sections={[
        {
          title: "Bloque 1 - El antes y el despues",
          body: [
            "En 1990 la información viajaba con lentitud. Un rumor podía tardar días en salir de un barrio y semanas en instalarse como versión dominante.",
            "Hoy la publicación es instantánea y el costo de difusión es casi cero. Lo que cambió no fue solo la velocidad: también desapareció gran parte del filtro editorial previo.",
            "El reto actual no es consumir más información, sino sostener criterio frente a una abundancia que mezcla hechos, opiniones, errores y engaños.",
          ],
        },
        {
          title: "Bloque 2 - Desinformacion no es igual a mentira",
          body: [
            "Desinformación: contenido inexacto o falso difundido sin distinguir siempre la intención.",
            "Malinformación: información real utilizada para dañar (por ejemplo, filtrar mensajes privados fuera de contexto).",
            "Información falsa intencionada: contenido fabricado deliberadamente para engañar y manipular una conversación pública.",
          ],
        },
        {
          title: "Bloque 3 - Por que compartimos",
          body: [
            "No compartimos solo por verdad factual: compartimos por activación emocional. Indignación, miedo, ternura y sorpresa son motores de propagación.",
            "MIT reportó que la desinformación puede viajar hasta seis veces más rápido que contenido verificado en redes sociales.",
            "El punto no es culparte por sentir: es reconocer cómo la emoción cambia tu umbral de verificación.",
          ],
        },
        {
          title: "Bloque 4 - Algoritmos y rentabilidad emocional",
          body: [
            "Los algoritmos priorizan tiempo de permanencia y reacción, no veracidad. Si un contenido activa respuesta fuerte, se amplifica.",
            "La pregunta clave deja de ser solo '¿es verdad?' y pasa a incluir '¿por qué me llegó ahora, de esta forma, y quién se beneficia?'",
          ],
        },
      ]}
      takeaway="Navegar con criterio comienza cuando pausas la reacción automática. Entender el contexto de circulación es tan importante como evaluar el contenido."
      quiz={{
        quizId: "quiz-mod-ecosistema",
        title: "Quiz rapido - Leccion 1.1",
        questions: [
          {
            question: "¿Cuál ejemplo corresponde a desinformación?",
            options: [
              "Una opinión política distinta a la tuya",
              "Una foto real publicada como si fuera de hoy en otro país",
              "Un chiste viral",
              "Una columna de análisis",
            ],
            correctIndex: 1,
            explanation: "La imagen es real, pero el contexto falso la vuelve desinformación.",
          },
          {
            question: "¿Qué emoción suele gatillar más compartidos rápidos?",
            options: ["Calma", "Indignación", "Aburrimiento", "Neutralidad"],
            correctIndex: 1,
            explanation: "La indignación acelera la reacción y reduce la pausa crítica.",
          },
          {
            question: "¿Para qué optimizan la mayoría de redes sociales?",
            options: [
              "Para verificar hechos automáticamente",
              "Para equilibrio ideológico",
              "Para tiempo de permanencia y engagement",
              "Para mostrar solo medios confiables",
            ],
            correctIndex: 2,
            explanation: "La métrica principal es permanencia/interacción, no verdad.",
          },
          {
            question: "¿Qué describe mejor la malinformación?",
            options: [
              "Contenido inventado por bots",
              "Información verdadera usada para dañar",
              "Errores de tipeo en noticias",
              "Contenido académico complejo",
            ],
            correctIndex: 1,
            explanation: "La malinformación puede ser verdadera, pero instrumentalizada.",
          },
          {
            question: "¿Qué pregunta abre mejor el criterio?",
            options: [
              "¿Me gusta o no?",
              "¿Lo compartió alguien que respeto?",
              "¿Por qué me está llegando esto ahora y de esta forma?",
              "¿Tiene muchas vistas?",
            ],
            correctIndex: 2,
            explanation: "Esa pregunta incorpora contexto, intención y canal de difusión.",
          },
        ],
      }}
    />
  );
}
