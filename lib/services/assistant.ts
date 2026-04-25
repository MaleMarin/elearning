/**
 * Hilos del asistente en Firestore (Precisar — sin Supabase).
 * Colección: assistant_threads/{threadId} con subcolección messages.
 */

import { FieldValue } from "firebase-admin/firestore";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import type { AssistantMode } from "@/lib/types/database";

const db = () => getFirebaseAdminFirestore();
const THREADS = "assistant_threads";
const MESSAGES = "messages";

export async function getOrCreateThread(
  mode: AssistantMode,
  userId: string,
  options: { cohortId?: string | null; courseId?: string | null } = {}
): Promise<string> {
  const col = db().collection(THREADS);
  const id = `${userId}_${mode}`;
  const ref = col.doc(id);
  const snap = await ref.get();
  if (snap.exists) return id;
  await ref.set({
    user_id: userId,
    mode,
    cohort_id: options.cohortId ?? null,
    course_id: options.courseId ?? null,
    created_at: FieldValue.serverTimestamp(),
  });
  return id;
}

export async function getThreadMessages(threadId: string) {
  const snap = await db()
    .collection(THREADS)
    .doc(threadId)
    .collection(MESSAGES)
    .orderBy("created_at", "asc")
    .get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function addMessage(
  threadId: string,
  role: "user" | "assistant" | "system",
  content: string,
  metadata: Record<string, unknown> = {}
) {
  const ref = await db()
    .collection(THREADS)
    .doc(threadId)
    .collection(MESSAGES)
    .add({
      role,
      content,
      metadata,
      created_at: FieldValue.serverTimestamp(),
    });
  const doc = await ref.get();
  return { id: doc.id, created_at: doc.data()?.created_at };
}
