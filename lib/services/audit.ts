import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";

export interface AuditPayload {
  user_id: string;
  role: string;
  action: string;
  resource_type?: string;
  resource_id?: string;
  payload?: Record<string, unknown>;
  ip?: string;
}

/** Registra una acción de admin/mentor en audit_logs (Firestore). */
export async function auditLog(params: {
  userId: string;
  role: string;
  action: string;
  resourceType?: string;
  resourceId?: string;
  payload?: Record<string, unknown>;
  ip?: string;
}): Promise<void> {
  try {
    const db = getFirebaseAdminFirestore();
    await db.collection("audit_logs").add({
      user_id: params.userId,
      role: params.role,
      action: params.action,
      resource_type: params.resourceType ?? null,
      resource_id: params.resourceId ?? null,
      payload: params.payload ?? {},
      ip: params.ip ?? null,
      created_at: new Date(),
    });
  } catch (e) {
    console.error("audit_log failed:", e);
  }
}

export function getClientIp(req: { headers: { get: (name: string) => string | null } }): string | undefined {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    undefined
  );
}
