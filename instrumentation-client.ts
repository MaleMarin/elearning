import * as Sentry from "@sentry/nextjs";

/** En local, un SW viejo (p. ej. tras un build con PWA) puede devolver HTML para /_next/static → MIME text/html y 404 en chunks. */
if (process.env.NODE_ENV === "development" && typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  void navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const r of regs) void r.unregister();
  });
}

if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 0.2,
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
