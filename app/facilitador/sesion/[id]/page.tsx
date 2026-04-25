"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";

type Session = {
  id: string;
  facilitadorId: string;
  cursoId: string;
  moduloId: string;
  modo: "individual" | "facilitador" | "pantalla";
  participantes: number;
  respuestas_momento1: { anonId: string; respuesta: string }[];
  estado: "activa" | "completada";
  notas: string;
};

export default function FacilitadorSesionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-[var(--texto-secundario)]">
          Cargando…
        </div>
      }
    >
      <FacilitadorSesionContent />
    </Suspense>
  );
}

function FacilitadorSesionContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const showParticipa = searchParams.get("participa") === "1";
  const [tab, setTab] = useState<"individual" | "facilitador" | "pantalla">("individual");
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState<string | null>(null);

  const origin = useMemo(() => (typeof window !== "undefined" ? window.location.origin : ""), []);

  const load = useCallback(async () => {
    if (!id) return;
    const res = await fetch(`/api/facilitador/sessions/${id}`, { credentials: "include" });
    if (res.status === 401 || res.status === 403) {
      router.replace("/login?redirect=" + encodeURIComponent(`/facilitador/sesion/${id}`));
      return;
    }
    if (!res.ok) {
      setError("No se pudo cargar la sesión.");
      return;
    }
    const data = await res.json().catch(() => ({}));
    if (data.session) {
      setSession(data.session);
      setError(null);
    }
  }, [id, router]);

  useEffect(() => {
    load();
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, [load]);

  const patchModo = async (modo: Session["modo"]) => {
    await fetch(`/api/facilitador/sessions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ modo }),
    });
    await load();
  };

  const siguienteMomento = async () => {
    await fetch(`/api/facilitador/sessions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ estado: "completada" }),
    });
    await load();
  };

  const joinUrl = `${origin}/facilitador/sesion/${id}?participa=1`;
  const pantallaUrl = `${origin}/pantalla/${id}`;

  if (!session && !error) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-[var(--texto-secundario)]">
        Cargando sesión…
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <p className="text-[var(--coral,#b91c1c)]">{error ?? "Sesión no encontrada."}</p>
        <Link href="/facilitador" className="mt-4 inline-block text-[var(--color-naranja,#DB5227)]">
          Volver al panel
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/facilitador" className="text-sm text-[var(--texto-secundario)] no-underline hover:underline">
          ← Facilitador
        </Link>
        <span className="text-xs uppercase tracking-wide text-[var(--texto-secundario)]">
          Sesión · {session.estado}
        </span>
      </div>

      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        Sesión en vivo
      </h1>
      <p className="text-sm text-[var(--texto-secundario)]">
        Curso <code>{session.cursoId}</code> · Módulo <code>{session.moduloId}</code>
      </p>

      <div className="flex flex-wrap gap-2 border-b border-[var(--surface-border)] pb-2">
        {(["individual", "facilitador", "pantalla"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setTab(m);
              patchModo(m);
            }}
            className={`rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium capitalize ${
              tab === m ? "text-white" : "bg-[var(--surface)] text-[var(--texto-principal)]"
            }`}
            style={tab === m ? { background: "var(--color-azul,#023661)" } : undefined}
          >
            Modo {m}
          </button>
        ))}
      </div>

      {tab === "individual" && (
        <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-4">
          <h2 className="font-semibold">Momento 1 — participantes</h2>
          <p className="text-sm text-[var(--texto-secundario)]">
            Comparte este enlace o un QR apuntando aquí. Los alumnos completan Momento 1 de forma anónima.
          </p>
          <code className="block break-all rounded-[var(--radius-sm)] bg-[var(--neu-bg)] p-3 text-xs">{joinUrl}</code>
          <ParticipaForm sessionId={id} visible={showParticipa} onSent={load} />
        </section>
      )}

      {tab === "facilitador" && (
        <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-4">
          <h2 className="font-semibold">Vista facilitador</h2>
          <p className="text-sm">
            Completaron (envíos):{" "}
            <strong>{session.respuestas_momento1?.length ?? 0}</strong> · Participantes contados:{" "}
            <strong>{session.participantes}</strong>
          </p>
          <ul className="max-h-64 overflow-y-auto text-sm space-y-2 border border-[var(--surface-border)] rounded-[var(--radius-sm)] p-3 bg-[var(--neu-bg)]">
            {(session.respuestas_momento1 ?? []).map((r, i) => (
              <li key={`${r.anonId}-${i}`}>
                <span className="text-[var(--texto-secundario)]">{r.anonId.slice(0, 8)}…</span> — {r.respuesta}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={siguienteMomento}
            className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white"
            style={{ background: "var(--color-naranja,#DB5227)" }}
          >
            Marcar sesión completada
          </button>
        </section>
      )}

      {tab === "pantalla" && (
        <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-3">
          <h2 className="font-semibold">Modo pantalla</h2>
          <p className="text-sm text-[var(--texto-secundario)]">
            Abre esta URL en el proyector (solo contenido, sin menús):
          </p>
          <code className="block break-all rounded-[var(--radius-sm)] bg-[var(--neu-bg)] p-3 text-xs">{pantallaUrl}</code>
        </section>
      )}
    </div>
  );
}

function ParticipaForm({
  sessionId,
  visible,
  onSent,
}: {
  sessionId: string;
  visible: boolean;
  onSent: () => void;
}) {
  const [respuesta, setRespuesta] = useState("");
  const [sent, setSent] = useState(false);

  if (!visible) return null;

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = respuesta.trim();
    if (!text) return;
    const anonId =
      typeof window !== "undefined"
        ? localStorage.getItem(`pd_anon_${sessionId}`) ||
          `anon_${Math.random().toString(36).slice(2, 12)}`
        : `anon_${Math.random().toString(36).slice(2, 12)}`;
    if (typeof window !== "undefined") localStorage.setItem(`pd_anon_${sessionId}`, anonId);
    const res = await fetch(`/api/public/learning-sessions/${sessionId}/momento1`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ anonId, respuesta: text }),
    });
    if (res.ok) {
      setSent(true);
      setRespuesta("");
      onSent();
    }
  };

  return (
    <form onSubmit={enviar} className="border-t border-[var(--surface-border)] pt-4 space-y-2">
      <label className="block text-sm font-medium">Tu respuesta (anónima)</label>
      <textarea
        className="w-full min-h-[88px] rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] p-2 text-sm"
        value={respuesta}
        onChange={(e) => setRespuesta(e.target.value)}
        maxLength={2000}
      />
      <button
        type="submit"
        disabled={sent}
        className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        style={{ background: "var(--color-azul,#023661)" }}
      >
        {sent ? "Enviado" : "Enviar"}
      </button>
    </form>
  );
}
