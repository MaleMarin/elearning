import { NextResponse } from "next/server";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { getLearningSession } from "@/lib/services/firebase-learning-sessions";

export const dynamic = "force-dynamic";

/** Lectura pública mínima para /pantalla y enlaces compartidos (sin respuestas). */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const db = getFirebaseAdminFirestore();
  const session = await getLearningSession(db, id);
  if (!session) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({
    id: session.id,
    cursoId: session.cursoId,
    moduloId: session.moduloId,
    modo: session.modo,
    estado: session.estado,
    participantes: session.participantes,
  });
}
