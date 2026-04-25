import Link from "next/link";

export default function CursosPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <header className="mb-8">
        <p className="uppercase text-xs tracking-[0.15em] text-[var(--texto-secundario)]">
          Cursos Precisar
        </p>
        <h1
          className="text-5xl leading-none text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Navegar con Criterio
        </h1>
        <p className="mt-2 text-[var(--texto-secundario)]">
          Alfabetización mediática para el mundo de hoy · 4 semanas · 8 horas
        </p>
      </header>

      <article className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <p className="text-[var(--texto-secundario)] leading-relaxed">
          Un recorrido práctico para entender cómo circula la información hoy,
          reconocer señales de desinformación y actuar con criterio propio.
        </p>
        <div className="mt-5 flex gap-2">
          <Link
            href="/curso"
            className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white"
            style={{ background: "var(--color-naranja)" }}
          >
            Entrar al curso
          </Link>
          <Link
            href="/cursos/navegar-con-criterio"
            className="rounded-[var(--radius-sm)] px-4 py-2 text-sm border border-[var(--surface-border)] text-[var(--color-crema)]"
          >
            Ver detalle
          </Link>
        </div>
      </article>
    </main>
  );
}
