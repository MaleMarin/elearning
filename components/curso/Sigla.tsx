"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SIGLAS } from "@/lib/glosario/siglas";

export function Sigla({ sigla, mostrarTooltip = true }: { sigla: string; mostrarTooltip?: boolean }) {
  const data = SIGLAS[sigla];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (!ref.current) return;
      if (ref.current.contains(e.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  if (!data) return <>{sigla}</>;

  return (
    <span className="relative inline-block" ref={ref}>
      <span
        role="button"
        aria-label={`Abrir definición de ${sigla}`}
        tabIndex={0}
        onMouseEnter={() => mostrarTooltip && setOpen(true)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
          if (e.key === "Escape") setOpen(false);
        }}
        className="cursor-pointer underline decoration-dotted underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DB5227] rounded-[4px]"
        style={{ color: "#DB5227", textDecorationColor: "#DB5227" }}
      >
        {sigla}
      </span>
      {mostrarTooltip && open && (
        <div className="absolute left-0 top-[120%] z-40 w-[min(88vw,340px)] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[#11151d] p-3 shadow-xl">
          <p className="text-3xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
            {data.sigla}
          </p>
          <p className="text-sm font-bold text-[var(--color-crema)]" style={{ fontFamily: "var(--font-ui), sans-serif" }}>
            {data.nombre_completo}
          </p>
          <p className="mt-1 text-sm text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif" }}>
            {data.descripcion}
          </p>
          {data.ejemplo && (
            <p className="mt-2 text-xs italic text-[rgba(245,240,232,0.65)]">{data.ejemplo}</p>
          )}
          <Link className="mt-3 inline-block text-sm font-semibold text-[#DB5227] underline" href={`/glosario#${data.sigla}`}>
            Ver en glosario →
          </Link>
        </div>
      )}
    </span>
  );
}
