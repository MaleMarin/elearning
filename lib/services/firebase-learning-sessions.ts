import type { Firestore } from "firebase-admin/firestore";
import { FieldValue, Timestamp } from "firebase-admin/firestore";

export type LearningSessionModo = "individual" | "facilitador" | "pantalla";
export type LearningSessionEstado = "activa" | "completada";

export type RespuestaMomento1 = { anonId: string; respuesta: string };

export interface LearningSessionDoc {
  facilitadorId: string;
  cursoId: string;
  moduloId: string;
  modo: LearningSessionModo;
  participantes: number;
  respuestas_momento1: RespuestaMomento1[];
  estado: LearningSessionEstado;
  fecha: Timestamp;
  notas: string;
}

const COL = "learning_sessions";

function toSession(id: string, data: Record<string, unknown>): LearningSessionDoc & { id: string } {
  const d = data;
  return {
    id,
    facilitadorId: String(d.facilitadorId ?? ""),
    cursoId: String(d.cursoId ?? ""),
    moduloId: String(d.moduloId ?? ""),
    modo: (d.modo as LearningSessionModo) ?? "individual",
    participantes: typeof d.participantes === "number" ? d.participantes : 0,
    respuestas_momento1: Array.isArray(d.respuestas_momento1) ? (d.respuestas_momento1 as RespuestaMomento1[]) : [],
    estado: (d.estado as LearningSessionEstado) ?? "activa",
    fecha: (d.fecha as Timestamp) ?? Timestamp.now(),
    notas: String(d.notas ?? ""),
  };
}

export async function createLearningSession(
  db: Firestore,
  input: {
    facilitadorId: string;
    cursoId: string;
    moduloId: string;
    notas?: string;
  }
): Promise<string> {
  const ref = await db.collection(COL).add({
    facilitadorId: input.facilitadorId,
    cursoId: input.cursoId,
    moduloId: input.moduloId,
    modo: "individual" as LearningSessionModo,
    participantes: 0,
    respuestas_momento1: [],
    estado: "activa" as LearningSessionEstado,
    fecha: FieldValue.serverTimestamp(),
    notas: input.notas ?? "",
  });
  return ref.id;
}

export async function listLearningSessionsForFacilitador(
  db: Firestore,
  facilitadorId: string,
  limit = 30
): Promise<(LearningSessionDoc & { id: string })[]> {
  const snap = await db
    .collection(COL)
    .where("facilitadorId", "==", facilitadorId)
    .orderBy("fecha", "desc")
    .limit(limit)
    .get()
    .catch(async () => {
      return db.collection(COL).where("facilitadorId", "==", facilitadorId).limit(limit).get();
    });
  return snap.docs.map((doc) => toSession(doc.id, doc.data() as Record<string, unknown>));
}

export async function getLearningSession(
  db: Firestore,
  id: string
): Promise<(LearningSessionDoc & { id: string }) | null> {
  const doc = await db.collection(COL).doc(id).get();
  if (!doc.exists) return null;
  return toSession(doc.id, doc.data() as Record<string, unknown>);
}

export async function updateLearningSession(
  db: Firestore,
  id: string,
  patch: Partial<{
    modo: LearningSessionModo;
    estado: LearningSessionEstado;
    participantes: number;
    respuestas_momento1: RespuestaMomento1[];
    notas: string;
  }>
): Promise<void> {
  await db.collection(COL).doc(id).set(patch, { merge: true });
}

export async function appendMomento1Respuesta(
  db: Firestore,
  id: string,
  entry: RespuestaMomento1
): Promise<void> {
  await db
    .collection(COL)
    .doc(id)
    .update({
      respuestas_momento1: FieldValue.arrayUnion(entry),
      participantes: FieldValue.increment(1),
    });
}
