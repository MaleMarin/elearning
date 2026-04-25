"use client";

import { useMemo, useState } from "react";
import { SIGLAS } from "@/lib/glosario/siglas";

const CATS = [
  { id: "tecnologia", title: "🤖 Tecnología", color: "#023661" },
  { id: "verificacion", title: "✅ Verificación", color: "#023661" },
  { id: "institucional", title: "🏛️ Institucional", color: "#023661" },
  { id: "metodologia", title: "📚 Metodología", color: "#023661" },
] as const;

export default function GlosarioPage() {
  const [q, setQ] = useState("");
  const items = useMemo(
    () =>
      Object.values(SIGLAS)
        .filter((i) => {
          const t = q.trim().toLowerCase();
          if (!t) return true;
          return i.sigla.toLowerCase().includes(t) || i.nombre_completo.toLowerCase().includes(t);
        })
        .sort((a, b) => a.sigla.localeCompare(b.sigla)),
    [q]
  );

  return (
    <main className="min-h-screen bg-[#F5F0E8] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-5xl text-[#0A0C12]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          Glosario de siglas
        </h1>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por sigla o nombre..."
          className="mt-4 w-full rounded-[var(--radius-sm)] border border-[#d7d0c5] bg-white px-4 py-3 text-[#0A0C12]"
        />
        {items.length === 0 && (
          <p className="mt-6 text-[#334155]">No encontramos esa sigla. ¿Quieres sugerirla?</p>
        )}
        {CATS.map((cat) => {
          const subset = items.filter((i) => i.categoria === cat.id);
          if (!subset.length) return null;
          return (
            <section key={cat.id} className="mt-8">
              <h2 className="text-2xl" style={{ color: cat.color, fontFamily: "var(--font-ui), sans-serif", fontWeight: 800 }}>
                {cat.title}
              </h2>
              <div className="mt-3 grid gap-3">
                {subset.map((item) => (
                  <article key={item.sigla} id={item.sigla} className="rounded-[var(--radius)] border border-[#ddd4c6] bg-white p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-4xl text-[#0A0C12]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                        {item.sigla}
                      </p>
                      <span className="rounded-full bg-[#e7edf4] px-2 py-1 text-xs text-[#023661]">{item.categoria}</span>
                    </div>
                    <p className="text-lg font-bold text-[#0A0C12]" style={{ fontFamily: "var(--font-ui), sans-serif" }}>
                      {item.nombre_completo}
                    </p>
                    <p className="mt-1 text-[#263244]" style={{ fontFamily: "var(--font-serif), serif", fontSize: 18, lineHeight: 1.75 }}>
                      {item.descripcion}
                    </p>
                    {item.ejemplo && (
                      <div className="mt-2 border-l-4 border-[#DB5227] bg-[#fff8f3] px-3 py-2 text-sm italic text-[#485668]">
                        {item.ejemplo}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
