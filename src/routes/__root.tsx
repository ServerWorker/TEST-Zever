import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import logoUrl from "@/assets/zevar-logo.png?url";
import { Header } from "@/components/layout/Header";
import { CursorParticles } from "@/components/CursorParticles";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { RouteTransition } from "@/components/PageTransition";
import { StoreProvider } from "@/store/StoreProvider";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Zevar Gold & Diamonds — Hyderabad" },
      { name: "description", content: "Reflect your Heritage. Heirloom 22K gold & certified diamonds, hand-crafted in Hyderabad." },
      { name: "author", content: "Zevar" },
      { property: "og:title", content: "Zevar Gold & Diamonds" },
      { property: "og:description", content: "Reflect your Heritage. Heirloom 22K gold & certified diamonds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      { rel: "icon", href: logoUrl },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Inter:wght@300;400;500;600;700&family=Great+Vibes&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
  return (
    <StoreProvider>
      <div className="relative min-h-screen bg-background text-foreground">
        <Header />
        <CursorParticles />
        <RouteTransition>
          <div className="pt-16">
            <Outlet />
          </div>
        </RouteTransition>
        <WhatsAppFab />
      </div>
    </StoreProvider>
  );
}
