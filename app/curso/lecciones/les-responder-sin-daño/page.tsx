"use client";

import Link from "next/link";
import { useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { Sigla } from "@/components/curso/Sigla";
import { GlosarioPanel } from "@/components/curso/GlosarioPanel";

export default function LeccionResponderSinDanoPage() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <QuienHabloShell title="Responder sin hacer daño" duration="Paso 7 · 10 min" step={7}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h3 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>Modelo <Sigla sigla="VAR" /></h3>
        <p className="mt-2 text-[var(--texto-secundario)]">VERIFICACIÓN - ALERTA - RECURSO</p>
        <ul className="mt-3 grid gap-2 text-sm text-[var(--texto-secundario)]">
          <li>✅ Avisa a quien podría ser el siguiente blanco</li>
          <li>✅ Muestra el patrón, no el miedo</li>
          <li>❌ No reenvíes el audio para "mostrar cómo suena"</li>
        </ul>
      </section>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <label className="text-sm text-[var(--texto-secundario)]">
          ¿Cómo se lo explicarías a una persona mayor sin generar miedo?
        </label>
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
                  tipo: "var_respuesta_qh",
                  response: text.trim(),
                }),
              });
              setSaved(res.ok);
            }}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white"
            style={{ background: "#DB5227" }}
          >
            Guardar
          </button>
          <Link href="/curso/lecciones/les-decision-quien-hablo" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">Seguir</Link>
        </div>
        {saved && <p className="mt-2 text-sm text-[var(--texto-secundario)]">Guardado.</p>}
      </section>
      <p className="text-sm text-[var(--texto-secundario)]">
        Una estafa con <Sigla sigla="IA" /> puede sonar real; el foco está en verificar y avisar sin pánico.
      </p>
      <GlosarioPanel siglas={["VAR", "IA"]} />
    </QuienHabloShell>
  );
}
