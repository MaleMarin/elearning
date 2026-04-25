import { redirect } from "next/navigation";

/** La raíz /curso ya no existe como catálogo; el alumno entra por /cursos. */
export default function CursoRootPage() {
  redirect("/cursos");
}
