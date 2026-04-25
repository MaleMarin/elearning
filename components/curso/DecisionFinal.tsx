"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface DecisionFinalProps {
  courseId: string;
  moduleId: string;
  onComplete?: () => void;
}

type FinalDecision =
  | "no_compartir"
  | "verificar_mas"
  | "responder_sin_amplificar"
  | "compartir_con_contexto";

export function DecisionFinal({ courseId, moduleId, onComplete }: DecisionFinalProps) {
  const [decisionInicial, setDecisionInicial] = useState<string>("(sin respuesta previa)");
  const [decisionFinal, setDecisionFinal] = useState<FinalDecision | "">("");
  const [porque, setPorque] = useState("");
  const [respuestaVMV, setRespuestaVMV] = useState("");
  const [evitar, setEvitar] = useState("");
  const [proxima, setProxima] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [alreadyCertified, setAlreadyCertified] = useState(false);
  const [verifyUrl, setVerifyUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch(
      `/api/curso/momentos?courseId=${encodeURIComponent(courseId)}&moduleId=${encodeURIComponent(moduleId)}&tipo=decision_inicial`,
      { credentials: "include" }
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { data?: { option?: string } } | null) => {
        const map: Record<string, string> = {
          compartir: "A. La comparto porque parece importante",
          esperar: "B. Espero un poco para ver si se aclara",
          revisar: "C. Reviso qué parte está confirmada y qué parte es interpretación",
          asumir: "D. Asumo que hubo un problema",
        };
        setDecisionInicial(map[d?.data?.option ?? ""] ?? "(sin respuesta previa)");
      })
      .catch(() => {});
  }, [courseId, moduleId]);

  useEffect(() => {
    fetch("/api/certificates", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { certificates?: Array<{ course_id?: string | null; verifyUrl?: string }> } | null) => {
        const cert = d?.certificates?.find((c) => c.course_id === courseId);
        if (cert) {
          setAlreadyCertified(true);
          setVerifyUrl(cert.verifyUrl ?? null);
        }
      })
      .catch(() => {});
  }, [courseId]);

  const canComplete = useMemo(
    () => Boolean(decisionFinal && porque.trim().length >= 8 && proxima.trim().length >= 8),
    [decisionFinal, porque, proxima]
  );

  const save = async () => {
    if (!canComplete || saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/curso/momentos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          courseId,
          moduleId,
          tipo: "decision_final",
          data: {
            decisionFinal,
            porque: porque.trim(),
            respuestaVMV: respuestaVMV.trim(),
            evitar: evitar.trim(),
            proxima: proxima.trim(),
          },
        }),
      });
      if (!res.ok) return;
      setSaved(true);
      onComplete?.();
      window.location.href = `/curso/quiz/quiz-${courseId}`;
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
      <h3 className="text-3xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        Tu decisión final
      </h3>
      <p className="mt-2 text-sm text-[var(--texto-secundario)]">Al inicio elegiste: {decisionInicial}</p>

      <div className="mt-4 grid gap-2">
        <Label text="1. Mi decisión final sobre esta publicación es:" />
        {[
          ["no_compartir", "No compartirla todavía"],
          ["verificar_mas", "Verificar más"],
          ["responder_sin_amplificar", "Responder sin amplificar"],
          ["compartir_con_contexto", "Compartirla con contexto"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setDecisionFinal(id as FinalDecision)}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
            style={{
              border:
                decisionFinal === id
                  ? "1px solid #DB5227"
                  : "1px solid rgba(255,255,255,0.12)",
              background:
                decisionFinal === id
                  ? "rgba(219,82,39,0.1)"
                  : "rgba(255,255,255,0.02)",
              color: "var(--color-crema)",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <Field label="2. La elijo porque:" value={porque} onChange={setPorque} />
      <Field
        label="3. Si respondiera, mi respuesta breve sería:"
        value={respuestaVMV}
        onChange={setRespuestaVMV}
        placeholder="Verdad · mito breve · verdad reforzada"
      />
      <Field
        label="4. Lo que intenté evitar fue:"
        value={evitar}
        onChange={setEvitar}
        placeholder="Compartir sin evidencia, sacar conclusiones rápidas..."
      />
      <Field
        label="5. La próxima vez haré algo distinto:"
        value={proxima}
        onChange={setProxima}
      />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={!canComplete || saving}
          onClick={save}
          className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white disabled:opacity-50"
          style={{ background: "var(--color-naranja)" }}
        >
          {saving ? "Guardando..." : "Completar módulo y continuar al quiz"}
        </button>
        <Link
          href={`/curso/quiz/quiz-${courseId}`}
          className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]"
        >
          Ir a autoevaluación final
        </Link>
        {saved && <span className="text-sm text-[var(--texto-secundario)]">Reflexión guardada.</span>}
      </div>
      {alreadyCertified && (
        <div className="mt-4 rounded-[var(--radius-sm)] border border-[rgba(34,197,94,0.45)] bg-[rgba(34,197,94,0.12)] p-4">
          <p className="text-sm font-bold text-[#bbf7d0]">Ya completaste este curso.</p>
          <p className="mt-1 text-sm text-[#dcfce7]">
            Ya cuentas con un certificado emitido para este curso.
          </p>
          <Link
            href={verifyUrl ?? "/certificado"}
            className="mt-3 inline-flex min-h-[56px] items-center rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.25)] px-4 text-sm font-bold text-[var(--color-crema)]"
          >
            Ver certificado
          </Link>
        </div>
      )}
    </section>
  );
}

function Label({ text }: { text: string }) {
  return <p className="text-sm text-[var(--texto-secundario)]">{text}</p>;
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="mt-4 block">
      <span className="text-sm text-[var(--texto-secundario)]">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full min-h-[96px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--color-crema)]"
      />
    </label>
  );
}
