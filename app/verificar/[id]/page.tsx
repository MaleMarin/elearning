"use client";

import { useEffect, useState } from "react";

type VerifyPayload = {
  valid: boolean;
  nombre?: string;
  curso?: string;
  fecha?: string;
  calificacion?: string;
  idCert?: string;
};

export default function VerificarCertificadoPage({
  params,
}: {
  params: { id: string };
}) {
  const [data, setData] = useState<VerifyPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/certificado/verificar?idCert=${encodeURIComponent(params.id)}`)
      .then((r) => r.json())
      .then((d: VerifyPayload) => setData(d))
      .catch(() => setData({ valid: false }))
      .finally(() => setLoading(false));
  }, [params.id]);

  return (
    <main className="min-h-screen bg-[#0A0C12] px-4 py-10 text-[var(--color-crema)]">
      <div className="mx-auto max-w-xl rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
        <h1
          className="text-5xl leading-none"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          Verificación de certificado
        </h1>
        {loading ? (
          <p className="mt-4 text-sm text-[var(--texto-secundario)]">Validando certificado...</p>
        ) : data?.valid ? (
          <div className="mt-4 space-y-2">
            <p className="text-sm text-[#22c55e]">Certificado válido</p>
            <p><strong>Nombre:</strong> {data.nombre}</p>
            <p><strong>Curso:</strong> {data.curso}</p>
            <p><strong>Fecha:</strong> {data.fecha}</p>
            <p><strong>Calificación:</strong> {data.calificacion}</p>
            <p className="text-sm text-[var(--texto-secundario)]">ID: {data.idCert}</p>
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#fca5a5]">No se encontró un certificado válido para este ID.</p>
        )}
      </div>
    </main>
  );
}
