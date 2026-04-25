"use client";

import Link from "next/link";
import { useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { ReproductorAudio } from "@/components/curso/ReproductorAudio";

type InitialOption = "transferir" | "llamar" | "preguntar" | "ignorar";

const OPTIONS: { id: InitialOption; label: string }[] = [
  { id: "transferir", label: "A. Transfiero de inmediato porque es urgente" },
  { id: "llamar", label: "B. Intento llamar al número de siempre de esa persona" },
  { id: "preguntar", label: "C. Le pregunto algo que solo ella sabría" },
  { id: "ignorar", label: "D. Ignoro el mensaje porque el número no está guardado" },
];

export default function LeccionAudioInesperadoPage() {
  const [selected, setSelected] = useState<InitialOption | null>(null);
  const [saved, setSaved] = useState(false);

  return (
    <QuienHabloShell title="Te llegó un audio" duration="Paso 1 · 10 min" step={1}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--texto-secundario)]">Número desconocido · +56 9 XXXX XXXX · 10:23 AM</p>
        <p className="mt-2 text-[var(--color-crema)]">"Soy yo, llámame cuando puedas, es urgente"</p>
        <p className="text-xs text-[var(--texto-secundario)] mt-1">Audio · 0:23</p>
        <div className="mt-3">
          <ReproductorAudio />
        </div>
      </section>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--texto-secundario)]">¿Qué harías primero?</p>
        <div className="mt-3 grid gap-2">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelected(o.id)}
              className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
              style={{
                border: selected === o.id ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
                background: selected === o.id ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
                color: "var(--color-crema)",
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!selected}
            onClick={async () => {
              if (!selected) return;
              const res = await fetch("/api/curso/momentos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  courseId: "quien-hablo",
                  moduleId: "mod-quien-hablo",
                  tipo: "decision_inicial_qh",
                  data: { option: selected },
                  response: selected,
                }),
              });
              setSaved(res.ok);
            }}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white disabled:opacity-50"
            style={{ background: "#DB5227" }}
          >
            Guardar decisión inicial
          </button>
          <Link href="/curso/lecciones/les-que-sentiste" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
            Seguir
          </Link>
        </div>
        {saved && <p className="mt-2 text-sm text-[var(--texto-secundario)]">Respuesta guardada.</p>}
      </section>
    </QuienHabloShell>
  );
}
