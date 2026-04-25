"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, LayoutDashboard, LogOut, Users } from "lucide-react";

const SIDEBAR_BG = "#023661";
const SIDEBAR_WIDTH = 220;

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/cursos", label: "Cursos", icon: BookOpen },
  { href: "/admin/alumnos", label: "Alumnos", icon: Users },
] as const;

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.push("/login");
    router.refresh();
  };

  return (
    <aside
      className="flex-shrink-0 flex flex-col min-h-screen text-white"
      style={{
        width: SIDEBAR_WIDTH,
        background: SIDEBAR_BG,
        fontFamily: "var(--font-ui), var(--font-body), sans-serif",
      }}
      aria-label="Navegación administrador"
    >
      <div className="py-5 px-4 border-b border-white/10 flex flex-col items-start gap-1 shrink-0">
        <Link
          href="/admin"
          className="flex items-center justify-start w-full no-underline hover:opacity-90 transition-opacity"
          aria-label="Admin — Precisar"
        >
          <Image
            src="/logo-precisar.png"
            alt="Precisar"
            width={180}
            height={50}
            className="h-10 w-auto max-w-[180px] object-contain object-left brightness-0 invert opacity-95"
            priority
          />
        </Link>
        <span className="text-xs font-medium text-white/70 tracking-wide mt-1">Panel Precisar</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1" role="navigation">
        {NAV.map((item) => {
          const isActive =
            pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive ? "bg-white/15 text-white border-l-[3px] border-[#DB5227]" : "text-white/90 hover:bg-white/10 border-l-[3px] border-transparent"
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" aria-hidden />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10">
        <Link
          href="/inicio"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/80 hover:bg-white/10 text-sm font-medium mb-2"
        >
          ← Volver al inicio
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-red-200 hover:bg-red-500/20 hover:text-red-100 transition-colors text-sm font-medium"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" aria-hidden />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
