"use client";

import { useEffect, useRef, useState } from "react";

type Concepto = {
  nombre: string;
  produce: string;
  como: string;
  ejemplo: string;
  dato?: string;
};

export function ComparadorConceptos({
  concepto_a,
  concepto_b,
  cierre,
}: {
  concepto_a: Concepto;
  concepto_b: Concepto;
  cierre: string;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 md:p-6"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <CardConcepto concepto={concepto_a} visible={visible} side="left" />
        <CardConcepto concepto={concepto_b} visible={visible} side="right" />
      </div>
      <div className="mt-6 border-t border-[var(--surface-border)] pt-4">
        <p
          className="text-center italic text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.7 }}
        >
          {cierre}
        </p>
      </div>
    </section>
  );
}

function CardConcepto({
  concepto,
  visible,
  side,
}: {
  concepto: Concepto;
  visible: boolean;
  side: "left" | "right";
}) {
  const offset = side === "left" ? -28 : 28;
  return (
    <article
      className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-4 transition-all duration-700"
      style={{
        transform: visible ? "translateX(0)" : `translateX(${offset}px)`,
        opacity: visible ? 1 : 0.2,
      }}
    >
      <h3
        className="text-4xl leading-none text-[var(--color-crema)]"
        style={{ fontFamily: "var(--font-display), sans-serif" }}
      >
        {concepto.nombre}
      </h3>
      <Campo label="Produce" value={concepto.produce} />
      <Campo label="Cómo" value={concepto.como} />
      <Campo label="Ejemplo" value={concepto.ejemplo} />
      {concepto.dato && (
        <div className="mt-4 border-l-4 border-[#DB5227] bg-[rgba(219,82,39,0.08)] p-3">
          <p
            className="text-sm text-[var(--color-crema)]"
            style={{ fontFamily: "var(--font-serif), serif" }}
          >
            {concepto.dato}
          </p>
        </div>
      )}
    </article>
  );
}

function Campo({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-3">
      <p
        className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--texto-secundario)]"
        style={{ fontFamily: "var(--font-ui), sans-serif" }}
      >
        {label}
      </p>
      <p
        className="mt-1 text-[var(--color-crema)]"
        style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.7 }}
      >
        {value}
      </p>
    </div>
  );
}
