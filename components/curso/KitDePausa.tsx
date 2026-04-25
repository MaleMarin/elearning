"use client";

import { useMemo, useState } from "react";

export type KitValue = "claro" | "dudoso" | "falta";
export type KitAnswers = Record<string, KitValue>;

const QUESTIONS = [
  "¿Qué afirma exactamente?",
  "¿De dónde viene?",
  "¿Cuándo y dónde ocurrió?",
  "¿Qué evidencia muestra?",
  "¿Compartir ayuda o mete más ruido?",
];

interface KitDePausaProps {
  initialAnswers?: KitAnswers;
  onComplete?: (answers: KitAnswers) => void;
}

function chipStyle(active: boolean, color: string) {
  return {
    minHeight: "56px",
    borderRadius: "var(--radius-sm)",
    border: active ? `1px solid ${color}` : "1px solid rgba(255,255,255,0.14)",
    background: active ? `${color}1A` : "rgba(255,255,255,0.03)",
    color: "var(--color-crema)",
    fontWeight: 700,
    fontFamily: "var(--font-ui), sans-serif",
  } as const;
}

export function KitDePausa({ initialAnswers = {}, onComplete }: KitDePausaProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<KitAnswers>(initialAnswers);

  const currentKey = `p${index + 1}`;
  const done = index >= QUESTIONS.length;

  const summary = useMemo(() => {
    const values = Object.values(answers);
    return {
      claro: values.filter((v) => v === "claro").length,
      dudoso: values.filter((v) => v === "dudoso").length,
      falta: values.filter((v) => v === "falta").length,
    };
  }, [answers]);

  const select = (value: KitValue) => {
    const next = { ...answers, [currentKey]: value };
    setAnswers(next);
    if (index < QUESTIONS.length - 1) {
      setTimeout(() => setIndex((i) => i + 1), 150);
    } else {
      setIndex(QUESTIONS.length);
      onComplete?.(next);
    }
  };

  if (done) {
    return (
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h3 className="text-3xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          Resultado del Kit de Pausa
        </h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="rounded-[var(--radius-sm)] border border-[rgba(34,197,94,0.5)] bg-[rgba(34,197,94,0.1)] p-4">
            <p className="text-sm text-[var(--texto-secundario)]">CLARO</p>
            <p className="text-3xl font-bold text-[var(--color-crema)]">{summary.claro}</p>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-[rgba(245,158,11,0.5)] bg-[rgba(245,158,11,0.1)] p-4">
            <p className="text-sm text-[var(--texto-secundario)]">DUDOSO</p>
            <p className="text-3xl font-bold text-[var(--color-crema)]">{summary.dudoso}</p>
          </div>
          <div className="rounded-[var(--radius-sm)] border border-[rgba(239,68,68,0.5)] bg-[rgba(239,68,68,0.1)] p-4">
            <p className="text-sm text-[var(--texto-secundario)]">FALTA INFORMACIÓN</p>
            <p className="text-3xl font-bold text-[var(--color-crema)]">{summary.falta}</p>
          </div>
        </div>
        <p className="mt-4 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
          En este paso no necesitas decidir si la publicación es verdadera o falsa. Necesitas distinguir qué parte está clara, qué parte es dudosa y qué parte todavía no tiene suficiente información.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 overflow-hidden">
      <div className="mb-4 flex items-center justify-between text-xs text-[var(--texto-secundario)]">
        <span>Paso {index + 1} de {QUESTIONS.length}</span>
        <span>{Math.round(((index + 1) / QUESTIONS.length) * 100)}%</span>
      </div>
      <div className="h-1 rounded-full bg-[rgba(255,255,255,0.12)]">
        <div
          className="h-full rounded-full bg-[#DB5227] transition-all duration-300"
          style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }}
        />
      </div>
      <div
        className="mt-6 transition-transform duration-300"
        style={{ transform: `translateX(${0}px)` }}
      >
        <h3 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          {QUESTIONS[index]}
        </h3>
        <div className="mt-4 grid gap-2">
          <button type="button" style={chipStyle(false, "#22c55e")} onClick={() => select("claro")}>
            🟢 CLARO
          </button>
          <button type="button" style={chipStyle(false, "#f59e0b")} onClick={() => select("dudoso")}>
            🟡 DUDOSO
          </button>
          <button type="button" style={chipStyle(false, "#ef4444")} onClick={() => select("falta")}>
            🔴 FALTA INFORMACIÓN
          </button>
        </div>
      </div>
    </section>
  );
}

export const KIT_PAUSA_QUESTIONS = QUESTIONS;
