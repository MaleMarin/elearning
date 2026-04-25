"use client";

import Link from "next/link";
import { useState } from "react";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";
import { SelectorEmocion, type EmocionValue } from "@/components/curso/SelectorEmocion";

export default function LeccionReaccionPage() {
  const [emocion, setEmocion] = useState<EmocionValue | null>(null);
  const [saved, setSaved] = useState(false);

  return (
    <AntesCompartirShell
      title="Lo que te hizo reaccionar"
      duration="Paso 2 · 8 min"
      step={{ current: 3 }}
    >
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 sm:p-6">
        <p
          className="text-[var(--texto-secundario)]"
          style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
        >
          Antes de verificar un contenido, conviene notar qué te hizo reaccionar. No para juzgarte, sino para recuperar distancia.
        </p>
      </section>

      <SelectorEmocion
        onSelect={async (value) => {
          setEmocion(value);
          const res = await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "antes-de-compartir",
              moduleId: "mod-antes-de-compartir",
              tipo: "emocion_reaccion",
              data: { emocion: value },
              response: value,
            }),
          });
          setSaved(res.ok);
        }}
      />

      <div className="flex flex-wrap gap-2">
        <Link
          href="/curso/lecciones/les-te-llego-esto"
          className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]"
        >
          ← Volver
        </Link>
        <Link
          href="/curso/lecciones/les-mira-mejor"
          className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white"
          style={{ background: "#DB5227" }}
        >
          Seguir
        </Link>
      </div>
      {emocion && saved && (
        <p className="text-sm text-[var(--texto-secundario)]">Emoción guardada.</p>
      )}
    </AntesCompartirShell>
  );
}
