import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";
import { demoApiData } from "@/lib/demo/mock-data";

export const dynamic = "force-dynamic";

/**
 * GET /api/courses — cursos publicados del grupo del usuario (Firebase).
 */
export async function GET(req: NextRequest) {
  if (getDemoMode()) return NextResponse.json({ courses: demoApiData.courses });

  if (!useFirebase()) {
    return NextResponse.json({ error: "No disponible" }, { status: 503 });
  }

  try {
    const auth = await getAuthFromRequest(req);
    const enrollment = await firebaseContent.getActiveEnrollmentForUser(auth.uid);
    const cohortId = enrollment?.cohort_id ?? null;
    if (!cohortId) return NextResponse.json({ courses: [] });

    const courseId = await firebaseContent.getPrimaryCourseForCohort(cohortId);
    if (!courseId) return NextResponse.json({ courses: [] });

    const course = await firebaseContent.getPublishedCourse(courseId);
    if (!course) return NextResponse.json({ courses: [] });

    return NextResponse.json({
      courses: [
        {
          id: course.id,
          title: course.title,
          status: (course as { status?: string }).status ?? "published",
          description: course.description ?? null,
        },
      ],
    });
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
}
