import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { MotionConfig, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { LanguageProvider, useLanguage } from "@/i18n";
import { SiteShell } from "@/components/storefront/shared";
import appCss from "../styles.css?url";
export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#212834" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Cairo:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
});
function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <SiteShell>
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              <Outlet />
            </motion.div>
          </SiteShell>
        </MotionConfig>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
function NotFound() {
  const { t } = useLanguage();
  return (
    <main className="not-found wrap">
      <img src="/brand/logo-blade.webp" alt="DIE DIE" width="160" height="74" />
      <h1>404</h1>
      <h2>{t("notFound")}</h2>
      <div className="actions">
        <Link className="button dark-button" to="/">
          {t("backHome")}
        </Link>
        <Link className="button outline" to="/products">
          {t("products")}
        </Link>
      </div>
    </main>
  );
}
