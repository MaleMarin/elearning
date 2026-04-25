"use client";

import { useState } from "react";
import Link from "next/link";

interface Momento3Props {
  courseId: string;
  moduleId: string;
  moduleTitle: string;
  question: string;
  nextHref?: string;
}

export function Momento3({
  courseId,
  moduleId,
  moduleTitle,
  question,
  nextHref = "/curso",
}: Momento3Props) {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/curso/momentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          courseId,
          moduleId,
          tipo: "momento3",
          response: text.trim(),
        }),
      });
      if (!res.ok) return;
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 md:p-8"
      aria-label={`Momento 3 del módulo ${moduleTitle}`}
    >
      <p className="uppercase tracking-[0.14em] text-xs font-semibold text-[var(--texto-secundario)]">
        Momento 3
      </p>
      <h3
        className="mt-1 text-3xl leading-none text-[var(--color-crema)]"
        style={{ fontFamily: "var(--font-display), sans-serif" }}
      >
        Cierre y reflexión
      </h3>
      <p
        className="mt-3 text-lg text-[var(--color-crema)]"
        style={{ fontFamily: "var(--font-serif), serif" }}
      >
        {question}
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-4 w-full min-h-[120px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--texto-principal)]"
        placeholder="Escribe tu reflexión..."
        maxLength={2200}
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          style={{ background: "var(--color-naranja)" }}
        >
          {saving ? "Guardando..." : saved ? "Guardado" : "Guardar reflexión"}
        </button>
        <Link
          href={nextHref}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium border border-[var(--surface-border)] text-[var(--color-crema)] hover:bg-[var(--surface-hover)]"
        >
          Ver el siguiente módulo
        </Link>
      </div>
    </section>
  );
}
