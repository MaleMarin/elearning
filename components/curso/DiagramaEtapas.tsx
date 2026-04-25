"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Etapa = {
  numero: number;
  titulo: string;
  descripcion: string;
  icono?: string;
};

export function DiagramaEtapas({
  etapas,
  dato_destacado,
  color_curso = "#DB5227",
}: {
  etapas: Etapa[];
  dato_destacado?: string;
  color_curso?: string;
}) {
  const [active, setActive] = useState<number>(etapas[0]?.numero ?? 1);
  const [seen, setSeen] = useState<Record<number, boolean>>({});
  const refs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    etapas.forEach((e) => {
      const el = refs.current[e.numero];
      if (!el) return;
      const ob = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setSeen((prev) => ({ ...prev, [e.numero]: true }));
          }
        },
        { threshold: 0.35 }
      );
      ob.observe(el);
      observers.push(ob);
    });
    return () => observers.forEach((ob) => ob.disconnect());
  }, [etapas]);

  const progressPct = useMemo(() => {
    const total = etapas.length || 1;
    const done = Object.values(seen).filter(Boolean).length;
    return Math.min(100, (done / total) * 100);
  }, [etapas.length, seen]);

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 md:p-6">
      <div className="mb-4 h-1 w-full rounded-full bg-[rgba(255,255,255,0.12)]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progressPct}%`,
            background: color_curso,
          }}
        />
      </div>

      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-4">
        {etapas.map((etapa) => {
          const isActive = active === etapa.numero;
          return (
            <button
              key={etapa.numero}
              ref={(el) => {
                refs.current[etapa.numero] = el;
              }}
              type="button"
              onClick={() => setActive(etapa.numero)}
              className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-4 text-left transition-all"
              style={{
                background: isActive
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(255,255,255,0.03)",
                minHeight: "140px",
              }}
            >
              <div
                className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ background: color_curso }}
              >
                {etapa.numero}
              </div>
              <p
                className="text-base font-bold text-[var(--color-crema)]"
                style={{ fontFamily: "var(--font-ui), sans-serif" }}
              >
                {etapa.icono ? `${etapa.icono} ` : ""}
                {etapa.titulo}
              </p>
              <p
                className="mt-2 text-sm text-[var(--texto-secundario)]"
                style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.7 }}
              >
                {isActive ? etapa.descripcion : `${etapa.descripcion.slice(0, 72)}...`}
              </p>
            </button>
          );
        })}
      </div>

      {dato_destacado && (
        <div className="mt-6 rounded-[var(--radius-sm)] bg-[rgba(255,255,255,0.04)] p-5 text-center">
          <p
            className="text-3xl text-[var(--color-crema)]"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            {dato_destacado}
          </p>
        </div>
      )}
    </section>
  );
}
