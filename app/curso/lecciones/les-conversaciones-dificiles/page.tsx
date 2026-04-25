import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionConversacionesDificilesPage() {
  return (
    <NavegarLessonPage
      lessonTitle="Conversaciones dificiles"
      subtitle="Lección 3.2 - Verificar sin romper vínculos"
      duration="45 min"
      moduleId="mod-verificar"
      moduleTitle="Verificar sin software"
      moduleInstruction="Antes del taller (20 min)"
      moduleMomentContent="Elige una noticia o mensaje que te haya generado duda esta semana. No la compartas ni la descartes todavía."
      sections={[
        {
          title: "Estrategia 1 - Pregunta sin acusar",
          body: [
            "En lugar de 'eso es mentira', prueba: '¿sabes de dónde viene? Yo no encontré fuente original'.",
            "La pregunta invita a investigar; la acusación activa defensividad.",
          ],
        },
        {
          title: "Estrategia 2 - Yo también",
          body: [
            "Compartir tu propio error reduce vergüenza y abre aprendizaje.",
            "Normalizar equivocarse mejora disposición a corregir.",
          ],
        },
        {
          title: "Estrategia 3 - Separar persona y contenido",
          body: [
            "Puedes validar la preocupación de fondo y cuestionar el dato puntual.",
            "Ejemplo: 'Entiendo que el tema preocupa; revisemos si este caso está bien documentado'.",
          ],
        },
        {
          title: "Estrategia 4 - Saber cuándo salir",
          body: [
            "No toda discusión será productiva. Criterio también es elegir el momento y canal adecuado.",
            "No amplificar contenido dudoso puede ser mejor que entrar a una disputa estéril.",
          ],
        },
      ]}
      takeaway="El objetivo no es ganar debates. Es cuidar vínculos y mejorar calidad de la información compartida."
      quiz={{
        quizId: "quiz-mod-verificar",
        title: "Práctica rápida - Lección 3.2",
        questions: [
          {
            question: "¿Qué frase abre mejor diálogo?",
            options: [
              "Eso es falso, deja de compartir tonteras",
              "¿Tienes la fuente? Yo intenté buscarla y no la encontré",
              "Si lo compartiste eres irresponsable",
              "Da igual, todos mienten",
            ],
            correctIndex: 1,
            explanation: "La pregunta colaborativa reduce conflicto defensivo.",
          },
          {
            question: "¿Qué efecto tiene decir 'yo también me equivoqué'?",
            options: ["Aumenta vergüenza", "Baja tensión y habilita aprendizaje", "Cierra la conversación", "No cambia nada"],
            correctIndex: 1,
            explanation: "Humaniza el error y desactiva culpa paralizante.",
          },
          {
            question: "¿Cuándo conviene no insistir?",
            options: ["Nunca", "Siempre", "Cuando la conversación no es productiva", "Solo en redes sociales"],
            correctIndex: 2,
            explanation: "Elegir el contexto también es parte del criterio.",
          },
        ],
      }}
    />
  );
}
