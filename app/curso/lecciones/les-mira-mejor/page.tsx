"use client";

import Link from "next/link";
import { useState } from "react";
import { AntesCompartirShell } from "@/components/curso/AntesCompartirShell";

const TAGS = [
  {
    key: "algo_no_cuadra",
    label: "algo no cuadra",
    hint: "Afirmación sin evidencia",
  },
  {
    key: "siguen_adentro",
    label: "siguen adentro",
    hint: "Dato real presentado como alarma",
  },
  {
    key: "sin_comunicacion",
    label: "no hubo comunicación",
    hint: "Sin fuente que lo confirme",
  },
  {
    key: "ocultan",
    label: "ocultan un problema",
    hint: "Conclusión, no hecho",
  },
];

export default function LeccionMiraMejorPage() {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <AntesCompartirShell title="Mira mejor antes de creer" duration="Paso 3 · 10 min" step={{ current: 4 }}>
      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 sm:p-6">
        <p
          className="text-[var(--texto-secundario)]"
          style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}
        >
          Ya identificaste qué te hizo reaccionar. Ahora vuelve a mirar el caso con calma, sin decidir aún si es verdadero o falso.
        </p>
        <div className="mt-4 rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-4">
          <p className="text-[var(--color-crema)] leading-relaxed">
            "{" "}
            {TAGS.map((t, i) => (
              <span key={t.key} className="relative group inline">
                <span className="text-[#DB5227] underline decoration-dotted cursor-help">{t.label}</span>
                <span className="pointer-events-none absolute left-0 top-[110%] z-10 hidden min-w-[190px] rounded bg-[#10131b] px-2 py-1 text-xs text-white group-hover:block">
                  {t.hint}
                </span>
                {i < TAGS.length - 1 ? ", " : ""}
              </span>
            ))}
            {" "}."
          </p>
        </div>
        <p className="mt-4 text-[var(--texto-secundario)]">
          Estas frases mezclan datos reales con interpretaciones no verificadas. Eso suele ser más efectivo que una mentira pura.
        </p>
      </section>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4 sm:p-6">
        <label className="text-sm text-[var(--texto-secundario)]">
          ¿Qué ves ahora que no habías visto al inicio?
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mt-2 w-full min-h-[110px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--color-crema)]"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={async () => {
              const res = await fetch("/api/curso/momentos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  courseId: "antes-de-compartir",
                  moduleId: "mod-antes-de-compartir",
                  tipo: "observacion_mirar_mejor",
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
          <Link href="/curso/lecciones/les-asi-se-fabrica-el-panico" className="min-h-[56px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] px-4 py-4 text-sm font-bold text-[var(--color-crema)]">
            Seguir
          </Link>
        </div>
        {saved && <p className="mt-2 text-sm text-[var(--texto-secundario)]">Reflexión guardada.</p>}
      </section>
    </AntesCompartirShell>
  );
}
