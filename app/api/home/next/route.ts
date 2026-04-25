import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { PRECISAR_SESSION_COOKIE, isDemoCookieValue } from "@/lib/auth/session-cookie";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";
import { DEMO_LESSONS, DEMO_USER_DISPLAY_NAME, demoApiData } from "@/lib/demo/mock-data";

export const dynamic = "force-dynamic";

export interface HomeNextResponse {
  cohortId: string | null;
  courseId: string | null;
  firstLessonId: string | null;
  courseTitle: string | null;
  nextLessonTitle: string | null;
  nextLessonSummary: string | null;
  nextLabel: string;
  userName: string;
}

function demoNext(): HomeNextResponse {
  const firstLesson = DEMO_LESSONS[0] as { id: string; title: string; summary?: string };
  const course = (demoApiData.courses as { id: string; title: string }[])[0];
  return {
    cohortId: demoApiData.cohortId ?? null,
    courseId: course?.id ?? null,
    firstLessonId: firstLesson?.id ?? null,
    courseTitle: course?.title ?? null,
    nextLessonTitle: firstLesson?.title ?? null,
    nextLessonSummary: firstLesson?.summary ?? null,
    nextLabel: "Continuar",
    userName: DEMO_USER_DISPLAY_NAME,
  };
}

/**
 * GET /api/home/next
 * Next best action para /inicio: grupo activo → curso primary → primera lección publicada.
 * Usa Firebase cuando useFirebase(), si no Supabase.
 */
export async function GET(req: NextRequest): Promise<NextResponse<HomeNextResponse | { error: string }>> {
  if (getDemoMode()) return NextResponse.json(demoNext());

  const cookieValue = req.cookies.get(PRECISAR_SESSION_COOKIE)?.value;
  if (cookieValue && isDemoCookieValue(cookieValue)) return NextResponse.json(demoNext());

  if (useFirebase()) {
    try {
      const auth = await getAuthFromRequest(req);
      const enrollment = await firebaseContent.getActiveEnrollmentForUser(auth.uid);
      const cohortId = enrollment?.cohort_id ?? null;

      const db = (await import("@/lib/firebase/admin")).getFirebaseAdminFirestore();
      const profileSnap = await db.collection("profiles").doc(auth.uid).get();
      const displayName = (profileSnap.data()?.full_name as string)?.trim() ?? auth.email?.split("@")[0] ?? "Estudiante";

      if (!cohortId) {
        return NextResponse.json({
          cohortId: null,
          courseId: null,
          firstLessonId: null,
          courseTitle: null,
          nextLessonTitle: null,
          nextLessonSummary: null,
          nextLabel: "Continuar",
          userName: displayName,
        });
      }

      const courseId = await firebaseContent.getPrimaryCourseForCohort(cohortId);
      if (!courseId) {
        return NextResponse.json({
          cohortId,
          courseId: null,
          firstLessonId: null,
          courseTitle: null,
          nextLessonTitle: null,
          nextLessonSummary: null,
          nextLabel: "Continuar",
          userName: displayName,
        });
      }

      const course = await firebaseContent.getPublishedCourse(courseId);
      if (!course) {
        return NextResponse.json({
          cohortId,
          courseId: null,
          firstLessonId: null,
          courseTitle: null,
          nextLessonTitle: null,
          nextLessonSummary: null,
          nextLabel: "Continuar",
          userName: displayName,
        });
      }

      const modules = await firebaseContent.getPublishedModules(courseId);
      const moduleIds = modules.map((m) => m.id);
      const lessons = await firebaseContent.getPublishedLessons(moduleIds);
      const firstLesson = lessons[0] ?? null;

      return NextResponse.json({
        cohortId,
        courseId,
        firstLessonId: firstLesson?.id ?? null,
        courseTitle: course.title,
        nextLessonTitle: firstLesson?.title ?? null,
        nextLessonSummary: firstLesson?.summary ?? null,
        nextLabel: "Continuar",
        userName: displayName,
      });
    } catch {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }
  }

  return NextResponse.json({ error: "No autorizado" }, { status: 401 });
}
