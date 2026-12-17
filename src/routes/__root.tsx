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
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { discordInviteUrl } from "@/lib/site";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

const defaultTitle = "Overextended MTG Format";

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
      { title: defaultTitle },
      { name: "description", content: "An unofficial Magic: The Gathering format with cards from Tempest through Eventide." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: defaultTitle },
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

const navigation = [
  { label: "Format", to: "/", hash: "format" },
  { label: "Legal sets", to: "/", hash: "sets" },
  { label: "Banlist", to: "/", hash: "banlist" },
  { label: "Decks", to: "/decks" },
  { label: "Card Library", to: "/cards" },
  { label: "Decklist Validator", to: "/validator" },
  { label: "FAQ", to: "/faq" },
] as const;

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const followingLink = useRef(false);

  // The dropdown is portaled outside the header. Close it when the full links appear.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  const links = navigation.map(({ label, ...destination }) => (
    <Link
      key={label}
      {...destination}
      activeOptions={{ includeHash: destination.to === "/" }}
      activeProps={{ className: "text-primary" }}
      className="hover:text-primary"
    >
      {label}
    </Link>
  ));
  const discordLink = (
    <a
      href={discordInviteUrl}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-1 hover:text-primary"
    >
      Discord <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );

  return (
    <header className="sticky top-0 z-30 border-t-4 border-t-action border-b border-border bg-background/95 backdrop-blur">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-5"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="font-display text-xl text-foreground"
          activeOptions={{ exact: true }}
        >
          OVEREXTENDED
        </Link>
        <div className="ml-auto hidden items-center gap-2.5 text-[13px] whitespace-nowrap md:flex min-[53rem]:gap-4 min-[53rem]:text-sm lg:gap-6">
          {links}
          {discordLink}
        </div>
        <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-md border border-border px-3 text-base hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring data-[state=open]:bg-accent md:hidden">
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            Menu
          </DropdownMenuTrigger>
          <DropdownMenuContent
            aria-label="Main navigation"
            align="end"
            sideOffset={8}
            collisionPadding={8}
            onCloseAutoFocus={(event) => {
              // Returning focus to the sticky button interrupts the router's anchor scroll.
              if (followingLink.current) event.preventDefault();
              followingLink.current = false;
            }}
            className="w-56 p-1.5"
          >
            {links.map((link) => (
              <DropdownMenuItem
                key={link.key}
                asChild
                onSelect={() => {
                  followingLink.current = true;
                }}
                className="min-h-11 cursor-pointer px-3 text-base aria-[current=page]:bg-accent"
              >
                {link}
              </DropdownMenuItem>
            ))}
            <DropdownMenuItem asChild className="min-h-11 cursor-pointer px-3 text-base">
              {discordLink}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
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
