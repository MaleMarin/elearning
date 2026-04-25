/** Extrae rol del JSON de POST /api/auth/login (Firebase o demo). */
export function roleFromLoginResponse(data: unknown): string | undefined {
  const d = data as { user?: { role?: string }; role?: string };
  return d.user?.role ?? d.role;
}

/**
 * Tras login, el facilitador va a su panel en lugar del dashboard de alumno.
 */
export function resolvePostLoginPath(redirectTo: string, role: string | undefined): string {
  const r = role ?? "student";
  const target = redirectTo?.trim() || "/inicio";
  const isAlumnoDefault = target === "/inicio" || target === "/";
  if (r === "facilitador" && isAlumnoDefault) return "/facilitador";
  return target;
}
