"use client";

interface BarraProgresoCursoProps {
  pasoActual: number;
  totalPasos: number;
  colorCurso: string;
}

export function BarraProgresoCurso({
  pasoActual,
  totalPasos,
  colorCurso,
}: BarraProgresoCursoProps) {
  const safeTotal = Math.max(1, totalPasos);
  const safePaso = Math.min(Math.max(1, pasoActual), safeTotal);
  const all = Array.from({ length: safeTotal }, (_, idx) => idx + 1);
  const start = Math.max(1, safePaso - 2);
  const end = Math.min(safeTotal, safePaso + 2);
  const mobileSteps = all.filter((n) => n >= start && n <= end);

  return (
    <div
      className="sticky top-0 z-10 px-4 py-3 md:px-6"
      style={{
        background: "rgba(10,12,18,0.9)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div className="hidden sm:flex items-center gap-2" aria-label={`Paso ${safePaso} de ${safeTotal}`}>
        {all.map((n) => (
          <Dot key={n} n={n} pasoActual={safePaso} colorCurso={colorCurso} />
        ))}
      </div>
      <div className="flex sm:hidden items-center gap-1" aria-label={`Paso ${safePaso} de ${safeTotal}`}>
        {mobileSteps.map((n) => (
          <Dot key={n} n={n} pasoActual={safePaso} colorCurso={colorCurso} />
        ))}
      </div>
      <p
        className="mt-2 text-xs"
        style={{
          color: "rgba(255,255,255,0.5)",
          fontFamily: "var(--font-ui), sans-serif",
          fontSize: "0.75rem",
        }}
      >
        Paso {safePaso} de {safeTotal}
      </p>
    </div>
  );
}

function Dot({
  n,
  pasoActual,
  colorCurso,
}: {
  n: number;
  pasoActual: number;
  colorCurso: string;
}) {
  const completed = n < pasoActual;
  const active = n === pasoActual;
  return (
    <span
      className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white ${active ? "animate-pulse" : ""}`}
      style={{
        background: active
          ? "#DB5227"
          : completed
            ? colorCurso
            : "rgba(255,255,255,0.2)",
      }}
      aria-hidden
    >
      {completed ? "✓" : ""}
    </span>
  );
}
