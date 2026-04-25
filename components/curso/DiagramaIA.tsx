"use client";

import { useState } from "react";

const STEPS = [
  {
    t: "ETAPA 1 - EL MODELO APRENDE",
    d: "Un sistema escucha muchas voces y aprende patrones de tono, pausas y ritmo.",
    v: "Ondas de audio -> puntos -> patrón",
  },
  {
    t: "ETAPA 2 - CON POCO AUDIO ES SUFICIENTE",
    d: "Con 3 segundos de voz real puede generar audio nuevo que suena similar.",
    v: "Teléfono -> fragmento -> modelo",
  },
  {
    t: "ETAPA 3 - GENERA CUALQUIER TEXTO",
    d: "Una vez entrenado, puede leer cualquier frase que alguien escriba.",
    v: "Texto -> voz sintetizada",
  },
  {
    t: "ETAPA 4 - LLEGA A TU CELULAR",
    d: "El audio llega por mensajería en minutos y con costo muy bajo.",
    v: "Archivo -> WhatsApp -> celular",
  },
];

export function DiagramaIA() {
  const [idx, setIdx] = useState(0);
  const current = STEPS[idx];
  return (
    <section className="rounded-[var(--radius)] border border-[rgba(255,255,255,0.2)] bg-[#023661] p-6">
      <p className="text-xs uppercase tracking-[0.12em] text-[rgba(255,255,255,0.8)]">Diagrama IA</p>
      <h3 className="mt-2 text-3xl text-white" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        {current.t}
      </h3>
      <p className="mt-3 text-[rgba(255,255,255,0.92)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
        {current.d}
      </p>
      <div className="mt-4 rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.35)] bg-[rgba(255,255,255,0.08)] p-4 text-white">
        <svg viewBox="0 0 300 70" className="h-16 w-full">
          <path d="M5 40 C40 5, 80 65, 120 30 C160 5, 200 55, 245 25" stroke="white" strokeWidth="2" fill="none" />
          <circle cx={60 + idx * 55} cy={22 + (idx % 2) * 14} r="6" fill="#DB5227" />
        </svg>
        <p className="mt-2 text-sm">{current.v}</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex gap-1">
          {STEPS.map((_, i) => (
            <span key={i} className="h-2 w-6 rounded-full" style={{ background: i <= idx ? "#DB5227" : "rgba(255,255,255,0.35)" }} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIdx((v) => (v < STEPS.length - 1 ? v + 1 : 0))}
          className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white"
          style={{ background: "#DB5227" }}
        >
          {idx < STEPS.length - 1 ? "Siguiente etapa" : "Reiniciar"}
        </button>
      </div>
    </section>
  );
}
