"use client";

import Link from "next/link";
import { useState } from "react";
import { Momento1 } from "@/components/curso/Momento1";
import { Momento3 } from "@/components/curso/Momento3";

interface SectionItem {
  title: string;
  body: string[];
}

interface QuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface NavegarLessonPageProps {
  lessonTitle: string;
  subtitle: string;
  duration: string;
  moduleId: string;
  moduleTitle: string;
  moduleInstruction: string;
  moduleMomentContent: string;
  sections: SectionItem[];
  takeaway: string;
  quiz?: {
    quizId: string;
    title: string;
    questions: QuizItem[];
  };
  momento3Question?: string;
}

function MiniQuiz({ title, quizId, questions }: { title: string; quizId: string; questions: QuizItem[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
      <h3 className="text-xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
        {title}
      </h3>
      <div className="mt-4 space-y-5">
        {questions.map((q, idx) => (
          <article key={q.question} className="rounded-[var(--radius-sm)] border border-[var(--surface-border)] p-4">
            <p className="text-sm font-semibold text-[var(--color-crema)]">
              {idx + 1}. {q.question}
            </p>
            <div className="mt-3 grid gap-2">
              {q.options.map((opt, optIdx) => (
                <label
                  key={opt}
                  className="flex items-start gap-2 text-sm text-[var(--texto-secundario)] cursor-pointer"
                >
                  <input
                    type="radio"
                    name={`q-${idx}`}
                    value={optIdx}
                    checked={answers[idx] === optIdx}
                    onChange={() => setAnswers((prev) => ({ ...prev, [idx]: optIdx }))}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {submitted && (
              <p className="mt-3 text-xs text-[var(--texto-secundario)]">
                {answers[idx] === q.correctIndex ? "Correcto." : "Revisa esta pregunta."} {q.explanation}
              </p>
            )}
          </article>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-semibold text-white"
          style={{ background: "var(--color-naranja)" }}
        >
          Revisar respuestas
        </button>
        <Link
          href={`/curso/quiz/${quizId}`}
          className="rounded-[var(--radius-sm)] px-4 py-2 text-sm border border-[var(--surface-border)] text-[var(--color-crema)]"
        >
          Abrir quiz oficial
        </Link>
        {submitted && (
          <p className="self-center text-sm text-[var(--texto-secundario)]">
            Puntaje rápido: {score}/{questions.length}
          </p>
        )}
      </div>
    </section>
  );
}

export function NavegarLessonPage(props: NavegarLessonPageProps) {
  const [momentReady, setMomentReady] = useState(false);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <header className="space-y-2">
        <p className="uppercase text-xs tracking-[0.16em] text-[var(--texto-secundario)]">Navegar con Criterio</p>
        <h1
          className="text-4xl md:text-5xl leading-none text-[var(--color-crema)]"
          style={{ fontFamily: "var(--font-display), sans-serif" }}
        >
          {props.lessonTitle}
        </h1>
        <p className="text-sm text-[var(--texto-secundario)]">
          {props.subtitle} - {props.duration}
        </p>
      </header>

      <Momento1
        courseId="navegar-con-criterio"
        moduleId={props.moduleId}
        moduleTitle={props.moduleTitle}
        instruction={props.moduleInstruction}
        content={props.moduleMomentContent}
        onReady={() => setMomentReady(true)}
      />

      {momentReady && (
        <>
          {props.sections.map((section) => (
            <section
              key={section.title}
              className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6"
            >
              <h2 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">
                {section.body.map((p) => (
                  <p key={p} className="text-[var(--texto-secundario)] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-[var(--radius)] border border-[var(--surface-border)] bg-[var(--surface)] p-6">
            <h2 className="text-2xl text-[var(--color-crema)]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              Cierre
            </h2>
            <p className="mt-3 text-[var(--texto-secundario)] leading-relaxed">{props.takeaway}</p>
          </section>

          {props.quiz ? (
            <MiniQuiz title={props.quiz.title} quizId={props.quiz.quizId} questions={props.quiz.questions} />
          ) : null}

          {props.momento3Question ? (
            <Momento3
              courseId="navegar-con-criterio"
              moduleId={props.moduleId}
              moduleTitle={props.moduleTitle}
              question={props.momento3Question}
              nextHref="/curso"
            />
          ) : null}
        </>
      )}
    </main>
  );
}
