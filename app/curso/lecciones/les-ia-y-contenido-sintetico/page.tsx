import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionIaContenidoSinteticoPage() {
  return (
    <NavegarLessonPage
      lessonTitle="IA y contenido sintetico"
      subtitle="Lección 2.2 - Entender límites y riesgos"
      duration="50 min"
      moduleId="mod-senales"
      moduleTitle="Reconocer señales"
      moduleInstruction="Antes del taller (10 min)"
      moduleMomentContent='Mira esta imagen durante 30 segundos. ¿Qué te llama la atención? ¿Hay algo que se siente "raro"?'
      sections={[
        {
          title: "Qué puede hacer la IA hoy",
          body: [
            "Generar rostros realistas, clonar voces cortas y producir video sintético a partir de texto.",
            "La barrera de acceso cayó: herramientas avanzadas están disponibles para uso cotidiano.",
          ],
        },
        {
          title: "Cómo funciona sin tecnicismos",
          body: [
            "Los modelos aprenden patrones de enormes conjuntos de ejemplos y generan nuevas combinaciones probables.",
            "No crean verdad: crean verosimilitud estadística. Por eso algo puede parecer real sin ser evidencia de un hecho real.",
          ],
        },
        {
          title: "Límites prácticos actuales",
          body: [
            "Inconsistencias de física (sombras/reflejos).",
            "Errores de continuidad temporal entre frames.",
            "Texto incrustado deficiente.",
            "Anatomías complejas (manos) todavía frágiles.",
          ],
        },
        {
          title: "La pregunta correcta",
          body: [
            "No siempre importa distinguir 'IA vs no IA'. A veces lo clave es si la pieza representa honestamente un hecho y su contexto.",
            "Una imagen real con contexto falso puede dañar más que una imagen sintética claramente etiquetada.",
          ],
        },
      ]}
      takeaway="Criterio digital no es detector mágico: es una práctica para decidir cuándo creer, cuándo investigar y cuándo no amplificar."
      quiz={{
        quizId: "quiz-mod-senales",
        title: "Práctica rápida - Lección 2.2",
        questions: [
          {
            question: "¿Qué produce un modelo generativo?",
            options: [
              "Verdades garantizadas",
              "Patrones plausibles basados en entrenamiento",
              "Solo copias exactas",
              "Contenido legal automáticamente",
            ],
            correctIndex: 1,
            explanation: "La IA optimiza plausibilidad, no veracidad factual.",
          },
          {
            question: "¿Qué puede ser más problemático socialmente?",
            options: [
              "Imagen real con contexto falso",
              "Imagen IA etiquetada como sintética",
              "Infografía con fuente citada",
              "Artículo académico",
            ],
            correctIndex: 0,
            explanation: "El engaño de contexto puede activar decisiones equivocadas.",
          },
          {
            question: "¿Qué actitud propone el curso?",
            options: [
              "Pánico total frente a IA",
              "Ingenuidad tecnológica",
              "Uso crítico y verificación contextual",
              "Desconexión completa de internet",
            ],
            correctIndex: 2,
            explanation: "La postura es crítica, práctica y no alarmista.",
          },
        ],
      }}
    />
  );
}
