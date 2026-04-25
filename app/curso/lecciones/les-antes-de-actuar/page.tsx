"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { DecisionAccion } from "@/components/curso/DecisionAccion";
import type { KitIaAnswers } from "@/components/curso/KitVerificacionIA";

export default function LeccionAntesDeActuarPage() {
  const [initial, setInitial] = useState<KitIaAnswers>({});
  useEffect(() => {
    fetch("/api/curso/momentos?courseId=quien-hablo&moduleId=mod-quien-hablo&tipo=kit_verificacion_ia", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { data?: KitIaAnswers } | null) => setInitial(d?.data ?? {}))
      .catch(() => {});
  }, []);

  return (
    <QuienHabloShell title="Antes de actuar" duration="Paso 6 · 10 min" step={6}>
      <p className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 text-[var(--texto-secundario)]">
        Ya tienes un mapa de señales. Ahora decide la acción más segura.
      </p>
      <DecisionAccion
        initialAnswers={initial}
        onDecision={async (value) => {
          await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "quien-hablo",
              moduleId: "mod-quien-hablo",
              tipo: "decision_accion_qh",
              response: value,
            }),
          });
        }}
      />
      <div className="flex gap-2">
        <Link href="/curso/lecciones/les-kit-verificacion-ia" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">← Volver</Link>
        <Link href="/curso/lecciones/les-responder-sin-daño" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>Seguir</Link>
      </div>
    </QuienHabloShell>
  );
}
