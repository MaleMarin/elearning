"use client";

import { useState } from "react";
import Link from "next/link";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";

type InitialOption = "compartir" | "esperar" | "revisar" | "asumir";

const OPTIONS: { id: InitialOption; label: string }[] = [
  { id: "compartir", label: "A. La comparto porque parece importante" },
  { id: "esperar", label: "B. Espero un poco para ver si se aclara" },
  {
    id: "revisar",
    label: "C. Reviso qué parte está confirmada y qué parte es interpretación",
  },
  { id: "asumir", label: "D. Asumo que hubo un problema" },
];

export default function LeccionTeLlegoEstoPage() {
  const [selected, setSelected] = useState<InitialOption | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!selected || saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/curso/momentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          courseId: "antes-de-compartir",
          moduleId: "mod-antes-de-compartir",
          tipo: "decision_inicial",
          data: { option: selected },
          response: selected,
        }),
      });
      if (res.ok) setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AntesCompartirShell title="Te llegó esto" duration="Paso 1 · 10 min" step={{ current: 2 }}>
      <article className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 sm:p-6">
        <div className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-4">
          <p className="text-sm text-[var(--texto-secundario)]">@astro-alerta · ahora</p>
          <div className="my-3 h-[170px] w-full rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[linear-gradient(145deg,#1e3550,#0b1f35)]" />
          <p
            className="text-[var(--color-crema)]"
            style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
          >
            "Algo no cuadra con Artemis II. La cápsula ya cayó al océano, pero los astronautas siguen adentro.
            Durante varios minutos no hubo comunicación. Dicen que todo salió bien, pero esta imagen deja muchas dudas.
            ¿Es realmente un procedimiento normal o están ocultando un problema?"
          </p>
        </div>
        <p className="mt-3 text-sm text-[var(--texto-secundario)]">
          La cápsula ya está en el agua. Los astronautas todavía no han salido. Varias publicaciones dicen que "algo no cuadra".
        </p>
      </article>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 sm:p-6">
        <p className="text-sm text-[var(--texto-secundario)]">
          Antes de continuar, elige una opción:
        </p>
        <div className="mt-3 grid gap-2">
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
              style={{
                fontFamily: "var(--font-ui), sans-serif",
                border:
                  selected === option.id
                    ? "1px solid #DB5227"
                    : "1px solid rgba(255,255,255,0.12)",
                background:
                  selected === option.id
                    ? "rgba(219,82,39,0.1)"
                    : "rgba(255,255,255,0.02)",
                color: "var(--color-crema)",
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={save}
            disabled={!selected || saving}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white disabled:opacity-50"
            style={{ background: "#DB5227" }}
          >
            {saving ? "Guardando..." : "Guardar respuesta inicial"}
          </button>
          <Link
            href="/curso/lecciones/les-lo-que-te-hizo-reaccionar"
            className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]"
          >
            Seguir
          </Link>
        </div>
        {saved && (
          <p className="mt-2 text-sm text-[var(--texto-secundario)]">
            Guardaste tu respuesta inicial. Al final del módulo vas a volver a esta decisión.
          </p>
        )}
      </section>
    </AntesCompartirShell>
  );
}
