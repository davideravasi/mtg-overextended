import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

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

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Overextended — MTG Format" },
      { name: "description", content: "An unofficial Magic: The Gathering format with cards from Tempest through Eventide." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Overextended — MTG Format" },
      { property: "og:description", content: "An unofficial Magic: The Gathering format with cards from Tempest through Eventide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anonymous+Pro:ital,wght@0,400;0,700;1,400;1,700&display=swap" },
      { rel: "icon", href: "/favicon.ico?v=vine2", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64" },
      { rel: "icon", href: "/favicon-16.png?v=vine2", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/favicon-32.png?v=vine2", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-48.png?v=vine2", type: "image/png", sizes: "48x48" },
      { rel: "icon", href: "/favicon.png?v=vine2", type: "image/png", sizes: "64x64" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=vine2", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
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

function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-t-4 border-t-action border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-3 py-3 sm:px-5 md:flex-row md:items-center md:justify-between" aria-label="Main navigation">
        <Link to="/" className="text-center font-display text-xl tracking-widest text-foreground sm:text-left">OVEREXTENDED</Link>
        <div className="flex items-center justify-between gap-1 whitespace-nowrap text-xs max-[360px]:text-[11px] sm:justify-center sm:gap-5 sm:text-sm lg:gap-7">
          <Link to="/" hash="format" className="hover:text-primary">Format</Link>
          <Link to="/" hash="sets" className="hover:text-primary">Legal sets</Link>
          <Link to="/" hash="banlist" className="hover:text-primary">Banlist</Link>
          <Link to="/decks" activeProps={{ className: "text-primary" }} className="hover:text-primary">Decks</Link>
          <Link
            to="/cards"
            activeProps={{ className: "text-primary" }}
            className="hover:text-primary"
          >
            Card Library
          </Link>
          <Link to="/faq" activeProps={{ className: "text-primary" }} className="hover:text-primary">FAQ</Link>
        </div>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background px-5 py-10 text-center text-sm text-muted-foreground">
      Overextended is an unofficial fan format, not affiliated with Wizards of the Coast. Card images via Scryfall.
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}
