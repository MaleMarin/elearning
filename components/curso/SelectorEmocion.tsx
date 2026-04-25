"use client";

import { useMemo, useState } from "react";

export type EmocionValue =
  | "apuro"
  | "preocupacion"
  | "desconfianza"
  | "curiosidad"
  | "alarma";

const OPTIONS: { id: EmocionValue; label: string; feedback: string }[] = [
  {
    id: "apuro",
    label: "Apuro",
    feedback:
      "El apuro es la emoción que más beneficia a la desinformación. La urgencia muchas veces es una táctica, no una realidad.",
  },
  {
    id: "preocupacion",
    label: "Preocupación",
    feedback:
      "La preocupación legítima puede nublarnos para evaluar si la amenaza es real o construida.",
  },
  {
    id: "desconfianza",
    label: "Desconfianza",
    feedback:
      "La desconfianza puede ser bien fundada. También puede hacernos ver conspiraciones donde hay errores simples.",
  },
  {
    id: "curiosidad",
    label: "Curiosidad",
    feedback:
      "La curiosidad es el mejor punto de partida. Úsala para buscar, no para concluir.",
  },
  {
    id: "alarma",
    label: "Alarma",
    feedback:
      "La alarma nos prepara para actuar. Pero actuar primero y pensar después suele empeorar las cosas.",
  },
];

interface SelectorEmocionProps {
  initialValue?: EmocionValue | null;
  onSelect?: (value: EmocionValue) => void;
}

export function SelectorEmocion({ initialValue = null, onSelect }: SelectorEmocionProps) {
  const [selected, setSelected] = useState<EmocionValue | null>(initialValue);

  const feedback = useMemo(
    () => OPTIONS.find((o) => o.id === selected)?.feedback ?? "",
    [selected]
  );

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 md:p-6">
      <p
        className="text-lg text-[var(--color-crema)]"
        style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.75 }}
      >
        ¿Qué sentiste más fuerte?
      </p>
      <div className="mt-4 grid gap-2">
        {OPTIONS.map((option) => {
          const active = selected === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                setSelected(option.id);
                onSelect?.(option.id);
              }}
              className="w-full min-h-[56px] rounded-[var(--radius-sm)] px-4 py-3 text-left text-base font-bold transition-all"
              style={{
                fontFamily: "var(--font-ui), sans-serif",
                color: "var(--color-crema)",
                border: active
                  ? "1px solid #DB5227"
                  : "1px solid rgba(255,255,255,0.12)",
                background: active
                  ? "rgba(219,82,39,0.1)"
                  : "rgba(255,255,255,0.02)",
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {selected && (
        <div className="mt-4 rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-4 animate-[fadeIn_.2s_ease]">
          <p
            className="text-[var(--texto-secundario)]"
            style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
          >
            {feedback}
          </p>
          <p className="mt-2 text-sm text-[var(--texto-secundario)]">
            Reconocer qué se activó en ti es una primera forma de frenar y mirar mejor.
          </p>
        </div>
      )}
    </section>
  );
}
