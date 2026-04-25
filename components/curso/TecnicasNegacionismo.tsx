"use client";

import { useState } from "react";

type Tecnica = {
  numero: number;
  nombre: string;
  definicion: string;
  ejemplo_falso: string;
  la_realidad: string;
  dato?: string;
};

export function TecnicasNegacionismo({
  tecnicas,
}: {
  tecnicas: Tecnica[];
}) {
  const [openId, setOpenId] = useState<number>(tecnicas[0]?.numero ?? 1);

  return (
    <section className="space-y-3">
      {tecnicas.map((t) => {
        const open = openId === t.numero;
        return (
          <article
            key={t.numero}
            className="overflow-hidden rounded-[var(--radius)] border border-[var(--surface-border)]"
          >
            <button
              type="button"
              onClick={() => setOpenId((prev) => (prev === t.numero ? -1 : t.numero))}
              className="flex min-h-[56px] w-full items-center justify-between px-4 py-3 text-left"
              style={{
                background: open ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
              }}
            >
              <span
                className="text-xl text-[var(--color-crema)]"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                {t.numero}. {t.nombre}
              </span>
              <span
                className="inline-block text-white transition-transform duration-200"
                style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
              >
                ⌄
              </span>
            </button>

            <div
              className="transition-all duration-300"
              style={{
                maxHeight: open ? "520px" : "0px",
                opacity: open ? 1 : 0,
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <div className="space-y-3 p-4">
                <p
                  className="text-[var(--texto-secundario)]"
                  style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.7 }}
                >
                  {t.definicion}
                </p>
                <div className="rounded-[var(--radius-sm)] bg-[rgba(239,68,68,0.12)] p-3">
                  <p className="text-sm font-bold text-[#ef4444]">Lo que dice</p>
                  <p className="mt-1 text-sm text-[#fecaca]">{t.ejemplo_falso}</p>
                </div>
                <div className="rounded-[var(--radius-sm)] bg-[rgba(34,197,94,0.12)] p-3">
                  <p className="text-sm font-bold text-[#22c55e]">La realidad</p>
                  <p className="mt-1 text-sm text-[#bbf7d0]">{t.la_realidad}</p>
                </div>
                {t.dato && (
                  <div className="rounded-[var(--radius-sm)] border-l-4 border-[#DB5227] bg-[rgba(219,82,39,0.12)] p-3">
                    <p className="text-sm text-[var(--color-crema)]">{t.dato}</p>
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
