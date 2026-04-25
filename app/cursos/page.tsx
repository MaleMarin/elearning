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
          Biblioteca de cursos
        </h1>
        <p className="mt-2 text-[var(--texto-secundario)]">Dos recorridos prácticos de 90 minutos, mobile-first y orientados a toma de decisiones.</p>
      </header>

      <div className="grid gap-4">
        <article className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[#DB5227]">Antes de Compartir</p>
          <p className="mt-2 text-[var(--texto-secundario)] leading-relaxed">
            Un caso único, de principio a fin: Artemis II. Identificas la emoción inicial, observas señales, aplicas el Kit de Pausa y cierras con una decisión fundamentada.
          </p>
          <div className="mt-5 flex gap-2">
            <Link href="/curso/lecciones/les-te-llego-esto" className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white" style={{ background: "var(--color-naranja)" }}>
              Entrar
            </Link>
            <Link href="/cursos/antes-de-compartir" className="rounded-[var(--radius-sm)] px-4 py-2 text-sm border border-[var(--surface-border)] text-[var(--color-crema)]">
              Ver detalle
            </Link>
          </div>
        </article>
        <article className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[#023661]">¿Quién habló?</p>
          <p className="mt-2 text-[var(--texto-secundario)] leading-relaxed">
            Caso de audio clonando la voz de un familiar por WhatsApp. Reconoces señales de audio sintético, aplicas Kit de Verificación IA y cierras con decisión final y certificado.
          </p>
          <div className="mt-5 flex gap-2">
            <Link href="/curso/lecciones/les-audio-inesperado" className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white" style={{ background: "#023661" }}>
              Entrar
            </Link>
            <Link href="/cursos/quien-hablo" className="rounded-[var(--radius-sm)] px-4 py-2 text-sm border border-[var(--surface-border)] text-[var(--color-crema)]">
              Ver detalle
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
