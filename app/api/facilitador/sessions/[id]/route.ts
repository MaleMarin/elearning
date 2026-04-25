import { NextRequest, NextResponse } from "next/server";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import {
  getLearningSession,
  updateLearningSession,
  type LearningSessionEstado,
  type LearningSessionModo,
} from "@/lib/services/firebase-learning-sessions";

export const dynamic = "force-dynamic";

function assertFacilitador(role: string) {
  return role === "facilitador" || role === "admin";
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthFromRequest(req);
    if (!assertFacilitador(user.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const { id } = await ctx.params;
    const db = getFirebaseAdminFirestore();
    const session = await getLearningSession(db, id);
    if (!session) return NextResponse.json({ error: "not_found" }, { status: 404 });
    if (session.facilitadorId !== user.uid && user.role !== "admin") {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    return NextResponse.json({ session });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthFromRequest(req);
    if (!assertFacilitador(user.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const { id } = await ctx.params;
    const db = getFirebaseAdminFirestore();
    const session = await getLearningSession(db, id);
    if (!session) return NextResponse.json({ error: "not_found" }, { status: 404 });
    if (session.facilitadorId !== user.uid && user.role !== "admin") {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const body = await req.json().catch(() => ({}));
    const patch: Parameters<typeof updateLearningSession>[2] = {};
    if (typeof body.modo === "string" && ["individual", "facilitador", "pantalla"].includes(body.modo)) {
      patch.modo = body.modo as LearningSessionModo;
    }
    if (typeof body.estado === "string" && ["activa", "completada"].includes(body.estado)) {
      patch.estado = body.estado as LearningSessionEstado;
    }
    if (typeof body.participantes === "number" && Number.isFinite(body.participantes)) {
      patch.participantes = Math.max(0, Math.floor(body.participantes));
    }
    if (typeof body.notas === "string") patch.notas = body.notas.slice(0, 2000);
    if (Array.isArray(body.respuestas_momento1)) patch.respuestas_momento1 = body.respuestas_momento1;
    if (Object.keys(patch).length === 0) {
      return NextResponse.json({ error: "sin cambios" }, { status: 400 });
    }
    await updateLearningSession(db, id, patch);
    const updated = await getLearningSession(db, id);
    return NextResponse.json({ session: updated });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
