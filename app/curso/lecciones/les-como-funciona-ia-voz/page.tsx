"use client";

import Link from "next/link";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { DiagramaIA } from "@/components/curso/DiagramaIA";
import { Sigla } from "@/components/curso/Sigla";
import { GlosarioPanel } from "@/components/curso/GlosarioPanel";

export default function LeccionComoFuncionaIaVozPage() {
  return (
    <QuienHabloShell title="Cómo funciona la IA que hace esto" duration="Paso 4 · 15 min" step={4}>
      <p className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 text-[var(--texto-secundario)]">
        No necesitas saber programar para entender esto sobre <Sigla sigla="IA" />.
      </p>
      <DiagramaIA />
      <aside className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 text-sm text-[var(--texto-secundario)]">
        Esto no significa que todos los audios de personas conocidas sean falsos. Significa que ahora tienes una razón más para verificar antes de actuar.
      </aside>
      <div className="flex gap-2">
        <Link href="/curso/lecciones/les-escucha-de-nuevo" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">← Volver</Link>
        <Link href="/curso/lecciones/les-kit-verificacion-ia" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>Seguir</Link>
      </div>
      <GlosarioPanel siglas={["IA"]} />
    </QuienHabloShell>
  );
}
