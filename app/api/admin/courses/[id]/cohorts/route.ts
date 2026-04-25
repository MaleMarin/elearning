import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (getDemoMode()) return NextResponse.json({ cohortCourses: [] });
  if (useFirebase()) {
    try {
      const auth = await getAuthFromRequest(req);
      const editableIds = await firebaseContent.getEditableCourseIds(auth.uid, auth.role);
      const { id: courseId } = await params;
      if (!editableIds.includes(courseId)) return NextResponse.json({ error: "No autorizado" }, { status: 403 });
      const links = await firebaseContent.getCohortCoursesByCourse(courseId);
      const cohortIds = Array.from(new Set(links.map((l) => (l as { cohort_id: string }).cohort_id)));
      const names: Record<string, string> = {};
      for (const cid of cohortIds) {
        try {
          const c = await firebaseContent.getCohort(cid);
          names[cid] = (c.name as string) ?? cid;
        } catch {
          names[cid] = cid;
        }
      }
      const cohortCourses = links.map((l) => ({ ...l, cohort_name: names[(l as { cohort_id: string }).cohort_id] ?? (l as { cohort_id: string }).cohort_id }));
      return NextResponse.json({ cohortCourses });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Error";
      return NextResponse.json({ error: msg }, { status: msg === "No autorizado" ? 401 : 500 });
    }
  }
  return NextResponse.json({ error: "No disponible" }, { status: 503 });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (getDemoMode()) return NextResponse.json({ error: "Demo" }, { status: 400 });
  if (useFirebase()) {
    try {
      const auth = await getAuthFromRequest(req);
      const editableIds = await firebaseContent.getEditableCourseIds(auth.uid, auth.role);
      const { id: courseId } = await params;
      if (!editableIds.includes(courseId)) return NextResponse.json({ error: "No autorizado" }, { status: 403 });
      const body = await req.json().catch(() => ({}));
      const cohortId = (body.cohortId as string)?.trim();
      if (!cohortId) return NextResponse.json({ error: "Falta cohortId" }, { status: 400 });
      const link = await firebaseContent.assignCourseToCohort(courseId, cohortId);
      return NextResponse.json({ link });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Error";
      return NextResponse.json({ error: msg }, { status: msg === "No autorizado" ? 401 : 500 });
    }
  }
  return NextResponse.json({ error: "No disponible" }, { status: 503 });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (getDemoMode()) return NextResponse.json({ ok: true });
  if (useFirebase()) {
    try {
      const auth = await getAuthFromRequest(req);
      const editableIds = await firebaseContent.getEditableCourseIds(auth.uid, auth.role);
      const { id: courseId } = await params;
      if (!editableIds.includes(courseId)) return NextResponse.json({ error: "No autorizado" }, { status: 403 });
      const { searchParams } = new URL(req.url);
      const cohortId = searchParams.get("cohortId");
      if (!cohortId) return NextResponse.json({ error: "Falta cohortId" }, { status: 400 });
      await firebaseContent.unassignCourseFromCohort(cohortId, courseId);
      return NextResponse.json({ ok: true });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Error";
      return NextResponse.json({ error: msg }, { status: msg === "No autorizado" ? 401 : 500 });
    }
  }
  return NextResponse.json({ error: "No disponible" }, { status: 503 });
}
