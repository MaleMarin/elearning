import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";
import * as firebaseProgress from "@/lib/services/firebase-progress";
import { demoApiData, DEMO_LESSONS, DEMO_MODULES, DEMO_COURSE_ID, DEMO_USER_DISPLAY_NAME } from "@/lib/demo/mock-data";
import { getDemoCompletedLessonIds } from "@/lib/demo/demo-lesson-progress";
import {
  getFinalQuizIdForCourse,
  IA_VIDA_DIARIA_COURSE_DESCRIPTION,
  IA_VIDA_DIARIA_MODULE_TITLE,
  IA_VIDA_DIARIA_SHORT_TITLE,
  IA_VIDA_DIARIA_TAGLINE,
} from "@/lib/content/ia-vida-diaria";
import type {
  DashboardLessonRow,
  DashboardModule,
  DashboardPost,
  DashboardSession,
  DashboardStudentResponse,
  DashboardTask,
} from "@/lib/types/dashboard-student";

export const dynamic = "force-dynamic";

export type {
  DashboardSession,
  DashboardTask,
  DashboardPost,
  DashboardModule,
  DashboardLessonRow,
  DashboardStudentResponse,
} from "@/lib/types/dashboard-student";

/** Alias histórico para consumidores que esperaban `DashboardResponse`. */
export type DashboardResponse = DashboardStudentResponse;

const emptyStudentPayload = (partial: Partial<DashboardStudentResponse>): DashboardStudentResponse => ({
  cohortId: null,
  courseId: null,
  userName: "Estudiante",
  nextSession: null,
  nextTask: null,
  lastPost: null,
  progress: { lessonsDone: 0, lessonsTotal: 0 },
  modules: [],
  showDemoModules: false,
  nextLessonHref: null,
  nextLessonTitle: null,
  nextLessonSummary: null,
  courseShortTitle: null,
  courseHeroDescription: null,
  moduleLessonsLabel: null,
  lessons: [],
  allLessonsCompleted: false,
  finalQuizHref: null,
  ...partial,
});

function demoDashboard(req: NextRequest): DashboardStudentResponse {
  const session = demoApiData.sessions[0] ?? null;
  const task = demoApiData.tasks[0] ?? null;
  const post = demoApiData.posts[0]
    ? {
        id: demoApiData.posts[0].id,
        title: demoApiData.posts[0].title,
        body: (demoApiData.posts[0] as { body?: string }).body ?? "",
        created_at: demoApiData.posts[0].created_at,
        author_name: "Comunidad",
      }
    : null;

  const ordered = [...DEMO_LESSONS].sort((a, b) => a.order_index - b.order_index);
  const completed = new Set(getDemoCompletedLessonIds(req, DEMO_COURSE_ID));
  const lessons: DashboardLessonRow[] = ordered.map((l, i) => ({
    id: l.id,
    title: l.title,
    durationLabel: `${(l as { estimated_minutes?: number }).estimated_minutes ?? 10} min`,
    orderIndex: i,
    done: completed.has(l.id),
  }));
  const lessonsDone = lessons.filter((r) => r.done).length;
  const lessonsTotal = lessons.length;
  const nextL = ordered.find((l) => !completed.has(l.id));
  const quizId = getFinalQuizIdForCourse(DEMO_COURSE_ID);
  const allLessonsCompleted = lessonsTotal > 0 && lessonsDone >= lessonsTotal;

  let nextLessonHref: string | null = "/curso";
  let nextLessonTitle: string | null = "Mi curso";
  let nextLessonSummary: string | null = null;
  let finalQuizHref: string | null = null;

  if (nextL) {
    nextLessonHref = `/curso/lecciones/${nextL.id}`;
    nextLessonTitle = nextL.title;
    nextLessonSummary = (nextL as { summary?: string }).summary ?? null;
  } else if (allLessonsCompleted && quizId) {
    nextLessonHref = `/curso/quiz/${quizId}`;
    nextLessonTitle = "Quiz final";
    nextLessonSummary = "Evaluación breve del curso (6 preguntas)";
    finalQuizHref = `/curso/quiz/${quizId}`;
  }

  return {
    cohortId: demoApiData.cohortId,
    courseId: DEMO_COURSE_ID,
    userName: DEMO_USER_DISPLAY_NAME,
    nextSession: session
      ? {
          id: session.id,
          title: session.title,
          scheduled_at: session.scheduled_at,
          meeting_url: session.meeting_url ?? null,
        }
      : null,
    nextTask: task
      ? {
          id: task.id,
          title: task.title,
          due_at: task.due_at,
          completed_at: task.completed_at ?? null,
        }
      : null,
    lastPost: post,
    progress: { lessonsDone, lessonsTotal },
    modules: DEMO_MODULES.map((m) => ({ id: m.id, title: m.title, order_index: m.order_index, course_id: DEMO_COURSE_ID })),
    showDemoModules: true,
    nextLessonHref,
    nextLessonTitle,
    nextLessonSummary,
    courseShortTitle: IA_VIDA_DIARIA_SHORT_TITLE,
    courseHeroDescription: `${IA_VIDA_DIARIA_TAGLINE} · ${IA_VIDA_DIARIA_COURSE_DESCRIPTION}`,
    moduleLessonsLabel: IA_VIDA_DIARIA_MODULE_TITLE,
    lessons,
    allLessonsCompleted,
    finalQuizHref,
  };
}

export async function GET(
  req: NextRequest
): Promise<NextResponse<DashboardStudentResponse | { error: string }>> {
  if (getDemoMode()) {
    return NextResponse.json(demoDashboard(req));
  }

  if (useFirebase()) {
    try {
      const auth = await getAuthFromRequest(req);
      const enrollment = await firebaseContent.getActiveEnrollmentForUser(auth.uid);
      const cohortId = enrollment?.cohort_id ?? null;
      const courseId = await firebaseContent.getPrimaryCourseForCohort(cohortId ?? "");
      if (!cohortId || !courseId) {
        return NextResponse.json(
          emptyStudentPayload({
            cohortId,
            courseId: courseId ?? null,
            userName: auth.email?.split("@")[0] ?? "Estudiante",
          })
        );
      }
      const modules = await firebaseContent.getPublishedModules(courseId);
      const moduleIds = modules.map((m) => m.id);
      const publishedLessons = await firebaseContent.getPublishedLessons(moduleIds);
      const { completedLessonIds } = await firebaseProgress.getProgress(auth.uid, courseId);
      const publishedIds = new Set(publishedLessons.map((l) => l.id));
      const completedSet = new Set(completedLessonIds.filter((id) => publishedIds.has(id)));

      const lessons: DashboardLessonRow[] = publishedLessons.map((l, i) => ({
        id: l.id,
        title: l.title,
        durationLabel: `${l.estimated_minutes ?? 10} min`,
        orderIndex: i,
        done: completedSet.has(l.id),
      }));
      const lessonsDone = lessons.filter((r) => r.done).length;
      const lessonsTotal = lessons.length;
      const nextLesson = publishedLessons.find((l) => !completedSet.has(l.id));
      const quizId = getFinalQuizIdForCourse(courseId);
      const allLessonsCompleted = lessonsTotal > 0 && lessonsDone >= lessonsTotal;

      let nextLessonHref: string | null = "/curso";
      let nextLessonTitle: string | null = null;
      let nextLessonSummary: string | null = null;
      let finalQuizHref: string | null = null;

      if (nextLesson) {
        nextLessonHref = `/curso/lecciones/${nextLesson.id}`;
        nextLessonTitle = nextLesson.title;
        nextLessonSummary = nextLesson.summary ?? null;
      } else if (allLessonsCompleted && quizId) {
        nextLessonHref = `/curso/quiz/${quizId}`;
        nextLessonTitle = "Quiz final";
        nextLessonSummary = "Evaluación breve del curso";
        finalQuizHref = `/curso/quiz/${quizId}`;
      }

      const courseDoc = await firebaseContent.getPublishedCourse(courseId);

      return NextResponse.json({
        cohortId,
        courseId,
        userName: auth.email?.split("@")[0] ?? "Estudiante",
        nextSession: null,
        nextTask: null,
        lastPost: null,
        progress: { lessonsDone, lessonsTotal },
        modules: modules.map((m) => ({ id: m.id, title: m.title, order_index: m.order_index, course_id: courseId })),
        showDemoModules: false,
        nextLessonHref,
        nextLessonTitle,
        nextLessonSummary,
        courseShortTitle: courseDoc?.title ?? null,
        courseHeroDescription: courseDoc?.description ?? null,
        moduleLessonsLabel: modules[0]?.title ?? null,
        lessons,
        allLessonsCompleted,
        finalQuizHref,
      });
    } catch {
      return NextResponse.json({ error: "No autorizado" } as { error: string }, { status: 401 });
    }
  }

  return NextResponse.json({ error: "No autorizado" } as { error: string }, { status: 401 });
}
