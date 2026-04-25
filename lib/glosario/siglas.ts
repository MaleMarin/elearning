export const SIGLAS: Record<
  string,
  {
    sigla: string;
    nombre_completo: string;
    descripcion: string;
    ejemplo?: string;
    categoria: "tecnologia" | "verificacion" | "institucional" | "metodologia";
  }
> = {
  IA: {
    sigla: "IA",
    nombre_completo: "Inteligencia Artificial",
    descripcion:
      "Tecnología que permite a las computadoras realizar tareas que normalmente requieren inteligencia humana: reconocer voces, generar imágenes, escribir textos o tomar decisiones.",
    ejemplo: "La IA que clona voces aprende de grabaciones reales para generar audio nuevo.",
    categoria: "tecnologia",
  },
  AMI: {
    sigla: "AMI",
    nombre_completo: "Alfabetización Mediática e Informacional",
    descripcion:
      "Conjunto de habilidades para acceder, analizar, evaluar, crear y participar con los medios y la información de forma crítica y responsable. Es el marco conceptual en el que trabaja Precisar.",
    ejemplo: "La UNESCO promueve la AMI como competencia fundamental del siglo XXI.",
    categoria: "metodologia",
  },
  VMV: {
    sigla: "VMV",
    nombre_completo: "Verdad – Mito breve – Verdad reforzada",
    descripcion:
      "Modelo para corregir información falsa sin amplificarla. Primero enuncias la verdad, luego mencionas el mito brevemente, luego refuerzas la verdad con evidencia.",
    ejemplo:
      '"Los astronautas completaron el amerizaje según protocolo. Circula la idea de que algo no cuadró, pero ese tiempo de espera es parte del procedimiento estándar."',
    categoria: "verificacion",
  },
  VAR: {
    sigla: "VAR",
    nombre_completo: "Verificación – Alerta – Recurso",
    descripcion:
      "Modelo de Precisar para avisar a tu entorno sobre una estafa o desinformación sin generar pánico. Primero describes lo que ocurrió, luego das la alerta, luego ofreces el recurso concreto.",
    ejemplo:
      '"Recibí un audio que sonaba como mi hermana. Resultó ser una estafa con IA. Si te llega algo así, llama directamente antes de hacer cualquier cosa."',
    categoria: "verificacion",
  },
  PDI: {
    sigla: "PDI",
    nombre_completo: "Policía de Investigaciones de Chile",
    descripcion:
      "Institución policial de Chile responsable de investigar delitos, incluyendo cibercrímenes y estafas digitales. Tiene un portal específico para denuncias en línea.",
    ejemplo: "Si confirmas una estafa de voz clonada en Chile, puedes reportarla en www.pdichile.cl",
    categoria: "institucional",
  },
  CONDUSEF: {
    sigla: "CONDUSEF",
    nombre_completo:
      "Comisión Nacional para la Protección y Defensa de los Usuarios de Servicios Financieros",
    descripcion:
      "Organismo del gobierno mexicano que protege los derechos de los usuarios de servicios financieros y recibe denuncias de fraudes y estafas.",
    ejemplo: "Si recibes una estafa financiera en México, puedes reportarla en www.condusef.gob.mx",
    categoria: "institucional",
  },
  ICD: {
    sigla: "ICD",
    nombre_completo: "Índice de Criterio Digital",
    descripcion:
      "Instrumento de diagnóstico de Precisar que mide el nivel de alfabetización mediática de una organización o comunidad en 5 dimensiones. Genera un puntaje de 0 a 100.",
    ejemplo: "El ICD permite saber qué programa de Precisar necesita más tu comunidad.",
    categoria: "metodologia",
  },
  RAG: {
    sigla: "RAG",
    nombre_completo: "Retrieval-Augmented Generation",
    descripcion:
      "Técnica de IA que combina búsqueda en una base de datos propia con generación de texto. Permite que un asistente como Bot Onda responda con información verificada y no inventada.",
    ejemplo:
      "Bot Onda usa RAG para responder con los materiales de Precisar, no con cualquier cosa que esté en internet.",
    categoria: "tecnologia",
  },
  ONG: {
    sigla: "ONG",
    nombre_completo: "Organización No Gubernamental",
    descripcion:
      "Organización sin fines de lucro que opera de forma independiente al gobierno. Precisar es una ONG chileno-mexicana.",
    categoria: "institucional",
  },
  UNESCO: {
    sigla: "UNESCO",
    nombre_completo: "United Nations Educational, Scientific and Cultural Organization",
    descripcion:
      "Organismo de la ONU dedicado a la educación, ciencia y cultura. Desarrolla el currículo de AMI que sirve como referente para el trabajo de Precisar.",
    ejemplo: "Solo 17 países tienen políticas MIL dedicadas según el mapeo de UNESCO.",
    categoria: "institucional",
  },
  MIL: {
    sigla: "MIL",
    nombre_completo: "Media and Information Literacy",
    descripcion:
      "Nombre en inglés de la Alfabetización Mediática e Informacional (AMI). UNESCO usa esta sigla en sus documentos internacionales.",
    categoria: "metodologia",
  },
  IFCN: {
    sigla: "IFCN",
    nombre_completo: "International Fact-Checking Network",
    descripcion:
      "Red internacional que certifica organizaciones de verificación de hechos bajo estándares de imparcialidad, transparencia de fuentes y metodología pública.",
    ejemplo: "Chequeado, LaBot y El Sabueso son verificadores certificados por la IFCN.",
    categoria: "verificacion",
  },
  LATAM: {
    sigla: "LATAM",
    nombre_completo: "América Latina",
    descripcion:
      "Abreviatura del inglés \"Latin America\". Se usa para referirse a los países de habla española y portuguesa en América.",
    categoria: "institucional",
  },
  LMS: {
    sigla: "LMS",
    nombre_completo: "Learning Management System",
    descripcion:
      "Sistema de gestión de aprendizaje: la plataforma digital donde se organizan, distribuyen y monitorean los cursos en línea.",
    ejemplo: "La plataforma Precisar e-learning es un LMS adaptado para organizaciones.",
    categoria: "tecnologia",
  },
  CC: {
    sigla: "CC",
    nombre_completo: "Creative Commons",
    descripcion:
      "Sistema de licencias que permite compartir contenido con condiciones claras. Los materiales de Precisar se distribuyen bajo CC BY 4.0: puedes usarlos y adaptarlos si citas la fuente.",
    ejemplo: "CC BY 4.0 significa que puedes usar el contenido libremente con atribución a Precisar.",
    categoria: "institucional",
  },
  OEI: {
    sigla: "OEI",
    nombre_completo: "Organización de Estados Iberoamericanos",
    descripcion:
      "Organismo internacional que promueve la educación, la ciencia y la cultura en Iberoamérica. Ha colaborado con Precisar en iniciativas de formación docente.",
    categoria: "institucional",
  },
};
