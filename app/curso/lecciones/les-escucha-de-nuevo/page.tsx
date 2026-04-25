"use client";

import Link from "next/link";
import { useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { SeñalesAudio } from "@/components/curso/SeñalesAudio";

export default function LeccionEscuchaDeNuevoPage() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <QuienHabloShell title="Escucha de nuevo" duration="Paso 3 · 10 min" step={3}>
      <p className="text-[var(--texto-secundario)] rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        Ninguna señal por sí sola es definitiva. Juntas, forman un patrón.
      </p>
      <SeñalesAudio />
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <label className="text-sm text-[var(--texto-secundario)]">¿Qué escuchas ahora que no habías notado la primera vez?</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 w-full min-h-[110px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--color-crema)]"
        />
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={async () => {
              const res = await fetch("/api/curso/momentos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  courseId: "quien-hablo",
                  moduleId: "mod-quien-hablo",
                  tipo: "reflexion_audio_qh",
                  response: text.trim(),
                }),
              });
              setSaved(res.ok);
            }}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white"
            style={{ background: "#DB5227" }}
          >
            Guardar reflexión
          </button>
          <Link href="/curso/lecciones/les-como-funciona-ia-voz" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">Seguir</Link>
        </div>
        {saved && <p className="mt-2 text-sm text-[var(--texto-secundario)]">Guardado.</p>}
      </section>
    </QuienHabloShell>
  );
}
