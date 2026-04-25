"use client";

import { useEffect, useState } from "react";

interface Momento1Props {
  courseId: string;
  moduleId: string;
  moduleTitle: string;
  instruction: string;
  content: string;
  onReady?: () => void;
}

export function Momento1({
  courseId,
  moduleId,
  moduleTitle,
  instruction,
  content,
  onReady,
}: Momento1Props) {
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(
      `/api/curso/momentos?courseId=${encodeURIComponent(courseId)}&moduleId=${encodeURIComponent(moduleId)}&tipo=momento1`,
      { credentials: "include" }
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { completed?: boolean; response?: string } | null) => {
        if (cancelled) return;
        setCompleted(d?.completed === true);
        setText(d?.response ?? "");
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [courseId, moduleId]);

  useEffect(() => {
    if (completed) onReady?.();
  }, [completed, onReady]);

  const saveAndUnlock = async () => {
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
          tipo: "momento1",
          response: text.trim(),
          unlocked: true,
        }),
      });
      if (!res.ok) return;
      setCompleted(true);
      onReady?.();
    } finally {
      setSaving(false);
    }
  };

  const skipNow = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await fetch("/api/curso/momentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          courseId,
          moduleId,
          tipo: "momento1",
          response: text.trim(),
          unlocked: true,
          skipped: true,
        }),
      });
      setCompleted(true);
      onReady?.();
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-sm text-[var(--texto-secundario)]">Preparando Momento 1...</p>;
  }

  if (completed) return null;

  return (
    <section
      className="rounded-[var(--radius)] p-6 md:p-8 shadow-[var(--neu-shadow-out-sm)] border border-[var(--surface-border)]"
      style={{ background: "#F5F0E8", color: "#0A0C12" }}
      aria-label={`Momento 1 del módulo ${moduleTitle}`}
    >
      <p
        className="uppercase tracking-[0.14em] text-xs font-semibold"
        style={{ color: "#023661", fontFamily: "var(--font-ui), sans-serif" }}
      >
        Antes de empezar - 15 minutos
      </p>
      <h2
        className="mt-2 text-3xl leading-none"
        style={{ fontFamily: "var(--font-display), sans-serif", color: "#023661" }}
      >
        Momento 1
      </h2>
      <p className="mt-2 text-sm" style={{ color: "#3b3b3b" }}>
        {instruction}
      </p>
      <p
        className="mt-4 text-lg leading-relaxed"
        style={{ fontFamily: "var(--font-serif), serif" }}
      >
        {content}
      </p>
      <label className="mt-5 block text-sm font-medium" htmlFor={`momento1-${moduleId}`}>
        Tu respuesta
      </label>
      <textarea
        id={`momento1-${moduleId}`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-2 w-full min-h-[120px] rounded-[var(--radius-sm)] border border-[#d9d1c8] bg-white px-3 py-2 text-sm"
        placeholder="Escribe aquí tu reflexión inicial..."
        maxLength={2200}
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={saveAndUnlock}
          disabled={saving}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          style={{ background: "#DB5227" }}
        >
          {saving ? "Guardando..." : "Ya lo hice, entrar al módulo"}
        </button>
        <button
          type="button"
          onClick={skipNow}
          disabled={saving}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium border border-[#023661] text-[#023661] disabled:opacity-60"
        >
          Omitir por ahora
        </button>
      </div>
    </section>
  );
}
