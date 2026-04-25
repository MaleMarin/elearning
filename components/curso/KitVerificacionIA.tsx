"use client";

import { useMemo, useState } from "react";

export type KitIaValue = "confirma" | "duda" | "alerta";
export type KitIaAnswers = Record<string, KitIaValue>;

const QUESTIONS = [
  "¿El número desde donde llega está guardado en mis contactos?",
  "¿La persona me llama por mi nombre?",
  "¿Puedo verificar que es esa persona con algo que solo ella sabría?",
  "¿La urgencia tiene una explicación que tiene sentido?",
  "¿Alguien más de su entorno puede confirmar que está bien?",
];

export function KitVerificacionIA({
  initialAnswers = {},
  onComplete,
}: {
  initialAnswers?: KitIaAnswers;
  onComplete?: (answers: KitIaAnswers) => void;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<KitIaAnswers>(initialAnswers);
  const done = index >= QUESTIONS.length;

  const summary = useMemo(() => {
    const values = Object.values(answers);
    return {
      confirma: values.filter((v) => v === "confirma").length,
      duda: values.filter((v) => v === "duda").length,
      alerta: values.filter((v) => v === "alerta").length,
    };
  }, [answers]);

  const pick = (value: KitIaValue) => {
    const key = `p${index + 1}`;
    const next = { ...answers, [key]: value };
    setAnswers(next);
    if (index < QUESTIONS.length - 1) {
      setTimeout(() => setIndex((v) => v + 1), 140);
    } else {
      setIndex(QUESTIONS.length);
      onComplete?.(next);
    }
  };

  if (done) {
    const majority =
      summary.alerta >= summary.confirma && summary.alerta >= summary.duda
        ? "alerta"
        : summary.duda >= summary.confirma
          ? "duda"
          : "confirma";
    const copy =
      majority === "confirma"
        ? "Las señales apuntan a que puede ser real. Igual, llama al número de siempre antes de transferir."
        : majority === "duda"
          ? "Hay suficientes dudas para pausar. No transfieras todavía. Verifica primero por otro canal."
          : "Este patrón coincide con estafa por voz clonada. No transfieras. Verifica y reporta.";
    return (
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h3 className="text-3xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          Resultado del Kit de Verificación
        </h3>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          <Stat label="CONFIRMA" value={summary.confirma} color="#22c55e" />
          <Stat label="DUDA" value={summary.duda} color="#F5C800" />
          <Stat label="ALERTA" value={summary.alerta} color="#ef4444" />
        </div>
        <p className="mt-4 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
          {copy}
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
      <div className="mb-2 text-xs text-[var(--texto-secundario)]">Pregunta {index + 1} de {QUESTIONS.length}</div>
      <div className="h-1 rounded-full bg-[rgba(255,255,255,0.12)]">
        <div className="h-full rounded-full bg-[#023661] transition-all" style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }} />
      </div>
      <h3 className="mt-5 text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        {QUESTIONS[index]}
      </h3>
      <div className="mt-4 grid gap-2">
        <Opt text="✅ CONFIRMA que es real" onClick={() => pick("confirma")} color="#22c55e" />
        <Opt text="⚠️ GENERA DUDA" onClick={() => pick("duda")} color="#F5C800" />
        <Opt text="❌ SEÑAL DE ALERTA" onClick={() => pick("alerta")} color="#ef4444" />
      </div>
    </section>
  );
}

function Opt({ text, onClick, color }: { text: string; onClick: () => void; color: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
      style={{ border: `1px solid ${color}88`, background: `${color}18`, color: "var(--color-crema)" }}
    >
      {text}
    </button>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-[var(--radius-sm)] p-4" style={{ border: `1px solid ${color}88`, background: `${color}18` }}>
      <p className="text-xs text-[var(--texto-secundario)]">{label}</p>
      <p className="text-3xl font-bold text-[var(--color-crema)]">{value}</p>
    </div>
  );
}
