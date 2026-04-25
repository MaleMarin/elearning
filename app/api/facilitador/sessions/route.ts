import { NextRequest, NextResponse } from "next/server";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import {
  createLearningSession,
  listLearningSessionsForFacilitador,
} from "@/lib/services/firebase-learning-sessions";

export const dynamic = "force-dynamic";

function assertFacilitador(role: string) {
  return role === "facilitador" || role === "admin";
}

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthFromRequest(req);
    if (!assertFacilitador(user.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const db = getFirebaseAdminFirestore();
    const sessions = await listLearningSessionsForFacilitador(db, user.uid);
    return NextResponse.json({ sessions });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthFromRequest(req);
    if (!assertFacilitador(user.role)) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const body = await req.json().catch(() => ({}));
    const cursoId = typeof body.cursoId === "string" ? body.cursoId.trim() : "";
    const moduloId = typeof body.moduloId === "string" ? body.moduloId.trim() : "";
    if (!cursoId || !moduloId) {
      return NextResponse.json({ error: "cursoId y moduloId son obligatorios" }, { status: 400 });
    }
    const notas = typeof body.notas === "string" ? body.notas.slice(0, 2000) : "";
    const db = getFirebaseAdminFirestore();
    const id = await createLearningSession(db, {
      facilitadorId: user.uid,
      cursoId,
      moduloId,
      notas,
    });
    return NextResponse.json({ id });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
