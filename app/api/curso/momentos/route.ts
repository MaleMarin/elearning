import { NextRequest, NextResponse } from "next/server";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";

export const dynamic = "force-dynamic";

type MomentoTipo = "momento1" | "momento3";

function parseTipo(v: string | null): MomentoTipo | null {
  if (v === "momento1" || v === "momento3") return v;
  return null;
}

function docId(uid: string, courseId: string, moduleId: string, tipo: MomentoTipo): string {
  return `${uid}_${courseId}_${moduleId}_${tipo}`;
}

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthFromRequest(req);
    const sp = req.nextUrl.searchParams;
    const courseId = sp.get("courseId")?.trim() ?? "";
    const moduleId = sp.get("moduleId")?.trim() ?? "";
    const tipo = parseTipo(sp.get("tipo"));
    if (!courseId || !moduleId || !tipo) {
      return NextResponse.json({ error: "Parámetros inválidos" }, { status: 400 });
    }
    const db = getFirebaseAdminFirestore();
    const id = docId(user.uid, courseId, moduleId, tipo);
    const snap = await db.collection("learning_moments").doc(id).get();
    if (!snap.exists) {
      return NextResponse.json({ completed: false, response: "" });
    }
    const data = snap.data() as { response?: string; unlocked?: boolean };
    return NextResponse.json({
      completed: tipo === "momento1" ? data?.unlocked === true : true,
      response: data?.response ?? "",
    });
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const courseId = typeof body.courseId === "string" ? body.courseId.trim() : "";
    const moduleId = typeof body.moduleId === "string" ? body.moduleId.trim() : "";
    const tipo = parseTipo(typeof body.tipo === "string" ? body.tipo : null);
    if (!courseId || !moduleId || !tipo) {
      return NextResponse.json({ error: "courseId, moduleId y tipo son obligatorios" }, { status: 400 });
    }
    const response =
      typeof body.response === "string" ? body.response.trim().slice(0, 2200) : "";
    const unlocked = body.unlocked === true;
    const skipped = body.skipped === true;

    const db = getFirebaseAdminFirestore();
    const id = docId(user.uid, courseId, moduleId, tipo);
    await db.collection("learning_moments").doc(id).set(
      {
        uid: user.uid,
        courseId,
        moduleId,
        tipo,
        response,
        unlocked: tipo === "momento1" ? unlocked : true,
        skipped,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
}
