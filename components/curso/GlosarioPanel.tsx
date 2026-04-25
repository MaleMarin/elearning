"use client";

import { useMemo, useState } from "react";
import { SIGLAS } from "@/lib/glosario/siglas";

export function GlosarioPanel({ siglas }: { siglas: string[] }) {
  const [open, setOpen] = useState(false);
  const list = useMemo(
    () =>
      Array.from(new Set(siglas))
        .map((s) => SIGLAS[s])
        .filter(Boolean),
    [siglas]
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 min-h-[56px] rounded-full px-4 text-sm font-bold text-white shadow-lg"
        style={{ background: "#DB5227" }}
      >
        📖 Glosario
      </button>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/55">
          <button type="button" aria-label="Cerrar glosario" className="absolute inset-0" onClick={() => setOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-full max-w-[360px] overflow-y-auto border-l border-[var(--surface-border)] bg-[#0f131b] p-4 sm:w-[360px]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                Glosario
              </h3>
              <button type="button" onClick={() => setOpen(false)} className="rounded px-2 py-1 text-sm text-[var(--texto-secundario)]">
                ✕
              </button>
            </div>
            <div className="grid gap-3">
              {list.length === 0 && <p className="text-sm text-[var(--texto-secundario)]">No hay siglas registradas en esta lección.</p>}
              {list.map((item) => (
                <article key={item.sigla} className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-3">
                  <p className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                    {item.sigla}
                  </p>
                  <p className="text-sm font-bold text-[var(--color-crema)]">{item.nombre_completo}</p>
                  <p className="mt-1 text-sm text-[var(--texto-secundario)]">{item.descripcion}</p>
                </article>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
