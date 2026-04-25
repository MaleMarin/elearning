"use client";

import { useMemo, useState } from "react";

interface SimuladorVMVProps {
  onSave?: (payload: { opcion: "responder" | "esperar" | "no_amplificar"; texto: string }) => void;
}

export function SimuladorVMV({ onSave }: SimuladorVMVProps) {
  const [opcion, setOpcion] = useState<"responder" | "esperar" | "no_amplificar" | null>(null);
  const [texto, setTexto] = useState("");
  const [saved, setSaved] = useState(false);

  const valid = useMemo(() => texto.trim().length >= 20 && opcion !== null, [texto, opcion]);

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
      <h3 className="text-3xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        Simulador VMV
      </h3>
      <div className="mt-3 rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[rgba(255,255,255,0.03)] p-4">
        <p className="text-sm text-[var(--texto-secundario)]">Verdad - Mito breve - Verdad reforzada</p>
        <p className="mt-2 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "18px", lineHeight: 1.75 }}>
          ✅ VERDAD: "Los astronautas de Artemis II completaron el amerizaje según protocolo."
          <br />
          ❌ MITO BREVE: "Circula la idea de que 'algo no cuadra' porque permanecieron en la cápsula varios minutos."
          <br />
          ✅ VERDAD REFORZADA: "Ese tiempo de espera es parte del procedimiento estándar de recuperación."
        </p>
      </div>

      <p className="mt-4 text-[var(--color-crema)] font-semibold">Frente a la publicación, ¿responderías?</p>
      <div className="mt-2 grid gap-2">
        <Option
          active={opcion === "responder"}
          text="A. Respondería — puedo aportar contexto verificable sin amplificar el error"
          onClick={() => setOpcion("responder")}
        />
        <Option
          active={opcion === "esperar"}
          text="B. Esperaría — falta información suficiente"
          onClick={() => setOpcion("esperar")}
        />
        <Option
          active={opcion === "no_amplificar"}
          text="C. No amplificaría — intervenir podría darle más visibilidad a la interpretación dudosa"
          onClick={() => setOpcion("no_amplificar")}
        />
      </div>

      <label className="mt-4 block text-sm text-[var(--texto-secundario)]">
        Escribe una frase breve explicando por qué elegiste esa opción.
      </label>
      <textarea
        className="mt-2 w-full min-h-[110px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm text-[var(--color-crema)]"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Mínimo 20 caracteres..."
      />
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          disabled={!valid}
          onClick={() => {
            if (!valid || !opcion) return;
            onSave?.({ opcion, texto: texto.trim() });
            setSaved(true);
          }}
          className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold text-white disabled:opacity-50"
          style={{ background: "var(--color-naranja)" }}
        >
          Guardar VMV
        </button>
        {saved && <span className="text-sm text-[var(--texto-secundario)]">Guardado.</span>}
      </div>
    </section>
  );
}

function Option({ active, text, onClick }: { active: boolean; text: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-left text-sm font-bold"
      style={{
        border: active ? "1px solid #DB5227" : "1px solid rgba(255,255,255,0.12)",
        background: active ? "rgba(219,82,39,0.1)" : "rgba(255,255,255,0.02)",
        color: "var(--color-crema)",
      }}
    >
      {text}
    </button>
  );
}
