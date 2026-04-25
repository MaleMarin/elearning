import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionSenalesContenidoRealPage() {
  return (
    <NavegarLessonPage
      lessonTitle="Señales en imagenes y videos"
      subtitle="Lección 2.1 - Reconocer señales sin pánico"
      duration="50 min"
      moduleId="mod-senales"
      moduleTitle="Reconocer señales"
      moduleInstruction="Antes del taller (10 min)"
      moduleMomentContent='Mira esta imagen durante 30 segundos. ¿Qué te llama la atención? ¿Hay algo que se siente "raro"?'
      sections={[
        {
          title: "Regla de los 3 segundos",
          body: [
            "Antes de analizar técnica, registra tu reacción emocional. Si el contenido te acelera, es señal para pausar.",
            "El objetivo no es desconfiar de todo: es decidir cuándo vale la pena revisar mejor.",
          ],
        },
        {
          title: "Ocho señales útiles en imágenes",
          body: [
            "Manos y articulaciones imposibles.",
            "Fondos repetitivos o con simetrías extrañas.",
            "Texto embebido ilegible o incoherente.",
            "Ojos con reflejos idénticos no consistentes con la luz.",
            "Bordes de cabello/orejas fusionados.",
            "Contexto temporal o geográfico inconsistente.",
            "Origen de la imagen desconocido.",
            "Urgencia extrema en el mensaje que la acompaña.",
          ],
        },
        {
          title: "Cuatro señales en audio/video",
          body: [
            "Respiración o pausas artificiales.",
            "Desajuste de labios y voz.",
            "Modulación emocional plana en escenas supuestamente tensas.",
            "Audio demasiado limpio para contextos con ruido ambiente.",
          ],
        },
      ]}
      takeaway="Las señales no son sentencia. Son brújula para decidir verificar mejor antes de compartir."
      quiz={{
        quizId: "quiz-mod-senales",
        title: "Práctica rápida - Lección 2.1",
        questions: [
          {
            question: "¿Qué parte suele delatar imágenes sintéticas?",
            options: ["Las manos", "El cielo azul", "Los árboles", "El tamaño del archivo"],
            correctIndex: 0,
            explanation: "Las manos siguen siendo un punto difícil para modelos generativos.",
          },
          {
            question: "¿Para qué sirve la búsqueda inversa?",
            options: [
              "Para mejorar resolución",
              "Para saber dónde apareció antes una imagen",
              "Para traducir texto",
              "Para filtrar spam",
            ],
            correctIndex: 1,
            explanation: "Te ayuda a ubicar primer contexto y reutilizaciones.",
          },
          {
            question: "¿Qué NO debe hacer una señal?",
            options: [
              "Motivar verificación",
              "Convertirse en prueba absoluta inmediata",
              "Activar pausa",
              "Abrir preguntas",
            ],
            correctIndex: 1,
            explanation: "La señal orienta; la conclusión exige contraste adicional.",
          },
        ],
      }}
    />
  );
}
