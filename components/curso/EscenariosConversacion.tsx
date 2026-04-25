"use client";

import { useMemo, useState } from "react";

type Escenario = {
  id: string;
  titulo: string;
  situacion: string;
  como_empezar: string;
  que_no_decir: string[];
  que_decir: string[];
  como_cerrar: string;
};

export function EscenariosConversacion({
  escenarios,
}: {
  escenarios: Escenario[];
}) {
  const [activeId, setActiveId] = useState<string>(escenarios[0]?.id ?? "");
  const current = useMemo(
    () => escenarios.find((e) => e.id === activeId) ?? escenarios[0],
    [activeId, escenarios]
  );

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 md:p-6">
      <div className="hidden gap-2 sm:flex">
        {escenarios.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => setActiveId(e.id)}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold"
            style={{
              border:
                activeId === e.id
                  ? "1px solid #DB5227"
                  : "1px solid rgba(255,255,255,0.16)",
              background:
                activeId === e.id
                  ? "rgba(219,82,39,0.14)"
                  : "rgba(255,255,255,0.03)",
            }}
          >
            {e.titulo}
          </button>
        ))}
      </div>

      <select
        className="sm:hidden min-h-[56px] w-full rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.04)] px-3"
        value={activeId}
        onChange={(e) => setActiveId(e.target.value)}
      >
        {escenarios.map((e) => (
          <option key={e.id} value={e.id}>
            {e.titulo}
          </option>
        ))}
      </select>

      {current && (
        <div className="mt-4 animate-[fadeIn_.2s_ease] space-y-3">
          <div>
            <p className="text-xs uppercase text-[var(--texto-secundario)]">
              La situación
            </p>
            <p
              className="mt-1 text-[var(--color-crema)]"
              style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.7 }}
            >
              {current.situacion}
            </p>
          </div>

          <div className="rounded-[var(--radius-sm)] bg-[rgba(34,197,94,0.12)] p-3">
            <p className="text-sm font-bold text-[#22c55e]">Cómo empezar</p>
            <p className="mt-1 text-sm text-[#bbf7d0]">{current.como_empezar}</p>
          </div>

          <div>
            <p className="text-sm font-bold text-[#ef4444]">Qué NO decir</p>
            <ul className="mt-1 space-y-1 text-sm text-[#fecaca]">
              {current.que_no_decir.map((item) => (
                <li key={item}>❌ {item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-[#22c55e]">Qué decir</p>
            <ul className="mt-1 space-y-1 text-sm text-[#bbf7d0]">
              {current.que_decir.map((item) => (
                <li key={item}>✅ {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-sm)] bg-[rgba(219,82,39,0.14)] p-3">
            <p className="text-sm font-bold text-[#fca38a]">Cómo cerrar</p>
            <p className="mt-1 text-sm text-[#fed7cc]">{current.como_cerrar}</p>
          </div>
        </div>
      )}
    </section>
  );
}
