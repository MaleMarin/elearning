"use client";

import { useMemo, useState } from "react";
import { ReproductorAudio } from "@/components/curso/ReproductorAudio";

const MARKERS = [
  { at: 2, label: "La respiración", tip: "Las voces clonadas no respiran de forma natural." },
  { at: 5, label: "El nombre", tip: "Evitan nombres propios por precisión de síntesis." },
  { at: 9, label: "El ritmo", tip: "Ritmo demasiado constante puede ser señal sintética." },
  { at: 13, label: "Urgencia sin detalle", tip: "Vago en hechos, específico en el dinero." },
  { at: 18, label: "El contexto", tip: "Explica justo la duda que ibas a tener." },
  { at: 21, label: "El cierre", tip: "Bloquea preguntas y fuerza decisión rápida." },
];

export function SeñalesAudio() {
  const [time, setTime] = useState(0);
  const [selected, setSelected] = useState(0);

  const activeIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < MARKERS.length; i++) if (time >= MARKERS[i].at) idx = i;
    return idx;
  }, [time]);

  const current = MARKERS[selected ?? activeIdx] ?? MARKERS[0];

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
      <ReproductorAudio
        onTimeUpdate={(t) => {
          setTime(t);
          const idx = MARKERS.findIndex((m, i) => t >= m.at && (i === MARKERS.length - 1 || t < MARKERS[i + 1].at));
          if (idx >= 0) setSelected(idx);
        }}
        markers={MARKERS.map((m) => m.at)}
        pauseOnMarker
      />
      <div className="mt-4 grid grid-cols-6 gap-1">
        {MARKERS.map((m, idx) => (
          <button
            key={m.at}
            type="button"
            onClick={() => setSelected(idx)}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-1 text-[10px] font-bold"
            style={{
              border: idx === selected ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
              background: idx === selected ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
              color: "var(--color-crema)",
            }}
          >
            {`0:${String(m.at).padStart(2, "0")}`}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-3">
        <p className="text-sm font-bold text-[var(--color-crema)]">{current.label}</p>
        <p className="mt-1 text-sm text-[var(--texto-secundario)]">{current.tip}</p>
      </div>
    </section>
  );
}
