import type { NextRequest } from "next/server";

/** Progreso de lecciones en modo demo (cookie httpOnly false para lectura opcional en cliente; aquí solo servidor). */
export const DEMO_LESSON_PROGRESS_COOKIE = "elearning_demo_lesson_progress";

const COOKIE_MAX_AGE_SEC = 60 * 60 * 24 * 400;

function safeParse(raw: string | undefined): Record<string, string[]> {
  if (!raw?.trim()) return {};
  try {
    const v = JSON.parse(decodeURIComponent(raw)) as unknown;
    if (!v || typeof v !== "object" || Array.isArray(v)) return {};
    const out: Record<string, string[]> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
      if (Array.isArray(val) && val.every((x) => typeof x === "string")) out[k] = [...new Set(val as string[])];
    }
    return out;
  } catch {
    return {};
  }
}

export function readDemoLessonProgressMap(req: NextRequest): Record<string, string[]> {
  const raw = req.cookies.get(DEMO_LESSON_PROGRESS_COOKIE)?.value;
  return safeParse(raw);
}

export function getDemoCompletedLessonIds(req: NextRequest, courseId: string): string[] {
  const map = readDemoLessonProgressMap(req);
  return map[courseId] ?? [];
}

export function withLessonMarkedComplete(
  map: Record<string, string[]>,
  courseId: string,
  lessonId: string
): Record<string, string[]> {
  const prev = map[courseId] ?? [];
  const next = [...new Set([...prev, lessonId])];
  return { ...map, [courseId]: next };
}

export function withLessonMarkedIncomplete(
  map: Record<string, string[]>,
  courseId: string,
  lessonId: string
): Record<string, string[]> {
  const prev = map[courseId] ?? [];
  const next = prev.filter((id) => id !== lessonId);
  return { ...map, [courseId]: next };
}

export function serializeDemoLessonProgressMap(map: Record<string, string[]>): string {
  return encodeURIComponent(JSON.stringify(map));
}

export const demoLessonProgressCookieOptions = {
  path: "/",
  maxAge: COOKIE_MAX_AGE_SEC,
  sameSite: "lax" as const,
  httpOnly: false,
};
