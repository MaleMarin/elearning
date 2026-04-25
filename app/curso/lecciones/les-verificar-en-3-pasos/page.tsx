import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionVerificarEn3PasosPage() {
  return (
    <NavegarLessonPage
      lessonTitle="Verificar en 3 pasos"
      subtitle="Lección 3.1 - Método práctico desde celular"
      duration="60 min"
      moduleId="mod-verificar"
      moduleTitle="Verificar sin software"
      moduleInstruction="Antes del taller (20 min)"
      moduleMomentContent="Elige una noticia o mensaje que te haya generado duda esta semana. No la compartas ni la descartes todavía."
      sections={[
        {
          title: "Paso 1 - Pausa",
          body: [
            "La urgencia es una táctica, no una prueba. Si un mensaje exige reenviar 'antes de que lo borren', detente.",
            "Una micro-pausa de 10 minutos reduce impulsividad y mejora criterio.",
          ],
        },
        {
          title: "Paso 2 - Fuente original",
          body: [
            "No verifiques el reenvío: verifica el origen. Copia frase específica entre comillas y ubica primera publicación.",
            "Para imágenes usa búsqueda inversa; para video/audio contrasta nombre, fecha, evento y cobertura independiente.",
          ],
        },
        {
          title: "Paso 3 - Contrasta",
          body: [
            "Una fuente no alcanza. Busca al menos una segunda fuente independiente.",
            "Si no hay evidencia suficiente, 'no sé todavía' es una respuesta válida y responsable.",
          ],
        },
      ]}
      takeaway="Verificar no es para expertos: es una rutina ciudadana de tres pasos que protege conversaciones, decisiones y confianza."
      quiz={{
        quizId: "quiz-mod-verificar",
        title: "Práctica rápida - Lección 3.1",
        questions: [
          {
            question: "¿Qué haces primero ante un mensaje urgente?",
            options: ["Compartir y luego revisar", "Pausar y salir del mensaje", "Pedir opinión al grupo", "Ignorarlo siempre"],
            correctIndex: 1,
            explanation: "La pausa rompe el impulso de propagación.",
          },
          {
            question: "¿Qué se verifica primero?",
            options: ["El comentario del reenvío", "La emoción que te genera", "La fuente original", "La calidad del diseño"],
            correctIndex: 2,
            explanation: "El origen aporta trazabilidad y contexto.",
          },
          {
            question: "Si no encuentras evidencia sólida...",
            options: ["Publicas igual", "Dices que es falso con certeza", "No compartes por ahora", "Lo vuelves meme"],
            correctIndex: 2,
            explanation: "La prudencia es parte del criterio.",
          },
        ],
      }}
    />
  );
}
