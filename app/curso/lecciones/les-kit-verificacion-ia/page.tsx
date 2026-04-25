"use client";

import Link from "next/link";
import { useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { KitVerificacionIA, type KitIaAnswers } from "@/components/curso/KitVerificacionIA";

export default function LeccionKitVerificacionIaPage() {
  const [saved, setSaved] = useState(false);
  return (
    <QuienHabloShell title="Tu Kit de Verificación" duration="Paso 5 · 15 min" step={5}>
      <p className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 text-[var(--texto-secundario)]">
        Antes de transferir, antes de llamar en pánico, aplica estas 5 preguntas.
      </p>
      <KitVerificacionIA
        onComplete={async (answers: KitIaAnswers) => {
          const res = await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "quien-hablo",
              moduleId: "mod-quien-hablo",
              tipo: "kit_verificacion_ia",
              data: answers,
            }),
          });
          setSaved(res.ok);
        }}
      />
      <aside className="rounded-[var(--radius)] border border-[#DB5227] bg-[rgba(219,82,39,0.08)] p-4 text-sm text-[var(--color-crema)]">
        Prueba definitiva: llama al número de siempre antes de cualquier transferencia.
      </aside>
      <div className="flex gap-2">
        <Link href="/curso/lecciones/les-como-funciona-ia-voz" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">← Volver</Link>
        <Link href="/curso/lecciones/les-antes-de-actuar" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>Seguir</Link>
      </div>
      {saved && <p className="text-sm text-[var(--texto-secundario)]">Kit guardado.</p>}
    </QuienHabloShell>
  );
}
