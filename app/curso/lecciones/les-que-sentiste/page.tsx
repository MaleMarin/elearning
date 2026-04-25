"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";
import { SelectorEmocion } from "@/components/curso/SelectorEmocion";

const MAP: Record<string, string> = {
  alarma: "La alarma es la emoción que más aprovechan las estafas con IA.",
  confusión: "La confusión es una señal útil: algo no cierra.",
  preocupacion: "La preocupación por alguien cercano es completamente humana.",
  desconfianza: "La desconfianza antes de actuar es lo más valioso aquí.",
  urgencia: "La urgencia es el corazón de estas estafas.",
};

export default function LeccionQueSentistePage() {
  const [emotion, setEmotion] = useState<string>("");
  const feedback = useMemo(() => MAP[emotion] ?? "", [emotion]);

  return (
    <QuienHabloShell title="¿Qué sentiste?" duration="Paso 2 · 8 min" step={2}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <p className="text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
          Antes de analizar el audio, detente un momento. ¿Qué te hizo reaccionar?
        </p>
      </section>
      <SelectorEmocion
        onSelect={async (value) => {
          const mapped = value === "apuro" ? "urgencia" : value;
          setEmotion(mapped);
          await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "quien-hablo",
              moduleId: "mod-quien-hablo",
              tipo: "emocion_quien_hablo",
              response: mapped,
              data: { emotion: mapped },
            }),
          });
        }}
      />
      {feedback && <p className="text-sm text-[var(--texto-secundario)]">{feedback}</p>}
      <p className="text-sm text-[var(--texto-secundario)]">
        Lo que sentiste es humano y normal. Ahora vamos a entender cómo funciona.
      </p>
      <div className="flex gap-2">
        <Link href="/curso/lecciones/les-audio-inesperado" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">← Volver</Link>
        <Link href="/curso/lecciones/les-escucha-de-nuevo" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>Seguir</Link>
      </div>
    </QuienHabloShell>
  );
}
