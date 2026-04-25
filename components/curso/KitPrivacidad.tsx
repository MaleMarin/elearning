"use client";

import { useEffect, useMemo, useState } from "react";

type PasoPrivacidad = {
  numero: number;
  pregunta: string;
  instruccion_android: string;
  instruccion_ios: string;
  por_que: string;
};

type Platform = "android" | "ios";

export function KitPrivacidad({
  pasos,
}: {
  pasos: PasoPrivacidad[];
}) {
  const [platformByStep, setPlatformByStep] = useState<Record<number, Platform>>(
    {}
  );
  const [doneByStep, setDoneByStep] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const raw = localStorage.getItem("kit-privacidad-check");
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Record<number, boolean>;
      setDoneByStep(parsed);
    } catch {
      setDoneByStep({});
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("kit-privacidad-check", JSON.stringify(doneByStep));
  }, [doneByStep]);

  const allDone = useMemo(
    () => pasos.length > 0 && pasos.every((p) => doneByStep[p.numero]),
    [doneByStep, pasos]
  );

  return (
    <section className="space-y-4">
      {pasos.map((p) => {
        const platform = platformByStep[p.numero] ?? "android";
        const checked = !!doneByStep[p.numero];
        return (
          <article
            key={p.numero}
            className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-4"
          >
            <div className="flex items-start gap-4">
              <span
                className="text-5xl leading-none"
                style={{ fontFamily: "var(--font-display), sans-serif", color: "#1A5276" }}
              >
                {p.numero}
              </span>
              <div className="flex-1">
                <p
                  className="text-lg font-bold text-[var(--color-crema)]"
                  style={{ fontFamily: "var(--font-ui), sans-serif" }}
                >
                  {p.pregunta}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold"
                    onClick={() =>
                      setPlatformByStep((prev) => ({ ...prev, [p.numero]: "android" }))
                    }
                    style={{
                      border:
                        platform === "android"
                          ? "1px solid #DB5227"
                          : "1px solid rgba(255,255,255,0.16)",
                      background:
                        platform === "android"
                          ? "rgba(219,82,39,0.14)"
                          : "rgba(255,255,255,0.03)",
                    }}
                  >
                    Android
                  </button>
                  <button
                    type="button"
                    className="min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold"
                    onClick={() =>
                      setPlatformByStep((prev) => ({ ...prev, [p.numero]: "ios" }))
                    }
                    style={{
                      border:
                        platform === "ios"
                          ? "1px solid #DB5227"
                          : "1px solid rgba(255,255,255,0.16)",
                      background:
                        platform === "ios"
                          ? "rgba(219,82,39,0.14)"
                          : "rgba(255,255,255,0.03)",
                    }}
                  >
                    iOS
                  </button>
                </div>
                <p
                  className="mt-3 text-[var(--color-crema)]"
                  style={{ fontFamily: "var(--font-serif), serif", lineHeight: 1.7 }}
                >
                  {platform === "android"
                    ? p.instruccion_android
                    : p.instruccion_ios}
                </p>
                <p
                  className="mt-3 border-l-4 border-[#DB5227] pl-3 italic text-[var(--texto-secundario)]"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  {p.por_que}
                </p>
                <button
                  type="button"
                  className="mt-3 min-h-[56px] rounded-[var(--radius-sm)] px-4 text-sm font-bold"
                  onClick={() =>
                    setDoneByStep((prev) => ({ ...prev, [p.numero]: !checked }))
                  }
                  style={{
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: checked ? "rgba(34,197,94,0.16)" : "rgba(255,255,255,0.03)",
                  }}
                >
                  {checked ? "✓ Marcado" : "Marcar como hecho"}
                </button>
              </div>
            </div>
          </article>
        );
      })}

      {allDone && (
        <div className="animate-[fadeIn_.25s_ease] rounded-[var(--radius)] border border-[#22c55e] bg-[rgba(34,197,94,0.12)] p-4 text-center">
          <p
            className="text-3xl text-[#bbf7d0]"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            ¡Excelente!
          </p>
          <p className="mt-1 text-sm text-[#dcfce7]">
            Completaste tu kit de privacidad básica.
          </p>
        </div>
      )}
    </section>
  );
}
