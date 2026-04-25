"use client";

import { useMemo, useState } from "react";
import type { KitIaAnswers } from "@/components/curso/KitVerificacionIA";
import { Sigla } from "@/components/curso/Sigla";

type ActionValue = "no_transferir" | "llamar_directo" | "pregunta_personal" | "reportar";

const ACTION_COPY: Record<ActionValue, string> = {
  no_transferir:
    "Decisión correcta si hay duda. Ninguna emergencia real requiere transferir antes de hablar directo.",
  llamar_directo:
    "Verificación más simple y efectiva: usa el número de siempre.",
  pregunta_personal:
    "Buena táctica con límite: usa una pregunta muy específica no pública.",
  reportar:
    "Si confirmas estafa, guarda evidencia y reporta: PDI Chile o CONDUSEF México.",
};

export function DecisionAccion({
  initialAnswers,
  onDecision,
  labels = [
    "No transferir y verificar primero",
    "Llamar directamente a esa persona",
    "Preguntar algo que solo ella sabría",
    "Reportar como posible estafa",
  ],
}: {
  initialAnswers?: KitIaAnswers;
  onDecision?: (value: ActionValue) => void;
  labels?: [string, string, string, string];
}) {
  const [decision, setDecision] = useState<ActionValue | null>(null);
  const rows = useMemo(
    () =>
      [1, 2, 3, 4, 5].map((i) => ({
        q: `Pregunta ${i}`,
        v: initialAnswers?.[`p${i}`] ?? "-",
      })),
    [initialAnswers]
  );

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
      <div className="grid gap-2">
        {rows.map((r) => (
          <div key={r.q} className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-3">
            <span className="text-sm text-[var(--color-crema)]">{r.q}</span>
            <span className="text-xs uppercase text-[var(--texto-secundario)]">{r.v}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-2">
        {([
          ["no_transferir", labels[0]],
          ["llamar_directo", labels[1]],
          ["pregunta_personal", labels[2]],
          ["reportar", labels[3]],
        ] as [ActionValue, string][]).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setDecision(id);
              onDecision?.(id);
            }}
            className="w-full min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
            style={{
              border: decision === id ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
              background: decision === id ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
              color: "var(--color-crema)",
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {decision && (
        <div className="mt-4 rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-4">
          <p className="text-sm text-[var(--texto-secundario)]">{ACTION_COPY[decision]}</p>
          <div className="mt-2 flex flex-col gap-1 text-sm">
            <a href="https://www.pdichile.cl" target="_blank" rel="noreferrer" className="text-[#DB5227] underline">
              <Sigla sigla="PDI" /> Cibercrimen (Chile)
            </a>
            <a href="https://www.condusef.gob.mx" target="_blank" rel="noreferrer" className="text-[#DB5227] underline">
              <Sigla sigla="CONDUSEF" /> (México)
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
