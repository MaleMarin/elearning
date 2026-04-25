"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Snap = {
  id: string;
  cursoId: string;
  moduloId: string;
  modo: string;
  estado: string;
  participantes: number;
};

export default function PantallaSesionPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const [data, setData] = useState<Snap | null>(null);

  useEffect(() => {
    if (!id) return;
    const run = () =>
      fetch(`/api/public/learning-sessions/${id}`)
        .then((r) => (r.ok ? r.json() : null))
        .then(setData);
    run();
    const t = setInterval(run, 10000);
    return () => clearInterval(t);
  }, [id]);

  if (!data) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-white text-4xl font-bold"
        style={{ background: "#0A0C12", fontFamily: "var(--font-display), sans-serif" }}
      >
        …
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-8 text-center gap-10"
      style={{
        background: "#0A0C12",
        color: "#F5F0E8",
        fontFamily: "var(--font-serif), serif",
      }}
    >
      <p
        className="uppercase tracking-[0.35em] text-[#DB5227] font-bold"
        style={{ fontFamily: "var(--font-ui), sans-serif", fontSize: "clamp(1rem, 3vw, 1.75rem)" }}
      >
        Precisar · en sala
      </p>
      <h1 className="leading-tight" style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)", fontWeight: 700 }}>
        Módulo {data.moduloId}
      </h1>
      <p style={{ fontSize: "clamp(1.25rem, 4vw, 2.25rem)", opacity: 0.9 }}>
        Curso <strong>{data.cursoId}</strong>
      </p>
      <div
        className="rounded-2xl px-10 py-6 border-4"
        style={{ borderColor: "#DB5227", fontFamily: "var(--font-ui), sans-serif" }}
      >
        <p style={{ fontSize: "clamp(2rem, 6vw, 4rem)", fontWeight: 800 }}>
          {data.participantes}
        </p>
        <p className="text-xl opacity-80">respuestas / participantes</p>
      </div>
      <p className="text-lg opacity-60 capitalize">
        Modo {data.modo} · {data.estado}
      </p>
    </div>
  );
}
