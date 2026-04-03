/**
 * GET /api/curso/programa
 * Índice del programa completo: todos los módulos con conteos de contenido teórico (sin lecciones ni quizzes).
 */
import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";
import * as completion from "@/lib/services/completion";
import * as firebaseProgress from "@/lib/services/firebase-progress";
import { parseModuleContent } from "@/lib/services/module-content";
import type { ModuleProgramItem } from "@/components/modules/ModuleProgramView";
import {
  IA_VIDA_DIARIA_COURSE_ID,
  IA_VIDA_DIARIA_COURSE_TITLE,
  IA_VIDA_DIARIA_DEMO_MODULES,
} from "@/lib/content/ia-vida-diaria";

export const dynamic = "force-dynamic";

export interface ProgramaApiResponse {
  courseId: string | null;
  courseTitle: string | null;
  modules: ModuleProgramItem[];
}

export async function GET(req: NextRequest): Promise<NextResponse<ProgramaApiResponse | { error: string }>> {
  if (getDemoMode()) {
    return NextResponse.json({
      courseId: IA_VIDA_DIARIA_COURSE_ID,
      courseTitle: IA_VIDA_DIARIA_COURSE_TITLE,
      modules: IA_VIDA_DIARIA_DEMO_MODULES.map((m, i) => ({
        id: m.id,
        order: i + 1,
        title: m.title,
        description: null,
        bibCount: 0,
        podcastCount: 0,
        videoCount: 0,
        status: "available" as const,
      })),
    });
  }

  if (!useFirebase()) {
    return NextResponse.json({ error: "Backend no disponible" }, { status: 503 });
  }

  try {
    const auth = await getAuthFromRequest(req);
    const enrollment = await firebaseContent.getActiveEnrollmentForUser(auth.uid);
    const cohortId = enrollment?.cohort_id ?? null;
    if (!cohortId) {
      return NextResponse.json({ courseId: null, courseTitle: null, modules: [] });
    }
    const courseId = await firebaseContent.getPrimaryCourseForCohort(cohortId);
    if (!courseId) {
      return NextResponse.json({ courseId: null, courseTitle: null, modules: [] });
    }
    const course = await firebaseContent.getPublishedCourse(courseId);
    const modules = await firebaseContent.getPublishedModules(courseId);
    const progress = await firebaseProgress.getProgress(auth.uid, courseId).catch(() => ({ completedLessonIds: [] }));
    const moduleAccess = await completion.getModuleAccessMap(
      auth.uid,
      courseId,
      modules.map((m) => m.id),
      progress.completedLessonIds
    );

    const programModules: ModuleProgramItem[] = await Promise.all(
      modules.map(async (m) => {
        const doc = await firebaseContent.getModule(m.id).catch(() => null);
        const content = doc ? parseModuleContent(doc as Record<string, unknown>) : { bibliography: [], podcasts: [], videos: [] };
        const status = (moduleAccess[m.id]?.status ?? "available") as ModuleProgramItem["status"];
        return {
          id: m.id,
          order: m.order_index ?? 0,
          title: m.title,
          description: m.description,
          bibCount: content.bibliography?.length ?? 0,
          podcastCount: content.podcasts?.length ?? 0,
          videoCount: content.videos?.length ?? 0,
          status,
        };
      })
    );

    programModules.sort((a, b) => a.order - b.order);

    return NextResponse.json({
      courseId,
      courseTitle: course?.title ?? null,
      modules: programModules,
    });
  } catch {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
}
