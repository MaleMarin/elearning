import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as firebaseContent from "@/lib/services/firebase-content";
import * as firebaseProgress from "@/lib/services/firebase-progress";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { demoApiData, DEMO_LESSONS, DEMO_MODULES, DEMO_COURSE_ID, DEMO_USER_DISPLAY_NAME } from "@/lib/supabase/demo-mock";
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

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "No autorizado" } as { error: string }, { status: 401 });
  }

  const profile = await supabase.from("profiles").select("full_name").eq("id", user.id).single();
  const userName =
    (profile.data?.full_name as string)?.trim() ||
    user.email?.split("@")[0] ||
    "Estudiante";

  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("cohort_id")
    .eq("user_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const cohortId = enrollment?.cohort_id ?? null;
  if (!cohortId) {
    return NextResponse.json(emptyStudentPayload({ cohortId: null, courseId: null, userName }));
  }

  const now = new Date().toISOString();

  const [sessionRes, taskRes, postRes, cohortCoursesRes] = await Promise.all([
    supabase
      .from("sessions")
      .select("id, title, scheduled_at, meeting_url")
      .eq("cohort_id", cohortId)
      .gte("scheduled_at", now)
      .order("scheduled_at", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("tasks")
      .select("id, title, due_at, completed_at")
      .eq("user_id", user.id)
      .or(`cohort_id.eq.${cohortId},cohort_id.is.null`)
      .is("completed_at", null)
      .gte("due_at", now)
      .order("due_at", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("community_posts")
      .select("id, title, body, created_at, user_id")
      .eq("cohort_id", cohortId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase.from("cohort_courses").select("course_id, is_primary").eq("cohort_id", cohortId),
  ]);

  const cohortCourses = cohortCoursesRes.data ?? [];
  const primaryLink = cohortCourses.find((r: { is_primary?: boolean }) => r.is_primary === true);
  const courseIds = primaryLink
    ? [primaryLink.course_id]
    : cohortCourses.length > 0
      ? cohortCourses.map((r: { course_id: string }) => r.course_id)
      : [];

  let lastPost: DashboardPost | null = null;
  if (postRes.data) {
    const p = postRes.data;
    const author =
      p.user_id &&
      (await supabase.from("profiles").select("full_name").eq("id", p.user_id).single()).data?.full_name;
    lastPost = {
      id: p.id,
      title: p.title,
      body: p.body,
      created_at: p.created_at,
      author_name: (author as string) ?? null,
    };
  }

  let lessonsTotal = 0;
  let modules: DashboardModule[] = [];
  let lessonRows: DashboardLessonRow[] = [];
  let courseShortTitle: string | null = null;
  let courseHeroDescription: string | null = null;
  const firstCourseId = courseIds[0] ?? null;

  if (courseIds.length > 0) {
    const { data: courseRow } = await supabase
      .from("courses")
      .select("title, description")
      .eq("id", firstCourseId!)
      .maybeSingle();
    if (courseRow) {
      courseShortTitle = (courseRow.title as string) ?? null;
      courseHeroDescription = (courseRow.description as string) ?? null;
    }

    const { data: mods } = await supabase
      .from("modules")
      .select("id, title, order_index, course_id")
      .in("course_id", courseIds)
      .eq("status", "published")
      .order("order_index", { ascending: true });
    modules = (mods ?? []).map((m) => ({
      id: m.id,
      title: m.title,
      order_index: m.order_index,
      course_id: m.course_id,
    }));
    const moduleIds = (mods ?? []).map((m) => m.id);
    if (moduleIds.length > 0) {
      const { data: les } = await supabase
        .from("lessons")
        .select("id, title, summary, order_index, estimated_minutes, module_id")
        .in("module_id", moduleIds)
        .eq("status", "published");
      const modOrder = new Map(modules.map((m, i) => [m.id, i]));
      const sorted = (les ?? []).sort((a, b) => {
        const ai = modOrder.get(a.module_id as string) ?? 0;
        const bi = modOrder.get(b.module_id as string) ?? 0;
        if (ai !== bi) return ai - bi;
        return ((a.order_index as number) ?? 0) - ((b.order_index as number) ?? 0);
      });
      lessonRows = sorted.map((l, i) => ({
        id: l.id as string,
        title: l.title as string,
        durationLabel: `${(l.estimated_minutes as number) ?? 10} min`,
        orderIndex: i,
        done: false,
      }));
      lessonsTotal = lessonRows.length;
    }
  }

  const nextSession: DashboardSession | null = sessionRes.data
    ? {
        id: sessionRes.data.id,
        title: sessionRes.data.title,
        scheduled_at: sessionRes.data.scheduled_at,
        meeting_url: sessionRes.data.meeting_url ?? null,
      }
    : null;

  const nextTask: DashboardTask | null = taskRes.data
    ? {
        id: taskRes.data.id,
        title: taskRes.data.title,
        due_at: taskRes.data.due_at,
        completed_at: taskRes.data.completed_at ?? null,
      }
    : null;

  let nextLessonHref: string | null = null;
  let nextLessonTitle: string | null = null;
  let nextLessonSummary: string | null = null;
  const quizId = getFinalQuizIdForCourse(firstCourseId);
  const lessonsDone = lessonRows.filter((r) => r.done).length;
  const allLessonsCompleted = lessonsTotal > 0 && lessonsDone >= lessonsTotal;

  if (firstCourseId && lessonRows.length > 0) {
    const firstL = lessonRows[0];
    nextLessonHref = `/curso/lecciones/${firstL.id}`;
    nextLessonTitle = firstL.title;
    const raw = await supabase
      .from("lessons")
      .select("summary")
      .eq("id", firstL.id)
      .maybeSingle();
    nextLessonSummary = (raw.data?.summary as string) ?? null;
  } else if (firstCourseId) {
    nextLessonHref = "/curso";
  }

  let finalQuizHref: string | null = null;
  if (allLessonsCompleted && quizId) {
    finalQuizHref = `/curso/quiz/${quizId}`;
    nextLessonHref = finalQuizHref;
    nextLessonTitle = "Quiz final";
  }

  return NextResponse.json({
    cohortId,
    courseId: firstCourseId,
    userName,
    nextSession,
    nextTask,
    lastPost,
    progress: { lessonsDone, lessonsTotal },
    modules,
    showDemoModules: false,
    nextLessonHref,
    nextLessonTitle,
    nextLessonSummary,
    courseShortTitle,
    courseHeroDescription,
    moduleLessonsLabel: modules[0]?.title ?? null,
    lessons: lessonRows,
    allLessonsCompleted,
    finalQuizHref,
  });
}
