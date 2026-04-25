import { NextRequest, NextResponse } from "next/server";
import { getDemoMode, useFirebase } from "@/lib/env";
import { getAuthFromRequest } from "@/lib/firebase/auth-request";
import * as quizService from "@/lib/services/quiz";
import { trackQuizAnswered } from "@/lib/xapi/statements";
import { gradeIaVidaDiariaDemoAnswers, IA_VIDA_DIARIA_QUIZ_ID } from "@/lib/content/ia-vida-diaria";
import * as certificado from "@/lib/services/certificado";
import { getAppUrl } from "@/lib/env";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import * as firebaseContent from "@/lib/services/firebase-content";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  const { attemptId } = await params;
  if (!attemptId) return NextResponse.json({ error: "attemptId requerido" }, { status: 400 });
  if (getDemoMode()) {
    const body = await req.json().catch(() => ({}));
    const answers = body.answers && typeof body.answers === "object" ? (body.answers as Record<string, string | number>) : {};
    if (attemptId === `demo-quiz:${IA_VIDA_DIARIA_QUIZ_ID}`) {
      const { score, passed, questions } = gradeIaVidaDiariaDemoAnswers(answers);
      const questionsForClient = questions.map((q) => ({
        id: q.id,
        question: q.question,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        userAnswer: answers[q.id],
      }));
      return NextResponse.json({
        score,
        passed,
        attempt: { score, passed, completedAt: new Date().toISOString() },
        questions: questionsForClient,
      });
    }
    return NextResponse.json({
      score: 80,
      passed: true,
      attempt: { score: 80, passed: true, completedAt: new Date().toISOString() },
      questions: [{ id: "q1", question: "Pregunta 1", correctAnswer: "B", explanation: "Correcto.", userAnswer: "B" }],
    });
  }
  if (!useFirebase()) return NextResponse.json({ error: "No disponible" }, { status: 501 });
  try {
    const auth = await getAuthFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const answers = body.answers && typeof body.answers === "object" ? body.answers as Record<string, string | number> : {};
    const result = await quizService.submitAttempt(auth.uid, attemptId, answers);
    if (!result) return NextResponse.json({ error: "Intento no encontrado o ya completado" }, { status: 400 });
    const questionsForClient = result.questions.map((q) => ({
      id: q.id,
      question: q.question,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      userAnswer: result.attempt.answers[q.id],
    }));

    for (const q of result.questions) {
      const userAnswer = result.attempt.answers[q.id];
      const response = userAnswer != null ? String(userAnswer) : "";
      const correctVal = Array.isArray(q.correctAnswer)
        ? (q.correctAnswer as unknown[]).map(String)
        : [String(q.correctAnswer)];
      const isCorrect = correctVal.includes(response);
      trackQuizAnswered(auth.uid, q.id, isCorrect, response);
    }

    if (result.passed) {
      const attempt = await quizService.getAttempt(auth.uid, attemptId);
      if (attempt?.quizId) {
        const quiz = await quizService.getQuiz(attempt.quizId);
        if (quiz?.courseId) {
          const profile = await getFirebaseAdminFirestore()
            .collection("profiles")
            .doc(auth.uid)
            .get();
          const nombre =
            (profile.data()?.full_name as string | undefined)?.trim() ||
            "Estudiante";
          const course = await firebaseContent.getCourse(quiz.courseId).catch(() => null);
          const curso = (course?.title as string) ?? "Precisar Aprende";
          await certificado.createCertificate({
            userId: auth.uid,
            courseId: quiz.courseId,
            forzar: false,
            nombre,
            curso,
            calificacion: `${result.score}%`,
            pdfBuffer: null,
            appUrl: getAppUrl(),
          });
        }
      }
    }

    return NextResponse.json({
      score: result.score,
      passed: result.passed,
      attempt: { score: result.attempt.score, passed: result.attempt.passed, completedAt: result.attempt.completedAt },
      questions: questionsForClient,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Error";
    return NextResponse.json({ error: msg }, { status: msg === "No autorizado" ? 401 : 500 });
  }
}
