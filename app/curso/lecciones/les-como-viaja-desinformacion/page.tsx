import { NavegarLessonPage } from "@/components/curso/NavegarLessonPage";

export default function LeccionComoViajaPage() {
  return (
    <NavegarLessonPage
      lessonTitle="Como viaja la desinformacion"
      subtitle="Lección 1.2 - Caso interactivo de propagación"
      duration="45 min"
      moduleId="mod-ecosistema"
      moduleTitle="El ecosistema de la información"
      moduleInstruction="Antes del taller (15 min)"
      moduleMomentContent='Te llegó este mensaje al celular de un familiar: "¡Vacuna el perro ANTES del martes! El gobierno va a eutanasiar perros no vacunados por el brote. Comparte urgente." ¿Qué harías?'
      sections={[
        {
          title: "Anatomia de una cadena viral",
          body: [
            "Caso de referencia: 'agua con limón cura el COVID'. El mensaje combinaba estética de autoridad (bata blanca), urgencia y lenguaje cotidiano.",
            "La frase 'por si acaso' funciona como permiso psicológico para reenviar sin verificar.",
            "En menos de 48 horas una pieza así puede cruzar múltiples países si entra por grupos familiares de mensajería cerrada.",
          ],
        },
        {
          title: "Rutas de propagacion",
          body: [
            "Una secuencia frecuente es WhatsApp - Facebook - X - medios - WhatsApp otra vez. El desmentido suele circular menos que el contenido original.",
            "En canales privados es difícil rastrear origen, medir desacuerdo o agregar contexto correctivo.",
            "La confianza interpersonal (me lo envió alguien cercano) reemplaza la verificación de fuente.",
          ],
        },
        {
          title: "La paradoja del desmentido",
          body: [
            "Cuando repetimos una falsedad para desmentirla, podemos reforzar su recuerdo. El cerebro recuerda la frase, no siempre el contexto de corrección.",
            "Por eso Precisar propone conversaciones guiadas: 'miremos esto juntos' en lugar de 'esto es mentira y tú estás mal'.",
          ],
        },
      ]}
      takeaway="No basta con identificar que algo es falso. También hay que entender cómo y por qué se volvió creíble dentro de tu red."
      quiz={{
        quizId: "quiz-mod-ecosistema",
        title: "Chequeo rapido - Leccion 1.2",
        questions: [
          {
            question: "¿Qué hace peligrosa la frase 'por si acaso'?",
            options: [
              "Es muy larga",
              "Reduce la responsabilidad de verificar",
              "Tiene faltas de ortografía",
              "Solo funciona en Twitter",
            ],
            correctIndex: 1,
            explanation: "Convierte la duda en excusa para difundir.",
          },
          {
            question: "¿Cuál canal suele ser más difícil de auditar?",
            options: ["Canales abiertos de TV", "WhatsApp y mensajería cerrada", "Web oficial de gobierno", "Biblioteca pública"],
            correctIndex: 1,
            explanation: "Es privado y no deja trazabilidad pública.",
          },
          {
            question: "¿Qué enfoque recomienda Precisar al corregir?",
            options: [
              "Ridiculizar al que compartió",
              "Ignorar siempre",
              "Investigar en conjunto",
              "Responder con insultos",
            ],
            correctIndex: 2,
            explanation: "La colaboración reduce defensividad y mejora aprendizaje.",
          },
        ],
      }}
    />
  );
}
