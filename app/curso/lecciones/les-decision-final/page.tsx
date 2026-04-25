"use client";

import Link from "next/link";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";
import { DecisionFinal } from "@/components/curso/DecisionFinal";

export default function LeccionDecisionFinalPage() {
  return (
    <AntesCompartirShell title="Tu decisión final" duration="Paso 8 · 10 min" step={{ current: 8 }}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <p
          className="text-[var(--texto-secundario)]"
          style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
        >
          Ya no estás en el punto de partida. Ahora vas a cerrar el caso comparando tu decisión inicial con la decisión final fundamentada.
        </p>
      </section>

      <DecisionFinal courseId="antes-de-compartir" moduleId="mod-antes-de-compartir" />

      <div className="flex flex-wrap gap-2">
        <Link href="/curso/lecciones/les-responder-sin-eco" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
          ← Volver
        </Link>
        <Link href="/curso/quiz/quiz-antes-de-compartir" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>
          Ir a autoevaluación
        </Link>
      </div>
    </AntesCompartirShell>
  );
}
