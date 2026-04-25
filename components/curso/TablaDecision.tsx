"use client";

import { useMemo, useState } from "react";
import { KIT_PAUSA_QUESTIONS, type KitAnswers, type KitValue } from "@/components/curso/KitDePausa";

const OPTIONS: { id: KitValue; label: string }[] = [
  { id: "claro", label: "CLARO" },
  { id: "dudoso", label: "DUDOSO" },
  { id: "falta", label: "FALTA INFORMACIÓN" },
];

interface TablaDecisionProps {
  initialAnswers: KitAnswers;
  onChange?: (answers: KitAnswers) => void;
  onDecision?: (value: "no_compartir" | "verificar_mas" | "compartir_contexto" | "responder_sin_amplificar") => void;
}

export function TablaDecision({ initialAnswers, onChange, onDecision }: TablaDecisionProps) {
  const [answers, setAnswers] = useState<KitAnswers>(initialAnswers);
  const [decision, setDecision] = useState<
    "no_compartir" | "verificar_mas" | "compartir_contexto" | "responder_sin_amplificar" | null
  >(null);

  const setCell = (index: number, value: KitValue) => {
    const key = `p${index + 1}`;
    const next = { ...answers, [key]: value };
    setAnswers(next);
    onChange?.(next);
  };

  const entries = useMemo(
    () => KIT_PAUSA_QUESTIONS.map((q, i) => ({ key: `p${i + 1}`, question: q, current: answers[`p${i + 1}`] })),
    [answers]
  );

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 md:p-6">
      <h3 className="text-3xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        Laboratorio de verificación
      </h3>

      <div className="mt-4 hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-left p-2 text-xs text-[var(--texto-secundario)]">Pregunta</th>
              {OPTIONS.map((o) => (
                <th key={o.id} className="p-2 text-xs text-[var(--texto-secundario)]">{o.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.map((row, idx) => (
              <tr key={row.key} className="border-t border-[var(--surface-border)]">
                <td className="p-2 text-sm text-[var(--color-crema)]">{row.question}</td>
                {OPTIONS.map((o) => {
                  const active = row.current === o.id;
                  return (
                    <td key={o.id} className="p-2">
                      <button
                        type="button"
                        onClick={() => setCell(idx, o.id)}
                        className="w-full min-h-[56px] rounded-[var(--radius-sm)] text-xs font-bold"
                        style={{
                          border: active ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
                          background: active ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
                          color: "var(--color-crema)",
                        }}
                      >
                        {active ? "✓ " : ""}{o.label}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 grid gap-3 md:hidden">
        {entries.map((row, idx) => (
          <article key={row.key} className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-3">
            <p className="text-sm text-[var(--color-crema)]">{row.question}</p>
            <div className="mt-2 grid gap-2">
              {OPTIONS.map((o) => {
                const active = row.current === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setCell(idx, o.id)}
                    className="min-h-[56px] rounded-[var(--radius-sm)] text-sm font-bold"
                    style={{
                      border: active ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
                      background: active ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
                      color: "var(--color-crema)",
                    }}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-5 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
        No hace falta llegar a certeza total. Importa que tu decisión se base en señales observables, dudas concretas y evidencia disponible.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <DecisionButton
          active={decision === "no_compartir"}
          onClick={() => {
            setDecision("no_compartir");
            onDecision?.("no_compartir");
          }}
          label="No compartir todavía"
        />
        <DecisionButton
          active={decision === "verificar_mas"}
          onClick={() => {
            setDecision("verificar_mas");
            onDecision?.("verificar_mas");
          }}
          label="Verificar más"
        />
        <DecisionButton
          active={decision === "compartir_contexto"}
          onClick={() => {
            setDecision("compartir_contexto");
            onDecision?.("compartir_contexto");
          }}
          label="Compartir con contexto"
        />
        <DecisionButton
          active={decision === "responder_sin_amplificar"}
          onClick={() => {
            setDecision("responder_sin_amplificar");
            onDecision?.("responder_sin_amplificar");
          }}
          label="Responder sin amplificar"
        />
      </div>
    </section>
  );
}

function DecisionButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-base font-bold"
      style={{
        fontFamily: "var(--font-ui), sans-serif",
        border: active ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
        background: active ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
        color: "var(--color-crema)",
      }}
    >
      {label}
    </button>
  );
}
