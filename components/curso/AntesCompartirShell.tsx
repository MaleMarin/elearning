"use client";

import Link from "next/link";
import { GlosarioPanel } from "@/components/curso/GlosarioPanel";

interface StepInfo {
  current: number;
}

export function AntesCompartirShell({
  title,
  duration,
  children,
  step,
  siglas = [],
}: {
  title: string;
  duration: string;
  children: React.ReactNode;
  step: StepInfo;
  siglas?: string[];
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-3 py-6 sm:px-4">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/curso" className="text-sm text-[var(--texto-secundario)] hover:underline">
          ← Volver al curso
        </Link>
        <span className="text-xs uppercase tracking-[0.12em] text-[var(--texto-secundario)]">
          Antes de Compartir
        </span>
      </div>

      <header className="mb-4">
        <h1
          className="text-[clamp(2rem,8vw,3.8rem)] leading-[0.95] text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          {title}
        </h1>
        <p className="mt-1 text-sm text-[var(--texto-secundario)]">{duration}</p>
      </header>

      <ProgressSteps current={step.current} total={8} />

      <div className="mt-5 space-y-4">{children}</div>
      <GlosarioPanel siglas={siglas} />
    </main>
  );
}

function ProgressSteps({ current, total }: { current: number; total: number }) {
  return (
    <div className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-3">
      <div className="grid grid-cols-8 gap-1">
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1;
          const state = n < current ? "done" : n === current ? "active" : "pending";
          return (
            <div
              key={n}
              className="h-8 rounded-[6px] text-center text-[11px] font-bold leading-8"
              style={{
                fontFamily: "var(--font-ui), sans-serif",
                color: state === "pending" ? "rgba(255,255,255,0.6)" : "#fff",
                background:
                  state === "active"
                    ? "#DB5227"
                    : state === "done"
                      ? "rgba(255,255,255,0.9)"
                      : "rgba(255,255,255,0.2)",
              }}
            >
              {n}
            </div>
          );
        })}
      </div>
    </div>
  );
}
