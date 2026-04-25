import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionComunidadYCriterioPage() {
  return (
    <NavegarLessonPage
      lessonTitle="Tu comunidad y el criterio"
      subtitle="Lección 4.1 - Acción colectiva y cuidado digital"
      duration="45 min"
      moduleId="mod-comunidad"
      moduleTitle="Actuar en comunidad"
      moduleInstruction="Antes del taller (15 min)"
      moduleMomentContent="Dibuja un mapa de por dónde te llega información: personas, canales y contextos. Tráelo al taller."
      sections={[
        {
          title: "Nadie aprende solo",
          body: [
            "La alfabetización mediática no es solo técnica individual. Necesita conversaciones, acuerdos y práctica en comunidad.",
            "Una persona crítica en un entorno que no verifica tiene impacto limitado; un grupo que pregunta mejora su resiliencia colectiva.",
          ],
        },
        {
          title: "Tres acciones para esta semana",
          body: [
            "Elegir un grupo de mensajería donde seas quien pregunta por la fuente.",
            "Compartir un ejemplo de verificación (haya sido verdadero o falso).",
            "Hablar con una persona de confianza sobre una duda informativa real.",
          ],
        },
        {
          title: "Responsabilidad sin culpa",
          body: [
            "Compartir algo falso no te define como mala persona. Te ubica en un ecosistema diseñado para amplificar reacción.",
            "La responsabilidad está en cómo ajustas tus prácticas cuando sabes más.",
          ],
        },
      ]}
      takeaway="Navegar con criterio es una práctica continua: pausar, preguntar, contrastar y cuidar el tejido social."
      quiz={{
        quizId: "quiz-mod-comunidad",
        title: "Práctica rápida - Lección 4.1",
        questions: [
          {
            question: "¿Qué fortalece más el criterio comunitario?",
            options: ["Silencio total", "Preguntas de fuente en espacios cotidianos", "Castigar errores públicamente", "Compartir sin contexto"],
            correctIndex: 1,
            explanation: "La pregunta de fuente crea hábito grupal de verificación.",
          },
          {
            question: "Responsabilidad sin culpa significa...",
            options: ["No hacerse cargo", "Aprender y ajustar prácticas", "Culpar a otros", "Eliminar todas las redes"],
            correctIndex: 1,
            explanation: "Es asumir capacidad de mejora, no paralizarse.",
          },
          {
            question: "¿Qué rol cumple la comunidad?",
            options: ["Ninguno", "Es secundaria frente a algoritmos", "Es clave para sostener prácticas de criterio", "Solo sirve en escuelas"],
            correctIndex: 2,
            explanation: "El criterio se consolida socialmente, no solo en soledad.",
          },
        ],
      }}
    />
  );
}
