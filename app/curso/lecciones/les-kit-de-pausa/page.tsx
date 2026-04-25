"use client";

import Link from "next/link";
import { useState } from "react";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";
import { KitDePausa, type KitAnswers } from "@/components/curso/KitDePausa";

export default function LeccionKitPausaPage() {
  const [saved, setSaved] = useState(false);

  return (
    <AntesCompartirShell title="Tu Kit de Pausa" duration="Paso 5 · 15 min" step={{ current: 6 }}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 sm:p-6">
        <p
          className="text-[var(--texto-secundario)]"
          style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
        >
          Hasta aquí ya hiciste algo importante: no reaccionaste en automático. Ahora ordena esa duda con una herramienta simple.
        </p>
      </section>

      <KitDePausa
        onComplete={async (answers: KitAnswers) => {
          const res = await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "antes-de-compartir",
              moduleId: "mod-antes-de-compartir",
              tipo: "kit_de_pausa",
              data: answers,
            }),
          });
          setSaved(res.ok);
        }}
      />

      <aside className="rounded-[var(--radius)] border border-[#DB5227] bg-[rgba(219,82,39,0.08)] p-4">
        <p className="text-sm text-[var(--color-crema)]">
          Fuente cercana no es igual a fuente confiable. Separar vínculo y evidencia evita errores frecuentes.
        </p>
      </aside>

      <div className="flex flex-wrap gap-2">
        <Link href="/curso/lecciones/les-asi-se-fabrica-el-panico" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
          ← Volver
        </Link>
        <Link href="/curso/lecciones/les-laboratorio-verificacion" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>
          Seguir
        </Link>
      </div>
      {saved && <p className="text-sm text-[var(--texto-secundario)]">Kit de Pausa guardado.</p>}
    </AntesCompartirShell>
  );
}
