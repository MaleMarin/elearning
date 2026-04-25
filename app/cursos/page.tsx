import Link from "next/link";

const CURSOS = [
  {
    num: "01",
    color: "var(--curso-1, #DB5227)",
    title: "Antes de Compartir",
    subtitle: "Lo que pasa entre que ves algo y lo reenvías",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/les-te-llego-esto",
  },
  {
    num: "02",
    color: "var(--curso-2, #023661)",
    title: "¿Quién habló?",
    subtitle: "Lo que pasa cuando la IA suena como alguien que conoces",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/les-audio-inesperado",
  },
  {
    num: "03",
    color: "var(--curso-3)",
    title: "El que más grita",
    subtitle: "Cómo los algoritmos deciden lo que ves — y qué puedes hacer",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/el-que-mas-grita-01",
  },
  {
    num: "04",
    color: "var(--curso-4)",
    title: "Salud sin pánico",
    subtitle: "Cómo evaluar información de salud antes de creer o compartir",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/salud-sin-panico-01",
  },
  {
    num: "05",
    color: "var(--curso-5)",
    title: "Lo que llega al grupo de profes",
    subtitle: "Desinformación en el aula — cómo responder sin perder criterio",
    duration: "90 minutos",
    level: "Docentes",
    href: "/curso/lecciones/grupo-de-profes-01",
  },
  {
    num: "06",
    color: "var(--curso-6)",
    title: "Mis datos, mi decisión",
    subtitle: "Lo que saben de ti las aplicaciones que usas",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/mis-datos-mi-decision-01",
  },
  {
    num: "07",
    color: "var(--curso-7)",
    title: "Clima sin catástrofe",
    subtitle: "Cómo evaluar información climática sin negacionismo ni alarmismo",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/clima-sin-catastrofe-01",
  },
  {
    num: "08",
    color: "var(--curso-8)",
    title: "Cuéntame sin asustarme",
    subtitle: "Cómo hablar de tecnología con personas mayores sin pánico",
    duration: "90 minutos",
    level: "Básico",
    href: "/curso/lecciones/cuentame-sin-asustarme-01",
  },
];

export default function CursosPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="mb-10">
        <p className="uppercase text-xs tracking-[0.15em] text-[var(--texto-secundario)]">
          Precisar Aprende
        </p>
        <h1
          className="text-[clamp(3rem,10vw,7rem)] leading-none text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Herramientas para navegar
          <br />
          con criterio.
        </h1>
        <p className="mt-3 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif", fontSize: "1.125rem" }}>
          8 cursos completos para comunidad, docentes y facilitación.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {CURSOS.map((curso) => (
          <article
            key={curso.num}
            className="rounded-[var(--radius-lg)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 transition-all hover:scale-[1.02]"
            style={{ boxShadow: `0 8px 32px color-mix(in srgb, ${curso.color} 25%, transparent)` }}
          >
            <div className="mb-4 h-1 w-full rounded" style={{ background: curso.color }} />
            <p className="text-4xl leading-none" style={{ color: curso.color, fontFamily: "var(--font-display), sans-serif" }}>
              {curso.num}
            </p>
            <h2 className="mt-2 text-4xl leading-none text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              {curso.title}
            </h2>
            <p className="mt-2 text-[var(--texto-secundario)]" style={{ fontFamily: "var(--font-serif), serif" }}>
              {curso.subtitle}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[var(--surface-border)] px-3 py-1 text-xs text-[var(--texto-secundario)]">{curso.duration}</span>
              <span className="rounded-full border border-[var(--surface-border)] px-3 py-1 text-xs text-[var(--texto-secundario)]">{curso.level}</span>
            </div>
            <Link
              href={curso.href}
              className="mt-5 inline-flex min-h-[56px] items-center rounded-[var(--radius)] px-6 text-sm font-bold text-white"
              style={{ background: curso.color, fontFamily: "var(--font-ui), sans-serif" }}
            >
              Comenzar
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
