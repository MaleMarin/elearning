"use client";

import Link from "next/link";
import { useState } from "react";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";

export default function LeccionPanicoPage() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <AntesCompartirShell title="Así se fabrica el pánico" duration="Paso 4 · 12 min" step={{ current: 5 }}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h3 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          Qué es y qué no es desinformación
        </h3>
        <p className="mt-3 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
          No toda información incorrecta es igual: hay error por descuido, descontextualización y mensajes que mezclan datos, rumor e interpretación.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <Card title="DESINFORMACIÓN" body="Información falsa o engañosa que puede afectar decisiones." />
          <Card title="DESCONTEXTUALIZACIÓN" body="Foto real usada con contexto falso." />
          <Card title="SESGO MEDIÁTICO" body="Selección de datos y tono emocional que desbalancea." />
        </div>
      </section>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <p
          className="text-center text-[clamp(2rem,8vw,3.8rem)] text-[#DB5227]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Lo viral no equivale a lo verdadero.
        </p>
      </section>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <label className="text-sm text-[var(--texto-secundario)]">
          Después de leer esto, ¿qué ves ahora en la publicación de Artemis II que no habías visto al inicio?
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 w-full min-h-[110px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--color-crema)]"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={async () => {
              const res = await fetch("/api/curso/momentos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  courseId: "antes-de-compartir",
                  moduleId: "mod-antes-de-compartir",
                  tipo: "reflexion_panico",
                  response: text.trim(),
                }),
              });
              setSaved(res.ok);
            }}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white"
            style={{ background: "#DB5227" }}
          >
            Guardar reflexión
          </button>
          <Link href="/curso/lecciones/les-kit-de-pausa" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
            Seguir
          </Link>
        </div>
        {saved && <p className="mt-2 text-sm text-[var(--texto-secundario)]">Reflexión guardada.</p>}
      </section>
    </AntesCompartirShell>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-4">
      <p className="text-sm font-bold text-[var(--color-crema)]">{title}</p>
      <p className="mt-2 text-sm text-[var(--texto-secundario)]">{body}</p>
    </article>
  );
}
