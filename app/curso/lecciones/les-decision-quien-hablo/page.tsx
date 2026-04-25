"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { QuienHabloShell } from "@/components/curso/QuienHabloShell";

type FinalChoice = "no_transferir" | "llamar" | "pregunta" | "reportar";

export default function LeccionDecisionQuienHabloPage() {
  const [initial, setInitial] = useState("(sin respuesta previa)");
  const [choice, setChoice] = useState<FinalChoice | "">("");
  const [porque, setPorque] = useState("");
  const [explicar, setExplicar] = useState("");
  const [aprendi, setAprendi] = useState("");
  const [proxima, setProxima] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/curso/momentos?courseId=quien-hablo&moduleId=mod-quien-hablo&tipo=decision_inicial_qh", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { data?: { option?: string } } | null) => {
        const map: Record<string, string> = {
          transferir: "A. Transfiero de inmediato porque es urgente",
          llamar: "B. Intento llamar al número de siempre de esa persona",
          preguntar: "C. Le pregunto algo que solo ella sabría",
          ignorar: "D. Ignoro el mensaje porque el número no está guardado",
        };
        setInitial(map[d?.data?.option ?? ""] ?? "(sin respuesta previa)");
      })
      .catch(() => {});
  }, []);

  const canSave = useMemo(
    () => Boolean(choice && porque.trim().length > 6 && proxima.trim().length > 6),
    [choice, porque, proxima]
  );

  return (
    <QuienHabloShell title="Tu decisión final" duration="Paso 8 · 10 min" step={8}>
      <p className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 text-[var(--texto-secundario)]">
        Al inicio elegiste: {initial}
      </p>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4">
        <p className="text-sm text-[var(--texto-secundario)]">1. Mi decisión final frente al audio es:</p>
        <div className="mt-2 grid gap-2">
          {([
            ["no_transferir", "No transferir y verificar"],
            ["llamar", "Llamar directamente"],
            ["pregunta", "Preguntar algo personal"],
            ["reportar", "Reportar la estafa"],
          ] as [FinalChoice, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setChoice(id)}
              className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
              style={{
                border: choice === id ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
                background: choice === id ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
                color: "var(--color-crema)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <Field label="2. La elijo porque:" value={porque} onChange={setPorque} />
        <Field label="3. Lo que le diría a alguien de mi entorno es:" value={explicar} onChange={setExplicar} />
        <Field label="4. Lo que la IA puede hacer que yo no sabía:" value={aprendi} onChange={setAprendi} />
        <Field label="5. La próxima vez que reciba un audio urgente:" value={proxima} onChange={setProxima} />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!canSave}
            onClick={async () => {
              const res = await fetch("/api/curso/momentos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  courseId: "quien-hablo",
                  moduleId: "mod-quien-hablo",
                  tipo: "decision_final_qh",
                  data: {
                    choice,
                    porque: porque.trim(),
                    explicar: explicar.trim(),
                    aprendi: aprendi.trim(),
                    proxima: proxima.trim(),
                  },
                }),
              });
              setSaved(res.ok);
            }}
            className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white disabled:opacity-50"
            style={{ background: "#DB5227" }}
          >
            Completar módulo
          </button>
          <Link href="/curso/quiz/quiz-quien-hablo" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
            Ir a autoevaluación
          </Link>
        </div>
        {saved && <p className="mt-2 text-sm text-[var(--texto-secundario)]">Reflexión guardada.</p>}
      </section>
    </QuienHabloShell>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="mt-4 block">
      <span className="text-sm text-[var(--texto-secundario)]">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full min-h-[92px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--color-crema)]"
      />
    </label>
  );
}
