import type { Metadata } from "next";
import nextDynamic from "next/dynamic";
import { Bebas_Neue, Instrument_Serif, Syne } from "next/font/google";
import "./globals.css";
import { ConditionalLayout } from "@/components/layout/ConditionalLayout";
import { AssistantProvider } from "@/contexts/AssistantContext";
import { TenantProvider } from "@/contexts/TenantContext";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { getTenantFromRequest } from "@/lib/tenant-server";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const AxeDev = nextDynamic(
  () => import("@/components/a11y/AxeDev").then((m) => ({ default: m.AxeDev })),
  { ssr: false }
);

export const dynamic = "force-dynamic";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Precisar — E-learning",
  description: "Plataforma de e-learning Precisar",
  manifest: "/manifest.json",
};

/* Precisar — base editorial oscura (variables ampliadas en app/globals.css). */
const defaultRootVars = `
  --color-base: #0A0C12;
  --color-azul: #023661;
  --color-naranja: #DB5227;
  --color-blanco: #FFFFFF;
  --color-crema: #F5F0E8;
  --neu-bg: #0A0C12;
  --surface: rgba(255,255,255,0.04);
  --surface-border: rgba(255,255,255,0.08);
  --surface-hover: rgba(219,82,39,0.1);
  --primary: #023661;
  --primary-hover: #034a7a;
  --primary-soft: rgba(2,54,97,0.35);
  --accent: #DB5227;
  --success: #22c55e;
  --bg: #0A0C12;
  --surface-soft: rgba(255,255,255,0.04);
  --ink: #F5F0E8;
  --muted: rgba(245,240,232,0.65);
  --line: rgba(255,255,255,0.1);
  --line-subtle: rgba(255,255,255,0.06);
  --sidebar-bg: #023661;
  --cream: #F5F0E8;
  --canvas: #0A0C12;
  --canvas-sidebar: #023661;
  --ink-muted: rgba(245,240,232,0.55);
  --card: rgba(255,255,255,0.04);
`;

const criticalCss = `
  :root {
    ${defaultRootVars}
  }
  html, body, #__next, #main-content, .main-content, main {
    background: var(--bg) !important;
    font-family: var(--font-body) !important;
  }
  html { font-size: 18px; box-sizing: border-box; }
  *, *::before, *::after { box-sizing: inherit; }
  body {
    margin: 0;
    min-height: 100vh;
    font-size: 18px;
    font-weight: 300;
    color: var(--ink);
    background: var(--bg) !important;
    font-family: var(--font-body) !important;
  }
  a { color: inherit; text-decoration: none; }
  .flex { display: flex; }
  .min-h-screen { min-height: 100vh; }
  .flex-1 { flex: 1 1 0%; }
  .min-w-0 { min-width: 0; }
  .w-64 { width: 16rem; flex-shrink: 0; }
  .w-80 { width: 20rem; flex-shrink: 0; }
  .flex-col { flex-direction: column; }
  .border-r { border-right: 1px solid var(--line); }
  .border-l { border-left: 1px solid var(--line); }
  .p-6 { padding: 1.5rem; }
  .p-4 { padding: 1rem; }
  .gap-4 { gap: 1rem; }
  .overflow-y-auto { overflow-y: auto; }
  .card-premium {
    background: rgba(255,255,255,0.04) !important;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.08) !important;
    box-shadow: 8px 8px 24px rgba(0,0,0,0.35);
  }
  .relative { position: relative; }
  .z-10 { z-index: 10; }
  .skip-link {
    position: absolute;
    left: -9999px;
    top: 0.5rem;
    z-index: 100;
    padding: 0.5rem 1rem;
    border-radius: 12px;
    background: var(--primary);
    color: white;
    font-size: 0.875rem;
    font-weight: 600;
    transition: left 0.15s ease;
  }
  .skip-link:focus {
    left: 1rem;
    outline: none;
    box-shadow: 0 0 0 2px #0A0C12, 0 0 0 4px var(--primary);
  }
`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tenant = await getTenantFromRequest();
  const tenantCss =
    tenant?.colorPrimario || tenant?.colorSecundario
      ? `
  :root[data-tenant] {
    --primary: ${tenant.colorPrimario || "#1428d4"};
    --primary-hover: ${tenant.colorSecundario || "#2b4fff"};
    --primary-soft: color-mix(in srgb, ${tenant.colorPrimario || "#1428d4"} 12%, transparent);
  }
`
      : "";

  return (
    <html
      lang="es"
      suppressHydrationWarning
      data-tenant={tenant?.tenantId ?? undefined}
      className={`${bebasNeue.variable} ${instrumentSerif.variable} ${syne.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  var tema = localStorage.getItem('tema') || localStorage.getItem('theme') || 'light';
  if (tema !== 'dark') tema = 'light';
  localStorage.setItem('tema', tema);
  document.documentElement.setAttribute('data-theme', tema);
  if (tema === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
})();
`,
          }}
        />
      </head>
      <body className="min-h-screen text-[var(--ink)] antialiased" style={{ background: "var(--bg)" }}>
        <style dangerouslySetInnerHTML={{ __html: criticalCss + tenantCss }} />
        <a
          href="#main-content"
          className="skip-link"
        >
          Saltar al contenido principal
        </a>
        <TenantProvider initialTenant={tenant}>
        <AccessibilityProvider>
        <ThemeProvider>
          {process.env.NODE_ENV === "development" && <AxeDev />}
          <AssistantProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
          </AssistantProvider>
        </ThemeProvider>
        </AccessibilityProvider>
      </TenantProvider>
      </body>
    </html>
  );
}
