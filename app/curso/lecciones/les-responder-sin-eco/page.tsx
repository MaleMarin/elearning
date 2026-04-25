"use client";

import Link from "next/link";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";
import { SimuladorVMV } from "@/components/curso/SimuladorVMV";
import { Sigla } from "@/components/curso/Sigla";
import { GlosarioPanel } from "@/components/curso/GlosarioPanel";

export default function LeccionResponderSinEcoPage() {
  return (
    <AntesCompartirShell title="Responder sin hacer eco" duration="Paso 7 · 12 min" step={{ current: 8 }}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h3 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          Cuándo sí conviene responder
        </h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <ul className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-4 text-sm text-[var(--texto-secundario)]">
            <li>- Tienes información verificable</li>
            <li>- Tu intervención puede evitar confusión</li>
            <li>- Corriges sin humillar</li>
            <li>- Aportas contexto o calma</li>
          </ul>
          <ul className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-4 text-sm text-[var(--texto-secundario)]">
            <li>- No tienes evidencia suficiente</li>
            <li>- Solo responderías desde el enojo</li>
            <li>- El contenido parece provocar</li>
            <li>- Tu respuesta puede amplificar el error</li>
          </ul>
        </div>
        <p className="mt-4 rounded-[var(--radius-sm)] border border-[#DB5227] bg-[rgba(219,82,39,0.08)] p-4 text-sm text-[var(--color-crema)]">
          Efecto megáfono: una respuesta bien intencionada puede darle más visibilidad al mito.
        </p>
      </section>

      <SimuladorVMV
        onSave={async (payload) => {
          await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "antes-de-compartir",
              moduleId: "mod-antes-de-compartir",
              tipo: "simulador_vmv",
              data: payload,
              response: payload.opcion,
            }),
          });
        }}
      />
      <p className="text-sm text-[var(--texto-secundario)]">
        El modelo <Sigla sigla="VMV" /> ayuda a corregir sin amplificar.
      </p>
      <GlosarioPanel siglas={["VMV"]} />

      <div className="flex flex-wrap gap-2">
        <Link href="/curso/lecciones/les-laboratorio-verificacion" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
          ← Volver
        </Link>
        <Link href="/curso/lecciones/les-decision-final" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>
          Seguir
        </Link>
      </div>
    </AntesCompartirShell>
  );
}
