import Link from "next/link";
import { Momento3 } from "@/components/curso/Momento3";

export default function LeccionEvaluacionFinalPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <header className="space-y-2">
        <p className="uppercase text-xs tracking-[0.16em] text-[var(--texto-secundario)]">
          Navegar con Criterio
        </p>
        <h1
          className="text-4xl leading-none text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Evaluación final + Momento 3
        </h1>
        <p className="text-sm text-[var(--texto-secundario)]">
          Lección 4.2 - 30 min - Umbral de certificado: 7/10
        </p>
      </header>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h2
          className="text-2xl text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Instrucciones
        </h2>
        <ul className="mt-3 list-disc pl-6 text-[var(--texto-secundario)] space-y-2">
          <li>Responde la evaluación final de 10 preguntas.</li>
          <li>Necesitas al menos 7 respuestas correctas para aprobar.</li>
          <li>Al aprobar y completar el curso, se activa el flujo de certificado.</li>
        </ul>
        <div className="mt-5">
          <Link
            href="/curso/quiz/quiz-mod-comunidad"
            className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white"
            style={{ background: "var(--color-naranja)" }}
          >
            Ir a evaluación final
          </Link>
        </div>
      </section>

      <Momento3
        courseId="navegar-con-criterio"
        moduleId="mod-comunidad"
        moduleTitle="Actuar en comunidad"
        question="Después de este curso, ¿qué es lo primero que vas a hacer diferente?"
        nextHref="/certificado"
      />
    </main>
  );
}
