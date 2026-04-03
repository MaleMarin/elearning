/** Payload JSON de GET /api/dashboard (panel alumno / inicio). */

export interface DashboardSession {
  id: string;
  title: string;
  scheduled_at: string;
  meeting_url: string | null;
}

export interface DashboardTask {
  id: string;
  title: string;
  due_at: string;
  completed_at: string | null;
}

export interface DashboardPost {
  id: string;
  title: string;
  body: string;
  created_at: string;
  author_name: string | null;
}

export interface DashboardModule {
  id: string;
  title: string;
  order_index: number;
  course_id?: string;
}

/** Una fila de lección para listas en dashboard (progreso incluido). */
export interface DashboardLessonRow {
  id: string;
  title: string;
  durationLabel: string;
  orderIndex: number;
  done: boolean;
}

export interface DashboardStudentResponse {
  cohortId: string | null;
  courseId: string | null;
  userName: string;
  nextSession: DashboardSession | null;
  nextTask: DashboardTask | null;
  lastPost: DashboardPost | null;
  progress: { lessonsDone: number; lessonsTotal: number };
  modules: DashboardModule[];
  showDemoModules: boolean;
  nextLessonHref: string | null;
  nextLessonTitle: string | null;
  nextLessonSummary: string | null;
  /** Título corto del curso (hero). */
  courseShortTitle: string | null;
  /** Párrafo bajo el nombre (descripción breve del curso). */
  courseHeroDescription: string | null;
  /** Texto de cabecera del bloque de lecciones (ej. nombre del módulo). */
  moduleLessonsLabel: string | null;
  /** Lecciones ordenadas con estado completado (demo / Firebase). */
  lessons: DashboardLessonRow[];
  /** Si todas las lecciones están hechas y hay quiz configurado para este curso. */
  allLessonsCompleted: boolean;
  /** Ruta al quiz final si aplica; si no, null. */
  finalQuizHref: string | null;
}
