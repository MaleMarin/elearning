import { NextRequest, NextResponse } from "next/server";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";

export const dynamic = "force-dynamic";

/** Grupos asignados al facilitador (`learning_groups` en Firestore). */
export async function GET(req: NextRequest) {
  try {
    const user = await getAuthFromRequest(req);
    if (user.role !== "facilitador" && user.role !== "admin") {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const db = getFirebaseAdminFirestore();
    const snap = await db
      .collection("learning_groups")
      .where("facilitadorId", "==", user.uid)
      .limit(50)
      .get()
      .catch(() => null);
    if (!snap) return NextResponse.json({ groups: [] });
    const groups = snap.docs.map((doc) => {
      const d = doc.data() as Record<string, unknown>;
      return {
        id: doc.id,
        nombre: String(d.nombre ?? d.name ?? "Grupo"),
        cursoId: typeof d.cursoId === "string" ? d.cursoId : null,
      };
    });
    return NextResponse.json({ groups });
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
}
