"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BarraProgresoCurso } from "@/components/curso/BarraProgresoCurso";
import { SelectorEmocion } from "@/components/curso/SelectorEmocion";
import { KitDePausa } from "@/components/curso/KitDePausa";
import { DecisionFinal } from "@/components/curso/DecisionFinal";
import { ReproductorAudio } from "@/components/curso/ReproductorAudio";
import { ComparadorConceptos } from "@/components/curso/ComparadorConceptos";
import { DiagramaEtapas } from "@/components/curso/DiagramaEtapas";
import { TecnicasNegacionismo } from "@/components/curso/TecnicasNegacionismo";
import { KitPrivacidad } from "@/components/curso/KitPrivacidad";
import { EscenariosConversacion } from "@/components/curso/EscenariosConversacion";
import { COLORES_CURSO } from "@/lib/cursos/colores";

type Meta = {
  title: string;
  step: number;
  courseId: string;
  moduleId: string;
  next?: string;
};

const META: Record<string, Meta> = {
  "les-egmg-bienvenida": { title: "Bienvenida", step: 1, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-caso" },
  "les-egmg-caso": { title: "Lo que ven Elena y Rosa", step: 2, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-emocion" },
  "les-egmg-emocion": { title: "¿Qué te hizo reaccionar?", step: 3, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-aprende" },
  "les-egmg-aprende": { title: "Cómo aprende un algoritmo", step: 4, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-burbuja" },
  "les-egmg-burbuja": { title: "Burbuja vs cámara de eco", step: 5, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-kit" },
  "les-egmg-kit": { title: "El kit de 3 preguntas", step: 6, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-acciones" },
  "les-egmg-acciones": { title: "3 acciones concretas", step: 7, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita", next: "les-egmg-decision" },
  "les-egmg-decision": { title: "Tu decisión final", step: 8, courseId: "el-que-mas-grita", moduleId: "mod-el-que-mas-grita" },
  "les-ssp-bienvenida": { title: "Bienvenida", step: 1, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-caso" },
  "les-ssp-caso": { title: "Caso del audio", step: 2, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-emocion" },
  "les-ssp-emocion": { title: "Emociones", step: 3, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-señales" },
  "les-ssp-señales": { title: "Señales", step: 4, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-tipos" },
  "les-ssp-tipos": { title: "Tipos de desinformación", step: 5, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-kit" },
  "les-ssp-kit": { title: "Kit de verificación", step: 6, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-responder" },
  "les-ssp-responder": { title: "Cómo responder", step: 7, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico", next: "les-ssp-decision" },
  "les-ssp-decision": { title: "Decisión final", step: 8, courseId: "salud-sin-panico", moduleId: "mod-salud-sin-panico" },
  "les-gdp-bienvenida": { title: "Bienvenida docente", step: 1, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-caso" },
  "les-gdp-caso": { title: "Caso en aula", step: 2, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-emocion" },
  "les-gdp-emocion": { title: "Emociones docentes", step: 3, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-señales" },
  "les-gdp-señales": { title: "Señales del aula", step: 4, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-ia-limites" },
  "les-gdp-ia-limites": { title: "IA: límites", step: 5, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-kit" },
  "les-gdp-kit": { title: "5 movimientos", step: 6, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-gestionar" },
  "les-gdp-gestionar": { title: "Gestionar conversaciones", step: 7, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes", next: "les-gdp-decision" },
  "les-gdp-decision": { title: "Cierre docente", step: 8, courseId: "grupo-de-profes", moduleId: "mod-grupo-de-profes" },
  "les-mdd-bienvenida": { title: "Bienvenida", step: 1, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-caso" },
  "les-mdd-caso": { title: "Caso caminadora", step: 2, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-emocion" },
  "les-mdd-emocion": { title: "Emociones de privacidad", step: 3, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-como-funciona" },
  "les-mdd-como-funciona": { title: "Cómo funciona", step: 4, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-kit-privacidad" },
  "les-mdd-kit-privacidad": { title: "Kit de privacidad", step: 5, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-politicas" },
  "les-mdd-politicas": { title: "Políticas", step: 6, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-derechos" },
  "les-mdd-derechos": { title: "Derechos", step: 7, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision", next: "les-mdd-decision" },
  "les-mdd-decision": { title: "Decisión final", step: 8, courseId: "mis-datos-mi-decision", moduleId: "mod-mis-datos-mi-decision" },
  "les-csc-bienvenida": { title: "Bienvenida", step: 1, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-caso" },
  "les-csc-caso": { title: "Caso viral", step: 2, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-emocion" },
  "les-csc-emocion": { title: "Emociones climáticas", step: 3, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-señales" },
  "les-csc-señales": { title: "Señales del bulo", step: 4, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-tecnicas" },
  "les-csc-tecnicas": { title: "Técnicas de negacionismo", step: 5, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-kit" },
  "les-csc-kit": { title: "Kit de verificación climática", step: 6, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-comunicar" },
  "les-csc-comunicar": { title: "Comunicar sin catástrofe", step: 7, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe", next: "les-csc-decision" },
  "les-csc-decision": { title: "Decisión final", step: 8, courseId: "clima-sin-catastrofe", moduleId: "mod-clima-sin-catastrofe" },
  "les-csa-bienvenida": { title: "Bienvenida", step: 1, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-caso" },
  "les-csa-caso": { title: "Caso llamada", step: 2, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-emocion" },
  "les-csa-emocion": { title: "Emociones de cuidado", step: 3, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-perspectiva" },
  "les-csa-perspectiva": { title: "Perspectiva intergeneracional", step: 4, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-estafas" },
  "les-csa-estafas": { title: "Estafas más comunes", step: 5, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-kit" },
  "les-csa-kit": { title: "5 principios de acompañamiento", step: 6, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-enseñar" },
  "les-csa-enseñar": { title: "Cómo enseñar verificación", step: 7, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme", next: "les-csa-decision" },
  "les-csa-decision": { title: "Decisión final", step: 8, courseId: "cuentame-sin-asustarme", moduleId: "mod-cuentame-sin-asustarme" },
};

export function NuevasLeccionesPage({ slug }: { slug: string }) {
  const meta = META[slug];
  const [choice, setChoice] = useState<string>("");
  const [saved, setSaved] = useState(false);
  const [text, setText] = useState("");

  if (!meta) {
    return <main className="p-6 text-white">Lección no encontrada.</main>;
  }

  const color = COLORES_CURSO[meta.courseId] ?? "#DB5227";

  const saveMoment = async (tipo: string, data: Record<string, unknown>) => {
    const res = await fetch("/api/curso/momentos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        courseId: meta.courseId,
        moduleId: meta.moduleId,
        tipo,
        data,
      }),
    });
    setSaved(res.ok);
  };

  return (
    <main style={{ background: "#0A0C12", minHeight: "100vh" }}>
      <BarraProgresoCurso pasoActual={meta.step} totalPasos={8} colorCurso={color} />
      <div className="mx-auto w-full max-w-[720px] px-4 py-6 md:px-6 md:py-10">
        <h1 className="text-5xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>{meta.title}</h1>
        <p className="mt-2 text-sm text-[var(--texto-secundario)]">{meta.courseId}</p>

        <div className="mt-5 space-y-4">
          <LessonBody slug={slug} onSave={saveMoment} choice={choice} setChoice={setChoice} text={text} setText={setText} />
        </div>

        {saved && <p className="mt-3 text-sm text-[var(--texto-secundario)]">Guardado en tu progreso.</p>}

        <div className="mt-5 flex flex-wrap gap-2">
          {meta.next && (
            <Link
              href={`/curso/lecciones/${meta.next}`}
              className="min-h-[56px] rounded-[var(--radius-sm)] px-5 py-4 text-sm font-bold text-white"
              style={{ background: color }}
            >
              Continuar
            </Link>
          )}
          <Link href="/curso" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-5 py-4 text-sm font-bold text-[var(--color-crema)]">
            Volver al curso
          </Link>
        </div>
      </div>
    </main>
  );
}

function LessonBody({
  slug,
  onSave,
  choice,
  setChoice,
  text,
  setText,
}: {
  slug: string;
  onSave: (tipo: string, data: Record<string, unknown>) => Promise<void>;
  choice: string;
  setChoice: (v: string) => void;
  text: string;
  setText: (v: string) => void;
}) {
  if (slug.endsWith("-emocion")) {
    return (
      <>
        <SelectorEmocion />
        <Card>
          <p className="text-[var(--color-crema)]">Opciones de este módulo ajustadas al contexto de la lección.</p>
        </Card>
      </>
    );
  }
  if (slug.endsWith("-decision")) {
    const meta = META[slug];
    return <DecisionFinal courseId={meta.courseId} moduleId={meta.moduleId} />;
  }
  if (slug === "les-egmg-aprende" || slug === "les-mdd-como-funciona") {
    return (
      <DiagramaEtapas
        color_curso={slug === "les-egmg-aprende" ? "#1B6B3A" : "#1A5276"}
        dato_destacado={slug === "les-egmg-aprende" ? "No eres el cliente. Eres el producto." : "No es magia: es inferencia de datos"}
        etapas={[
          { numero: 1, titulo: "Observa", descripcion: "Registra tus clics y tiempos." },
          { numero: 2, titulo: "Predice", descripcion: "Infiere qué te mantiene dentro." },
          { numero: 3, titulo: "Muestra", descripcion: "Prioriza contenido con más engagement." },
          { numero: 4, titulo: "Refuerza", descripcion: "Aprende de lo que vuelves a mirar." },
        ]}
      />
    );
  }
  if (slug === "les-egmg-burbuja") {
    return (
      <ComparadorConceptos
        concepto_a={{
          nombre: "Burbuja de filtro",
          produce: "El algoritmo",
          como: "Filtra por historial",
          ejemplo: "Te muestra más de lo que ya consumiste",
          dato: "Puede reducir variedad temática si no diversificas.",
        }}
        concepto_b={{
          nombre: "Cámara de eco",
          produce: "Tus decisiones",
          como: "Sigues solo perspectivas afines",
          ejemplo: "Bloqueas o ignoras voces distintas",
          dato: "La polarización suele aumentar en cámaras de eco cerradas.",
        }}
        cierre="El algoritmo empuja, pero tú decides el ancho de tu ventana informativa."
      />
    );
  }
  if (slug === "les-csc-tecnicas") {
    return (
      <TecnicasNegacionismo
        tecnicas={[
          { numero: 1, nombre: "Falsa equivalencia científica", definicion: "Presenta dos posturas como iguales sin mismo respaldo.", ejemplo_falso: "Un paper vs miles de papers es lo mismo.", la_realidad: "El consenso importa cuando la evidencia converge." },
          { numero: 2, nombre: "La causa natural", definicion: "Atribuye todo a ciclos naturales.", ejemplo_falso: "Siempre cambió el clima, no hay nada nuevo.", la_realidad: "La velocidad actual y huella humana están medidas." },
          { numero: 3, nombre: "La catástrofe inventada", definicion: "Exagera para desacreditar.", ejemplo_falso: "Dicen fin del mundo mañana.", la_realidad: "La ciencia habla de riesgos y escenarios, no espectáculo." },
          { numero: 4, nombre: "La conspiración", definicion: "Sugiere coordinación global sin evidencia.", ejemplo_falso: "Todos los científicos mienten por dinero.", la_realidad: "La revisión y replicación hacen muy difícil sostener fraudes masivos." },
          { numero: 5, nombre: "Dato real en contexto falso", definicion: "Usa un dato suelto para concluir algo distinto.", ejemplo_falso: "El volcán emitió X, entonces autos no importan.", la_realidad: "Las emisiones humanas acumuladas superan ampliamente.", dato: "El caso del volcán es un ejemplo clásico de contexto falso." },
        ]}
      />
    );
  }
  if (slug === "les-mdd-kit-privacidad") {
    return (
      <KitPrivacidad
        pasos={[
          { numero: 1, pregunta: "¿Quién tiene ubicación?", instruccion_android: "Ajustes > Apps > Permisos > Ubicación", instruccion_ios: "Ajustes > Privacidad > Localización", por_que: "La ubicación combina hábitos, horarios y rutas." },
          { numero: 2, pregunta: "¿Quién tiene micrófono?", instruccion_android: "Ajustes > Privacidad > Micrófono", instruccion_ios: "Ajustes > Privacidad > Micrófono", por_que: "Evitas accesos innecesarios." },
          { numero: 3, pregunta: "¿Quién tiene contactos?", instruccion_android: "Ajustes > Apps > Permisos > Contactos", instruccion_ios: "Ajustes > Privacidad > Contactos", por_que: "Tu red social también son datos sensibles." },
          { numero: 4, pregunta: "¿Publicidad personalizada?", instruccion_android: "Google > Anuncios > desactivar personalización", instruccion_ios: "Privacidad > Rastreo > desactivar", por_que: "Reduce perfilado comercial." },
          { numero: 5, pregunta: "¿Historial de actividad?", instruccion_android: "Cuenta Google > Actividad", instruccion_ios: "Revisar permisos por app", por_que: "Menos retención, menos exposición." },
        ]}
      />
    );
  }
  if (slug === "les-gdp-gestionar" || slug === "les-csa-enseñar") {
    return (
      <EscenariosConversacion
        escenarios={
          slug === "les-gdp-gestionar"
            ? [
                { id: "A", titulo: "A. Viral en grupo", situacion: "Aparece un contenido dudoso en el curso.", como_empezar: "Gracias por traerlo. Lo revisamos juntos con criterio.", que_no_decir: ["Eso es absurdo", "No vuelvas a compartir"], que_decir: ["Veamos evidencia", "Separar afirmación de emoción"], como_cerrar: "Terminamos con una guía de verificación aplicable." },
                { id: "B", titulo: "B. Defensa del estudiante", situacion: "El estudiante se siente atacado al desmentir.", como_empezar: "Tu pregunta es válida. Evaluemos fuentes.", que_no_decir: ["Estás equivocado"], que_decir: ["Gracias por abrir el debate"], como_cerrar: "Cerramos con criterios, no con humillación." },
                { id: "C", titulo: "C. Contenido sensible", situacion: "Aparece contenido xenófobo o racista.", como_empezar: "Detenemos y cuidamos el aula.", que_no_decir: ["No es para tanto"], que_decir: ["Este tema requiere evidencia y respeto"], como_cerrar: "Definimos acuerdos de convivencia y análisis crítico." },
              ]
            : [
                { id: "A", titulo: "A. Cadena", situacion: "Tu mamá comparte una cadena urgente.", como_empezar: "¿Lo revisamos juntas?", que_no_decir: ["Te engañan siempre"], que_decir: ["Veamos la fuente"], como_cerrar: "Acordamos pausar antes de reenviar." },
                { id: "B", titulo: "B. Miedo bancario", situacion: "Teme usar banca digital.", como_empezar: "Te acompaño paso a paso.", que_no_decir: ["Es obvio"], que_decir: ["Hagamos una prueba segura"], como_cerrar: "Dejamos un protocolo simple escrito." },
                { id: "C", titulo: "C. Ya transfirió", situacion: "Transferencia hecha por estafa.", como_empezar: "Todavía hay acciones posibles.", que_no_decir: ["Te lo advertí"], que_decir: ["Bloqueamos, denunciamos y documentamos"], como_cerrar: "Plan de recuperación y prevención para próxima vez." },
              ]
        }
      />
    );
  }
  if (slug.includes("kit") && slug !== "les-gdp-kit" && slug !== "les-csa-kit" && slug !== "les-mdd-kit-privacidad") {
    return <KitDePausa />;
  }

  return (
    <>
      {slug === "les-ssp-caso" && (
        <Card>
          <p className="text-sm text-[var(--texto-secundario)]">Audio del caso</p>
          <ReproductorAudio />
        </Card>
      )}
      <Card>
        <p className="text-[var(--color-crema)]">
          Contenido interactivo de la lección `{slug}` con enfoque de criterio digital.
        </p>
      </Card>
      <Card>
        <div className="grid gap-2">
          {["A", "B", "C", "D"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setChoice(id)}
              className="min-h-[56px] rounded-[var(--radius-sm)] border px-4 text-left"
              style={{
                borderColor: choice === id ? "#DB5227" : "rgba(255,255,255,0.16)",
                background: choice === id ? "rgba(219,82,39,0.14)" : "rgba(255,255,255,0.03)",
              }}
            >
              Opción {id}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onSave(`${slug}-respuesta`, { option: choice })}
            disabled={!choice}
            className="min-h-[56px] rounded-[var(--radius-sm)] bg-[#DB5227] px-4 text-sm font-bold text-white disabled:opacity-50"
          >
            Guardar respuesta inicial
          </button>
        </div>
      </Card>
      {(slug.endsWith("acciones") || slug.endsWith("decision") || slug.includes("politicas")) && (
        <Card>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[120px] w-full rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-3 text-[var(--color-crema)]"
            placeholder="Escribe tu reflexión..."
          />
          <button
            type="button"
            onClick={() => onSave(`${slug}-texto`, { text })}
            disabled={!text.trim()}
            className="mt-2 min-h-[56px] rounded-[var(--radius-sm)] bg-[#DB5227] px-4 text-sm font-bold text-white disabled:opacity-50"
          >
            Guardar en Firestore
          </button>
        </Card>
      )}
    </>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 md:p-6">
      {children}
    </section>
  );
}
