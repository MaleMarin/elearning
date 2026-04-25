import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import { PRECISAR_SESSION_COOKIE, isDemoCookieValue } from "@/lib/auth/session-cookie";
import * as firebaseContent from "@/lib/services/firebase-content";
export const dynamic = "force-dynamic";

function successResponse() {
  return NextResponse.json({
    ok: true,
    cohortId: "demo-cohort-id",
    enrollmentStatus: "active",
  });
}

/**
 * POST /api/enroll/redeem — canjear código de invitación.
 */
export async function POST(request: NextRequest) {
  if (getDemoMode()) return successResponse();

  const cookieValue = request.cookies.get(PRECISAR_SESSION_COOKIE)?.value;
  if (cookieValue && isDemoCookieValue(cookieValue)) return successResponse();

  if (useFirebase()) {
    try {
      const auth = await getAuthFromRequest(request);
      let body: { code?: string };
      try {
        body = await request.json();
      } catch {
        return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
      }
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      if (!code) {
        return NextResponse.json({ error: "Falta el código de invitación" }, { status: 400 });
      }
      const { cohortId } = await firebaseContent.redeemInvitation(code, auth.uid);
      return NextResponse.json({
        ok: true,
        cohortId,
        enrollmentStatus: "active",
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Error";
      const status =
        msg.includes("Código no válido") ||
        msg.includes("caducado") ||
        msg.includes("usos disponibles") ||
        msg.includes("no está activ") ||
        msg.includes("no existe")
          ? 400
          : 401;
      return NextResponse.json({ error: msg }, { status });
    }
  }

  return NextResponse.json({ error: "Canje solo disponible con Firebase configurado" }, { status: 503 });
}
