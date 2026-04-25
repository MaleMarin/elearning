"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SidebarProfileCard } from "./SidebarProfileCard";

interface SidebarProps {
  collapsed?: boolean;
}

const SIDEBAR_BG = "#023661";

const NAV_ITEMS: { href: string; label: string; icon: React.ReactNode }[] = [
  {
    href: "/inicio",
    label: "Inicio",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    href: "/cursos",
    label: "Mis cursos",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M4 4.5A2.5 2.5 0 0 1 6.5 7H20" />
        <path d="M6.5 7v10" />
        <path d="M20 7v10" />
      </svg>
    ),
  },
  {
    href: "/perfil",
    label: "Mi perfil",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    href: "/certificado",
    label: "Certificados",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="8" r="7" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
      </svg>
    ),
  },
];

function SidebarItem({
  item,
  collapsed,
  active,
}: {
  item: (typeof NAV_ITEMS)[0];
  collapsed: boolean;
  active: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        display: "flex",
        justifyContent: collapsed ? "center" : "flex-start",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        href={item.href}
        style={{
          width: collapsed ? 44 : "calc(100% - 16px)",
          minHeight: 44,
          borderRadius: "var(--radius-sm, 8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 10,
          padding: collapsed ? 0 : "10px 14px",
          margin: collapsed ? 0 : "2px 8px",
          textDecoration: "none",
          borderLeft: active ? "3px solid #DB5227" : "3px solid transparent",
          background: active ? "var(--surface-hover, rgba(219,82,39,0.15))" : hovered ? "rgba(255,255,255,0.06)" : "transparent",
          transition: "background 0.15s ease",
        }}
        aria-current={active ? "page" : undefined}
      >
        <span style={{ color: active ? "#FFFFFF" : "rgba(255,255,255,0.82)", display: "flex", alignItems: "center", flexShrink: 0 }}>
          {item.icon}
        </span>
        {!collapsed && (
          <span
            style={{
              fontSize: 13,
              fontWeight: active ? 700 : 500,
              color: "#FFFFFF",
              fontFamily: "var(--font-ui), var(--font-body), sans-serif",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {item.label}
          </span>
        )}
      </Link>
      {collapsed && hovered && (
        <div
          style={{
            position: "absolute",
            left: 58,
            top: "50%",
            transform: "translateY(-50%)",
            background: "#023661",
            color: "white",
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 12,
            fontWeight: 600,
            whiteSpace: "nowrap",
            zIndex: 100,
            fontFamily: "var(--font-ui), sans-serif",
            boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
            pointerEvents: "none",
          }}
        >
          {item.label}
        </div>
      )}
    </div>
  );
}

export function Sidebar({ collapsed = true }: SidebarProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<{ id: string; email?: string | null } | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [cohortName, setCohortName] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setUser(data.uid ? { id: data.uid, email: data.email ?? undefined } : null);
        setRole(data.role ?? null);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || role === "admin") return;
    let cancelled = false;
    fetch("/api/enroll/status", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.cohortName) setCohortName(data.cohortName);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [role]);

  const handleSignOut = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    router.push("/login");
    router.refresh();
  };

  return (
    <aside
      aria-label="Navegación principal"
      className="sidebar-neuro"
      style={{
        width: collapsed ? 64 : 200,
        minWidth: collapsed ? 64 : 200,
        background: SIDEBAR_BG,
        boxShadow: "4px 0 18px rgba(0,0,0,0.25)",
        display: "flex",
        flexDirection: "column",
        alignItems: collapsed ? "center" : "flex-start",
        padding: "12px 0",
        gap: 4,
        transition: "width 0.2s ease",
        overflowX: "hidden",
        zIndex: 10,
      }}
    >
      <Link
        href="/inicio"
        aria-label="Precisar Aprende - Inicio"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 10,
          padding: collapsed ? "0 12px" : "0 16px",
          marginBottom: 16,
          textDecoration: "none",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: collapsed ? 36 : 44,
            height: collapsed ? 36 : 44,
            borderRadius: 12,
            background: "rgba(255,255,255,0.14)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontFamily: "var(--font-ui), sans-serif",
            fontWeight: 700,
            fontSize: collapsed ? 12 : 14,
            letterSpacing: "0.04em",
            flexShrink: 0,
          }}
          aria-hidden
        >
          PA
        </div>
      </Link>
      {!collapsed && (
        <div style={{ paddingLeft: 16, marginTop: -10, marginBottom: 12 }}>
          <p
            style={{
              color: "#FFFFFF",
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "1.4rem",
              lineHeight: 1,
            }}
          >
            Precisar Aprende
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontFamily: "var(--font-serif), serif",
              fontSize: "0.75rem",
              marginTop: 2,
            }}
          >
            Aprende con criterio
          </p>
        </div>
      )}
      {!collapsed && cohortName && (
        <span
          style={{
            color: "rgba(255,255,255,0.75)",
            fontSize: 9,
            borderRadius: 20,
            padding: "3px 10px",
            marginBottom: 8,
            marginLeft: 16,
            display: "inline-block",
            maxWidth: "calc(100% - 32px)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          title={cohortName}
        >
          Grupo
        </span>
      )}

      <nav
        className="flex flex-col gap-1 flex-1 px-2 w-full"
        role="navigation"
        aria-label="Menú principal"
        style={{ paddingLeft: collapsed ? 0 : 4, paddingRight: collapsed ? 0 : 4 }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            mounted &&
            (pathname === item.href ||
              (item.href !== "/inicio" && pathname?.startsWith(item.href)));
          return <SidebarItem key={item.href} item={item} collapsed={collapsed} active={!!isActive} />;
        })}

        {role === "facilitador" && (
          <div style={{ marginTop: 12, borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 10, width: "100%" }}>
            <SidebarItem
              key="nav-facilitador"
              item={{
                href: "/facilitador",
                label: "Facilitador",
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
              }}
              collapsed={collapsed}
              active={mounted && pathname?.startsWith("/facilitador")}
            />
          </div>
        )}

        {role === "admin" && (
          <div style={{ marginTop: 12, borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 10, width: "100%" }}>
            {!collapsed && (
              <div style={{ paddingLeft: 12, display: "flex", flexDirection: "column", gap: 6 }}>
                <Link href="/admin" style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>
                  Admin
                </Link>
                <Link href="/admin/cursos" style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>
                  Cursos (admin)
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: 12,
          paddingLeft: collapsed ? 0 : 16,
          paddingRight: collapsed ? 0 : 16,
          paddingBottom: 12,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: collapsed ? "center" : "stretch",
          gap: 8,
        }}
      >
        {!collapsed && <SidebarProfileCard user={user} onSignOut={handleSignOut} showSignOutButton={false} />}
        {user && (
          <button
            type="button"
            onClick={handleSignOut}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: collapsed ? "center" : "center",
              gap: 8,
              padding: collapsed ? 10 : "10px 16px",
              borderRadius: "var(--radius-sm, 8px)",
              border: "none",
              cursor: "pointer",
              background: "rgba(0,0,0,0.2)",
              color: "#fecaca",
              fontFamily: "var(--font-ui), sans-serif",
              fontSize: 13,
              fontWeight: 600,
              width: collapsed ? 44 : "100%",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {!collapsed && "Cerrar sesión"}
          </button>
        )}
      </div>
    </aside>
  );
}
