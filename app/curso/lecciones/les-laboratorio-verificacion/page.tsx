"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";
import { TablaDecision } from "@/components/curso/TablaDecision";
import type { KitAnswers } from "@/components/curso/KitDePausa";

export default function LeccionLaboratorioPage() {
  const [initial, setInitial] = useState<KitAnswers>({});
  const [decisionText, setDecisionText] = useState("");

  useEffect(() => {
    fetch(
      "/api/curso/momentos?courseId=antes-de-compartir&moduleId=mod-antes-de-compartir&tipo=kit_de_pausa",
      { credentials: "include" }
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { data?: KitAnswers } | null) => setInitial(d?.data ?? {}))
      .catch(() => {});
  }, []);

  return (
    <AntesCompartirShell title="Laboratorio de verificación" duration="Paso 6 · 15 min" step={{ current: 7 }}>
      <TablaDecision
        initialAnswers={initial}
        onChange={async (answers) => {
          await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "antes-de-compartir",
              moduleId: "mod-antes-de-compartir",
              tipo: "tabla_decision",
              data: answers,
            }),
          });
        }}
        onDecision={async (value) => {
          const copy: Record<string, string> = {
            no_compartir: "Decisión responsable cuando falta evidencia.",
            verificar_mas: "Busca fuente original y compara con verificadores regionales.",
            compartir_contexto: "Agregar contexto transforma un reenvío en acto responsable.",
            responder_sin_amplificar: "El siguiente paso enseña cómo responder sin eco.",
          };
          setDecisionText(copy[value]);
          await fetch("/api/curso/momentos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              courseId: "antes-de-compartir",
              moduleId: "mod-antes-de-compartir",
              tipo: "decision_laboratorio",
              response: value,
            }),
          });
        }}
      />

      {decisionText && (
        <p className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 text-[var(--texto-secundario)]">
          {decisionText}
        </p>
      )}

      <div className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--texto-secundario)]">Recursos:</p>
        <div className="mt-2 flex flex-col gap-2">
          <a className="text-sm text-[#DB5227] underline" href="https://docs.google.com" target="_blank" rel="noreferrer">Checklist de verificación</a>
          <a className="text-sm text-[#DB5227] underline" href="https://drive.google.com" target="_blank" rel="noreferrer">Minuto de evidencia</a>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href="/curso/lecciones/les-kit-de-pausa" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
          ← Volver
        </Link>
        <Link href="/curso/lecciones/les-responder-sin-eco" className="min-h-[56px] rounded-[var(--radius-sm)] px-4 py-4 text-sm font-bold text-white" style={{ background: "#DB5227" }}>
          Seguir
        </Link>
      </div>
    </AntesCompartirShell>
  );
}
