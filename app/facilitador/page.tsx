"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Group = { id: string; nombre: string; cursoId: string | null };
type SessionRow = {
  id: string;
  cursoId: string;
  moduloId: string;
  modo: string;
  estado: string;
  participantes: number;
};

export default function FacilitadorDashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [cursoId, setCursoId] = useState("");
  const [moduloId, setModuloId] = useState("");
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    const me = await fetch("/api/auth/me", { credentials: "include" }).then((r) =>
      r.ok ? r.json() : null
    );
    if (!me?.uid) {
      router.replace("/login?redirect=/facilitador");
      return;
    }
    if (me.role !== "facilitador" && me.role !== "admin") {
      router.replace("/inicio");
      return;
    }
    setRole(me.role);
    const [gRes, sRes] = await Promise.all([
      fetch("/api/facilitador/grupos", { credentials: "include" }),
      fetch("/api/facilitador/sessions", { credentials: "include" }),
    ]);
    if (gRes.ok) {
      const g = await gRes.json().catch(() => ({}));
      setGroups(Array.isArray(g.groups) ? g.groups : []);
    }
    if (sRes.ok) {
      const s = await sRes.json().catch(() => ({}));
      setSessions(Array.isArray(s.sessions) ? s.sessions : []);
    }
    setLoading(false);
  }, [router]);

  useEffect(() => {
    load();
  }, [load]);

  const iniciarSesion = async () => {
    const c = cursoId.trim();
    const m = moduloId.trim();
    if (!c || !m || creating) return;
    setCreating(true);
    try {
      const res = await fetch("/api/facilitador/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ cursoId: c, moduloId: m }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.id) return;
      router.push(`/facilitador/sesion/${data.id}`);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-[var(--texto-secundario)]">
        Cargando panel…
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-10">
      <header>
        <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display), sans-serif" }}>
          Facilitador
        </h1>
        <p className="mt-2 text-[var(--texto-secundario)] text-sm">
          Talleres presenciales: tres modos (individual, facilitador, pantalla).
        </p>
      </header>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--texto-secundario)]">
          Grupos asignados
        </h2>
        {groups.length === 0 ? (
          <p className="text-sm text-[var(--texto-secundario)]">
            Aún no hay grupos en Firestore con tu <code className="text-xs">facilitadorId</code>.
          </p>
        ) : (
          <ul className="list-disc pl-5 text-sm space-y-1">
            {groups.map((g) => (
              <li key={g.id}>
                <span className="font-medium text-[var(--texto-principal)]">{g.nombre}</span>
                {g.cursoId ? (
                  <span className="text-[var(--texto-secundario)]"> — curso {g.cursoId}</span>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--texto-secundario)]">
          Modos de uso
        </h2>
        <ul className="text-sm space-y-2 text-[var(--texto-principal)]">
          <li>
            <strong>Individual</strong> — alumnos entran con enlace o QR y envían Momento 1.
          </li>
          <li>
            <strong>Facilitador</strong> — seguimiento en vivo y avance de la dinámica.
          </li>
          <li>
            <strong>Pantalla</strong> — vista para proyector (sin navegación):{" "}
            <span className="text-[var(--texto-secundario)]">abre la URL de pantalla desde la sesión.</span>
          </li>
        </ul>
      </section>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--texto-secundario)]">
          Iniciar nueva sesión
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-medium text-[var(--texto-secundario)]">
            ID curso (Firestore)
            <input
              className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm"
              value={cursoId}
              onChange={(e) => setCursoId(e.target.value)}
              placeholder="ej. curso_intro_datos"
            />
          </label>
          <label className="block text-xs font-medium text-[var(--texto-secundario)]">
            ID módulo
            <input
              className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--surface-border)] bg-[var(--neu-bg)] px-3 py-2 text-sm"
              value={moduloId}
              onChange={(e) => setModuloId(e.target.value)}
              placeholder="ej. modulo_1"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={iniciarSesion}
          disabled={creating || !cursoId.trim() || !moduloId.trim()}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          style={{ background: "var(--color-naranja, #DB5227)" }}
        >
          {creating ? "Creando…" : "Iniciar nueva sesión"}
        </button>
      </section>

      <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--texto-secundario)]">
          Últimas sesiones
        </h2>
        {sessions.length === 0 ? (
          <p className="text-sm text-[var(--texto-secundario)]">No hay sesiones registradas aún.</p>
        ) : (
          <ul className="divide-y divide-[var(--surface-border)] text-sm">
            {sessions.map((s) => (
              <li key={s.id} className="py-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-medium text-[var(--texto-principal)]">{s.id}</span>
                  <span className="text-[var(--texto-secundario)]">
                    {" "}
                    · {s.estado} · modo {s.modo} · {s.participantes} participantes
                  </span>
                </div>
                <Link
                  href={`/facilitador/sesion/${s.id}`}
                  className="text-[var(--color-naranja,#DB5227)] font-medium no-underline hover:underline"
                >
                  Abrir
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {role === "admin" && (
        <p className="text-xs text-[var(--texto-secundario)]">
          Como admin también puedes crear sesiones; el facilitador asignado queda registrado en Firestore.
        </p>
      )}
    </div>
  );
}
