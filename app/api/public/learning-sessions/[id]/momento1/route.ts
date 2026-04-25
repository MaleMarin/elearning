import { NextRequest, NextResponse } from "next/server";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { appendMomento1Respuesta, getLearningSession } from "@/lib/services/firebase-learning-sessions";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json().catch(() => ({}));
  const anonId = typeof body.anonId === "string" ? body.anonId.trim().slice(0, 64) : "";
  const respuesta = typeof body.respuesta === "string" ? body.respuesta.trim().slice(0, 2000) : "";
  if (!anonId || !respuesta) {
    return NextResponse.json({ error: "anonId y respuesta son obligatorios" }, { status: 400 });
  }
  const db = getFirebaseAdminFirestore();
  const session = await getLearningSession(db, id);
  if (!session) return NextResponse.json({ error: "not_found" }, { status: 404 });
  if (session.estado !== "activa") {
    return NextResponse.json({ error: "sesión cerrada" }, { status: 400 });
  }
  try {
    await appendMomento1Respuesta(db, id, { anonId, respuesta });
  } catch (e) {
    console.error("[momento1]", e);
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
