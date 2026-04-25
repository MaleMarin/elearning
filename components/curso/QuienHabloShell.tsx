"use client";

import Link from "next/link";
import { GlosarioPanel } from "@/components/curso/GlosarioPanel";

export function QuienHabloShell({
  title,
  duration,
  step,
  children,
  siglas = [],
}: {
  title: string;
  duration: string;
  step: number;
  children: React.ReactNode;
  siglas?: string[];
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-3 py-6 sm:px-4">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/curso" className="text-sm text-[var(--texto-secundario)] hover:underline">
          ← Volver al curso
        </Link>
        <span className="text-xs uppercase tracking-[0.12em] text-[var(--texto-secundario)]">¿Quién habló?</span>
      </div>
      <h1 className="text-[clamp(2rem,8vw,3.8rem)] leading-[0.95] text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        {title}
      </h1>
      <p className="mt-1 text-sm text-[var(--texto-secundario)]">{duration}</p>
      <div className="mt-4 rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-3">
        <div className="grid grid-cols-8 gap-1">
          {Array.from({ length: 8 }, (_, i) => {
            const n = i + 1;
            const state = n < step ? "done" : n === step ? "active" : "pending";
            return (
              <div
                key={n}
                className="h-8 rounded-[6px] text-center text-[11px] font-bold leading-8"
                style={{
                  color: state === "pending" ? "rgba(255,255,255,0.7)" : "#fff",
                  background:
                    state === "active"
                      ? "#DB5227"
                      : state === "done"
                        ? "#023661"
                        : "rgba(255,255,255,0.2)",
                }}
              >
                {n}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-5 space-y-4">{children}</div>
      <GlosarioPanel siglas={siglas} />
    </main>
  );
}
