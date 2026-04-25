import { NextRequest, NextResponse } from "next/server";
import { getDemoMode } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";

export const dynamic = "force-dynamic";

/** Precisar: adjuntos por lección vía Supabase eliminados; lista vacía hasta integrar Storage. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (getDemoMode()) return NextResponse.json({ resources: [] });
  try {
    const auth = await getAuthFromRequest(req);
    const { id: lessonId } = await params;
    const canEdit = await firebaseContent.canEditLesson(lessonId, auth.uid, auth.role);
    if (!canEdit) return NextResponse.json({ error: "No autorizado" }, { status: 403 });
    return NextResponse.json({ resources: [] });
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
}

export async function POST() {
  return NextResponse.json({ error: "Subida de recursos no disponible en esta versión" }, { status: 501 });
}
