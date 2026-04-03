/**
 * Cuerpos de lección en Markdown (API demo / render con simpleMarkdownToHtml).
 * Contenido alineado con la ficha pedagógica «IA en la vida diaria» (60 min, 6 bloques).
 */

export const IA_VIDA_DIARIA_LESSON_BODIES: Record<string, string> = {
  "les-ia-vd-01": `## Ficha del curso (recordatorio)

- **Duración total:** 60 minutos  
- **Modalidad:** una sesión breve, participativa y práctica  
- **Público:** personas comunes, sin conocimientos técnicos previos  
- **Requisito:** ninguno  

**Propósito:** que cualquier persona entienda qué es la IA, cómo operan los algoritmos, cómo ya influyen en su vida diaria, para qué sirven en el trabajo y cómo relacionarse con estas herramientas **sin miedo, sin mitos y sin ingenuidad**.

## Idea fuerza del curso

La IA **no es magia**, **no es una persona**, **no lo sabe todo** y **no siempre dice la verdad**.

Pero sí puede ser una herramienta muy útil si se entiende bien, se usa con contexto y se revisa con criterio.

## Resultado esperado (al cerrar la sesión completa)

Serás capaz de:

- Explicar con palabras simples qué es IA y qué es un algoritmo  
- Reconocer ejemplos concretos de IA en tu vida diaria  
- Entender de manera básica cómo “funciona” una IA sin entrar en programación  
- Usar IA en tareas cotidianas y laborales de manera útil  
- Detectar riesgos básicos: errores, sesgos, manipulación, respuestas inventadas y dependencia excesiva  
- Tomar mejores decisiones frente a contenido producido o recomendado por sistemas automáticos  

---

## Bloque 1 · Qué es la IA y qué no es

**Duración orientativa:** 10 minutos  

### Objetivo

Bajar la ansiedad y sacar el tema del terreno del mito.

### Mensaje central

La inteligencia artificial **no es un “cerebro” como el humano**. Es un **conjunto de tecnologías** capaces de **reconocer patrones**, **clasificar**, **recomendar**, **predecir** o **generar contenido** a partir de grandes cantidades de datos.

### Explicación simple

- Una **calculadora no piensa**. Sigue reglas.  
- Un **algoritmo** tampoco piensa. Sigue pasos para llegar a un resultado.  
- La IA va un poco más allá: **detecta patrones en muchísimos datos** y usa esos patrones para **responder, recomendar, clasificar o generar** algo nuevo.

### Qué no es

- No es conciencia  
- No es intuición humana  
- No es neutral por naturaleza  
- No es verdad automática  
- No es garantía de calidad  

### Ejemplos cotidianos

- Cuando Netflix te recomienda una serie  
- Cuando Gmail manda algo a spam  
- Cuando Google Maps sugiere una ruta  
- Cuando Instagram decide qué mostrarte primero  
- Cuando un chatbot te responde con un texto largo en segundos  

### Mini actividad

**Pregunta al grupo (o reflexiona solo):** de estas cinco cosas, ¿cuáles usan IA y cuáles no?

- Una calculadora  
- Un filtro de spam  
- TikTok  
- Un semáforo  
- Un chatbot  

### Idea de cierre del bloque

- No toda tecnología usa IA.  
- No toda IA genera texto.  
- No toda respuesta convincente es correcta.  

### Para quien facilita · Apertura (3 min)

> Hoy no vamos a aprender programación ni fórmulas. Vamos a aprender algo más útil para la vida cotidiana: cómo entender la IA, cómo reconocer los algoritmos que ya ordenan parte de nuestro día y cómo usar estas herramientas sin miedo, pero también sin ingenuidad.

**Transición al bloque 1:** Primero vamos a limpiar el terreno. Porque muchas veces hablamos de IA mezclando fascinación, miedo y marketing.

## Aprendizaje clave de esta lección

**No toda tecnología usa IA. No toda IA genera texto. No toda respuesta convincente es correcta.**`,

  "les-ia-vd-02": `## Bloque 2 · Cómo funciona la IA, explicado sin tecnicismos

**Duración orientativa:** 10 minutos  

### Objetivo

Dar una comprensión básica y honesta, **sin programación**.

### Explicación simple

Imagina que una herramienta ha visto **millones de ejemplos** de textos, imágenes, sonidos o datos.

Con eso, **aprende patrones**.

Entonces, cuando tú le preguntas algo, no “piensa” como una persona. Más bien **calcula qué respuesta es la más probable**, la más parecida o la más útil según los patrones con los que fue entrenada.

### Analogía útil

Una persona que ha cocinado miles de veces reconoce cuándo una masa está lista. No siempre puede explicar todo con palabras, pero **reconoce patrones**.

La IA funciona un poco así, pero con **datos y cálculo**, no con experiencia humana consciente.

### Tres ideas clave

- La IA puede acertar mucho y aun así equivocarse  
- La IA puede sonar segura aunque esté inventando  
- La IA depende de **cómo fue entrenada**, de **con qué datos** y de **qué objetivo** le pusieron  

### Conceptos mínimos que sí deben entender

- **Dato** — información de entrada  
- **Modelo** — sistema entrenado para hacer una tarea  
- **Entrenamiento** — proceso por el cual aprende patrones  
- **Prompt** — la instrucción que le das  
- **Resultado** — la respuesta o producción que entrega  

### Frase importante

La IA **no “entiende”** necesariamente como tú. Muchas veces **predice, ordena o imita patrones**.

### Mini actividad

Explica **con tus palabras** qué significa que la IA “aprende patrones”. Hazlo como si se lo dijeras a alguien de tu familia que nunca ha usado estas herramientas.

### Para quien facilita

**Transición:** Ahora que sabemos qué es y qué no es, veamos cómo funciona de manera simple.

## Aprendizaje clave de esta lección

**La IA no piensa como una persona, pero puede ser muy útil** si sabes qué pedir, cómo revisar y cuándo no creerle.`,

  "les-ia-vd-03": `## Bloque 3 · Algoritmos e IA en tu día a día

**Duración orientativa:** 10 minutos  

### Objetivo

Mostrar que esto **no es un tema lejano** ni solo para expertos.

### Contenido · Cuatro grandes tipos de situaciones

1. **Cuando algo se recomienda** — videos, música, publicaciones, productos, rutas, noticias  
2. **Cuando algo se clasifica** — spam o no spam, urgente o no urgente, riesgoso o no riesgoso  
3. **Cuando algo se predice** — qué te puede gustar, qué podrías comprar, qué trayecto puede ser mejor  
4. **Cuando algo se genera** — un texto, una imagen, una voz, un resumen, un borrador  

### Ejemplos muy cotidianos

- Tu celular organiza fotos por personas  
- YouTube te empuja a otro video  
- Tu banco detecta una compra extraña  
- Tu correo autocompleta respuestas  
- Una app te resume una reunión  

### Ejercicio breve

Piensa en **tres momentos del día** en que probablemente interactuaste con IA o con algoritmos **sin notarlo**. Después, si estás en grupo, comparte dos o tres ejemplos.

### Aprendizaje clave del bloque (guion)

No se trata solo de usar un chatbot. **La IA y los algoritmos ya están organizando parte de tu entorno digital.**

### Para quien facilita

**Transición:** Una vez que entendemos eso, aparece una pregunta importante: ¿dónde está la IA en mi vida? La respuesta es: más cerca de lo que parece.

## Aprendizaje clave de esta lección

**La IA ya forma parte de la vida cotidiana**, aunque no siempre se nombre. Entender la lógica automática detrás te devuelve parte de tu criterio.`,

  "les-ia-vd-04": `## Bloque 4 · Para qué sirve la IA en el trabajo y en la vida práctica

**Duración orientativa:** 10 minutos  

### Objetivo

Pasar del miedo o la curiosidad a la **utilidad concreta**.

### Contenido · La IA puede ser útil como apoyo para

- Pensar ideas iniciales  
- Escribir borradores  
- Resumir información  
- Ordenar tareas  
- Preparar reuniones  
- Aclarar conceptos complejos  
- Convertir un texto difícil en uno más claro  
- Proponer títulos, estructuras o listas  
- Ahorrar tiempo en tareas repetitivas  

**Referencia de formación:** Google presenta su formación inicial de IA para personas **sin experiencia técnica**, orientada a **mejorar la productividad** y aplicar estas habilidades a **distintos roles y trabajos**.

### Ejemplos prácticos

- Oficina: usar IA para **ordenar una minuta** (luego revisar)  
- Emprendimiento: **descripción inicial** de un producto  
- Docencia: convertir un tema complejo en **explicación más simple**  
- Personas mayores: entender un **trámite**, pedir explicación de un texto o **redactar un mensaje**  

### Pero no hay que hacer esto

- No copiar y pegar **sin leer**  
- No confiar en **cifras sin verificar**  
- No dejar que decida algo **delicado sola**  
- No usarla para **reemplazar criterio humano** en asuntos importantes  
- No entregar **información privada** sin pensar  

### Ejercicio práctico

Toma una **tarea real** y reformúlala con ayuda de IA.

**Ejemplo:** “Tengo que escribir un correo para confirmar una reunión.”

**Transformación del pedido:** “Redacta un correo breve, formal y claro para confirmar una reunión mañana a las 10, indicando el objetivo y pidiendo puntualidad.”

La clave no es solo usar IA, sino **pedir bien** y **revisar bien**.

### Para quien facilita

**Transición:** Pero entenderla no basta. También importa saber para qué sirve de verdad.

## Aprendizaje clave de esta lección

**La IA sirve mejor como apoyo que como reemplazo del criterio.** Tú sigues siendo responsable de lo que decides y comunicas.`,

  "les-ia-vd-05": `## Bloque 5 · IA, algoritmos e información: por qué no basta con creer

**Duración orientativa:** 10 minutos  

### Objetivo

Fortalecer **criterio** frente a contenidos, noticias, redes y recomendaciones.

### Contenido

La IA no solo crea contenido. **También ayuda a decidir qué contenido ves.**

Eso importa mucho, porque lo que aparece primero en tus redes o plataformas **no siempre es lo más verdadero, lo más importante o lo más útil**. Muchas veces es lo que más probablemente te hará **mirar, reaccionar o quedarte**.

**UNESCO** plantea un enfoque de IA **centrado en las personas** y advierte que el desarrollo acelerado de estas tecnologías ha ido **más rápido** que muchos marcos de regulación y debate público.

### Explicación clara

Cuando una red social te muestra algo, **no lo hace al azar**.

Generalmente hay un sistema que toma señales como:

- qué miraste  
- a qué le diste clic  
- qué compartiste  
- en qué te detuviste más  
- qué tipo de contenido te hace volver  

Eso no significa necesariamente conspiración. Significa que hay una **lógica automática ordenando tu atención**.

### Cinco preguntas clave frente a contenido hecho o impulsado por IA

1. ¿Quién lo hizo?  
2. ¿De dónde salió esa información?  
3. ¿Tiene fuente verificable?  
4. ¿Busca informar, vender, persuadir o provocar?  
5. ¿Me aparece porque es importante o porque me engancha?  

### Caso para conversar

Una persona recibe en redes un **video muy convincente** sobre salud o política, con voz segura, imágenes limpias y tono experto.

**Pregunta al grupo:** ¿Qué revisarías antes de creerlo o compartirlo?

**Respuesta esperada (orientativa):** fuente original, fecha, quién habla, si otros medios serios lo confirman, qué evidencia presenta, qué emoción intenta provocar.

### Frase clave del bloque

Con la IA no solo hay que preguntar **“¿esto suena bien?”**  
También hay que preguntar **“¿esto es cierto, verificable y útil?”**

### Mini actividad

Elige una publicación o noticia y responde: **quién la hizo**, **con qué evidencia habla** y **por qué te apareció**.

### Para quien facilita

**Transición:** Y aquí viene una parte decisiva: la IA no solo ayuda a crear cosas, también ayuda a ordenar lo que vemos.

## Aprendizaje clave de esta lección

**No basta con que algo suene bien: debe ser verificable.**`,

  "les-ia-vd-06": `## Bloque 6 · Cómo relacionarse bien con la IA

**Duración orientativa:** 10 minutos  

### Objetivo

Cerrar con una **pauta clara y aplicable**.

### Regla general

La mejor relación con la IA **no es ni miedo total ni confianza ciega**. Es **uso informado**.

### Pauta práctica · Método CLARO

- **C de Contexto** — Antes de pedir algo, explica bien qué necesitas, para qué, para quién y en qué tono.  
- **L de Lectura crítica** — Lee la respuesta completa. No asumas que porque está bien escrita está bien hecha.  
- **A de Aterrizaje** — Adapta la respuesta a tu realidad. La IA no conoce todo tu contexto.  
- **R de Revisión** — Verifica datos, nombres, cifras, fuentes y afirmaciones importantes.  
- **O de Ojo ético** — Piensa si estás usando bien la herramienta, si estás exponiendo datos sensibles o si estás delegando demasiado.  

### Actividad final · Semáforo de confianza

Clasifica una tarea o situación:

- **Verde** — La IA me puede ayudar bastante (ej.: ordenar ideas, resumir, redactar un borrador).  
- **Amarillo** — La IA puede ayudar, pero debo revisar mucho (ej.: interpretar una noticia, preparar una respuesta delicada, hacer una síntesis).  
- **Rojo** — No debo delegar esto a una IA sin revisión experta o humana fuerte (ej.: decisiones médicas, legales, financieras delicadas, evaluación de personas, denuncias, contratos importantes).  

Piensa en **una tarea en verde, una en amarillo y una en rojo** hoy.

### Cierre final del curso (guion)

La IA puede ayudar mucho, **pero no reemplaza tu criterio**.

Quien más va a aprovechar la IA **no es quien más la admire**, sino quien mejor sabe **cuándo usarla**, **cómo preguntarle** y **cuándo no creerle**.

### Para quien facilita · Cierre (2 min)

> La pregunta no es si la IA va a estar presente en nuestras vidas. Ya lo está. La pregunta importante es con cuánto criterio vamos a convivir con ella.

## Aprendizaje clave de esta lección

**La IA puede ayudar mucho, pero no reemplaza el juicio humano.** El método CLARO y el semáforo son reglas mentales simples para el día a día.`,
};
