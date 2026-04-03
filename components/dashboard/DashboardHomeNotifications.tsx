"use client";

import Link from "next/link";
import { Calendar, ClipboardList, Sparkles } from "lucide-react";
import type { DashboardSession, DashboardTask } from "@/lib/types/dashboard-student";

export interface DashboardHomeNotificationsProps {
  nextSession: DashboardSession | null;
  nextTask: DashboardTask | null;
  showQuizCta: boolean;
}

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleString("es", {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/**
 * Notificaciones con punto de estado por tipo (menta / azul / ámbar), estilo plantilla PD.
 */
export function DashboardHomeNotifications({
  nextSession,
  nextTask,
  showQuizCta,
}: DashboardHomeNotificationsProps) {
  const items: {
    key: string;
    dotClass: string;
    icon: typeof Calendar;
    title: string;
    meta: string;
    href?: string;
    cta?: string;
  }[] = [];

  if (showQuizCta) {
    items.push({
      key: "quiz",
      dotClass: "bg-[var(--lms-accent-mint-bright)] shadow-[0_0_8px_var(--lms-accent-mint-soft)]",
      icon: Sparkles,
      title: "Evaluación breve disponible",
      meta: "Podés repasar ideas en el quiz integrado del curso.",
      href: "/curso/quiz",
      cta: "Ir al quiz",
    });
  }
  if (nextSession) {
    items.push({
      key: "session",
      dotClass: "bg-[var(--lms-hero-navy-mid)]",
      icon: Calendar,
      title: nextSession.title,
      meta: `Sesión en vivo · ${formatWhen(nextSession.scheduled_at)}`,
      href: nextSession.meeting_url || "/sesiones-en-vivo",
      cta: nextSession.meeting_url ? "Entrar" : "Ver sesiones",
    });
  }
  if (nextTask) {
    items.push({
      key: "task",
      dotClass: "bg-[var(--amber)]",
      icon: ClipboardList,
      title: nextTask.title,
      meta: `Tarea · vence ${formatWhen(nextTask.due_at)}`,
      href: "/tareas",
      cta: "Ver tareas",
    });
  }

  return (
    <section
      className="rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_12px_40px_rgba(30,58,138,0.08)] h-full flex flex-col"
      aria-labelledby="home-notif-heading"
    >
      <h2 id="home-notif-heading" className="section-label mb-4 text-[var(--lms-top-ink)]">
        NOTIFICACIONES
      </h2>
      {items.length === 0 ? (
        <p className="text-sm text-[var(--muted)] py-4">
          Cuando haya una sesión en vivo, una tarea o el quiz, aparecerán aquí con el color de cada tipo.
        </p>
      ) : (
        <ul className="space-y-3 flex-1">
          {items.map((it) => {
            const Icon = it.icon;
            const inner = (
              <div className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 hover:border-[var(--lms-hero-navy-mid)]/25 transition-colors">
                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${it.dotClass}`} aria-hidden />
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[var(--lms-hero-navy-mid)] border border-[var(--line)] shadow-sm">
                  <Icon className="w-5 h-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[var(--ink)] leading-snug">{it.title}</p>
                  <p className="text-xs text-[var(--muted)] mt-1">{it.meta}</p>
                  {it.cta && it.href && (
                    <p className="text-xs font-bold text-[var(--lms-hero-navy-mid)] mt-2">{it.cta} →</p>
                  )}
                </div>
              </div>
            );
            return (
              <li key={it.key}>
                {it.href ? (
                  <Link
                    href={it.href}
                    className="block no-underline text-inherit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lms-accent-mint)] rounded-2xl"
                  >
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
