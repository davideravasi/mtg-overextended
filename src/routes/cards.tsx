import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Link2,
  List,
  Search,
  X,
} from "lucide-react";
import { CardResult } from "@/components/library-card";
import { ActiveFilters, AdvancedFilters, QuickFilters } from "@/components/library-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  librarySearch,
  pageSize,
  prepareLibrary,
  searchCards,
  searchKey,
  sortLabels,
  type CardExport,
  type Filters,
} from "@/lib/card-library";
import { bannedCards } from "@/lib/format-data";
import { siteOrigin, socialCoverUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import libraryUrl from "@/data/card-library.json?url";

const title = "Card Library — Overextended MTG";
const description =
  "Search every legal Magic card in Overextended by name, Oracle text, color, type, set and more. See the original artwork and which sets make each card legal.";

export const Route = createFileRoute("/cards")({
  validateSearch: librarySearch,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteOrigin + "/cards" },
      { property: "og:image", content: socialCoverUrl },
      { name: "twitter:image", content: socialCoverUrl },
    ],
    links: [{ rel: "canonical", href: siteOrigin + "/cards" }],
  }),
  component: CardLibrary,
});

function CopySearch() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timeout = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timeout);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Copied!");
    } catch {
      setStatus("Copy the address bar link");
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex cursor-pointer items-center justify-end gap-1.5 text-right text-sm text-primary hover:underline"
      aria-live="polite"
    >
      <Link2 className="size-4 shrink-0" aria-hidden />
      {status || "Copy link"}
    </button>
  );
}

function PagePicker({
  page,
  pages,
  go,
}: {
  page: number;
  pages: number;
  go: (page: number) => void;
}) {
  if (pages < 2) return null;
  return (
    <nav aria-label="Card pages" className="flex items-center justify-center gap-1">
      <Button
        size="icon"
        variant="ghost"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => go(page - 1)}
      >
        <ChevronLeft />
      </Button>
      <select
        className="h-9 cursor-pointer rounded-md border border-border bg-background px-2 text-sm"
        aria-label="Page"
        value={page}
        onChange={(e) => go(Number(e.target.value))}
      >
        {Array.from({ length: pages }, (_, i) => (
          <option key={i + 1} value={i + 1}>
            {i + 1} / {pages}
          </option>
        ))}
      </select>
      <Button
        size="icon"
        variant="ghost"
        aria-label="Next page"
        disabled={page === pages}
        onClick={() => go(page + 1)}
      >
        <ChevronRight />
      </Button>
    </nav>
  );
}

function CardLibrary() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(filters.q ?? "");
  useEffect(() => setQuery(filters.q ?? ""), [filters.q]);

  const {
    data: library,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["card-library", libraryUrl],
    queryFn: async ({ signal }) => {
      const response = await fetch(libraryUrl, { signal });
      if (!response.ok) throw new Error("Could not load the card library");
      return prepareLibrary((await response.json()) as CardExport);
    },
    staleTime: Infinity,
    retry: 1,
    structuralSharing: false,
  });

  const cards = useMemo(
    () => (library ? searchCards(library.cards, filters) : []),
    [library, filters],
  );
  const pages = Math.ceil(cards.length / pageSize);
  const page = Math.min(filters.page ?? 1, Math.max(1, pages));
  const visible = cards.slice((page - 1) * pageSize, page * pageSize);
  const banned =
    filters.q && bannedCards.find((name) => searchKey(name) === searchKey(filters.q ?? ""));
  const list = filters.view === "list";

  function update(next: Filters, replace = false) {
    void navigate({ search: next, replace, resetScroll: false });
  }
  function apply(next: Filters) {
    update({ ...next, page: undefined });
  }
  function change(patch: Filters) {
    apply({ ...filters, ...patch });
  }
  function clear() {
    apply({ view: filters.view, sort: filters.sort });
  }
  function search(q: string) {
    setQuery(q);
    update({ ...filters, q: q || undefined, page: undefined }, true);
  }
  function go(next: number) {
    update({ ...filters, page: next === 1 ? undefined : next });
    results.current?.scrollIntoView({ block: "start" });
  }
  const pager = <PagePicker page={page} pages={pages} go={go} />;

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-3 py-6 text-foreground sm:px-5 sm:py-12">
      <div className="mb-5 flex items-center justify-between gap-4 sm:mb-8">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to the format
        </Link>
        <CopySearch />
      </div>
      <h1 className="font-display text-4xl sm:text-5xl">Card Library</h1>
      <p className="mt-2 text-sm text-muted-foreground sm:text-base">
        Select a card to see its Oracle text and which sets make it legal.
      </p>
      <section
        aria-label="Search cards"
        className="mt-5 space-y-3 rounded-lg border border-border bg-card p-2.5 sm:p-4"
      >
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              ref={input}
              aria-label="Search card names and Oracle text"
              type="text"
              inputMode="search"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={120}
              placeholder="Name or Oracle text"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") search("");
              }}
              className={cn(
                "h-11 bg-background pl-9 shadow-none placeholder:text-sm md:text-base md:placeholder:text-base",
                query && "pr-10",
              )}
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Clear search"
                onClick={() => {
                  search("");
                  input.current?.focus();
                }}
                className="absolute top-1 right-1"
              >
                <X />
              </Button>
            )}
          </div>
          <AdvancedFilters library={library} filters={filters} apply={apply} />
        </div>
        <QuickFilters filters={filters} change={change} />
        <ActiveFilters
          filters={filters}
          change={change}
          clear={() => apply({ q: filters.q, view: filters.view, sort: filters.sort })}
        />
      </section>
      {banned && (
        <p className="mt-4 text-sm">
          <strong>{banned}</strong> is on the{" "}
          <Link to="/" hash="banlist" className="text-primary underline underline-offset-4">
            Overextended banlist
          </Link>
          .
        </p>
      )}
      <div ref={results} className="scroll-mt-24 md:scroll-mt-16">
        <div className="my-4 flex flex-wrap items-center justify-between gap-x-1 gap-y-2 sm:my-5">
          <p role="status" className="text-sm sm:text-base">
            {library ? (
              <>
                <strong>{cards.length.toLocaleString("en-US")}</strong>{" "}
                {cards.length === 1 ? "card" : "cards"}
              </>
            ) : isError ? (
              "Library unavailable"
            ) : (
              "Loading cards…"
            )}
          </p>
          {pages > 1 && <div className="order-last w-full md:order-none md:w-auto">{pager}</div>}
          <div className="flex items-center gap-1 sm:gap-3">
            <select
              aria-label="Sort cards"
              className="h-9 w-28 cursor-pointer rounded-md border border-input bg-background px-1 text-sm sm:w-auto sm:px-2"
              value={filters.sort === "name" && !filters.q ? "" : (filters.sort ?? "")}
              onChange={(e) => change({ sort: (e.target.value as Filters["sort"]) || undefined })}
            >
              <option value="">{filters.q ? "Best match" : sortLabels.name}</option>
              {Object.entries(sortLabels).map(
                ([key, label]) =>
                  (key !== "name" || filters.q) && (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ),
              )}
            </select>
            <div className="flex rounded-md border border-input">
              {(
                [
                  ["Gallery", LayoutGrid],
                  ["List", List],
                ] as const
              ).map(([label, Icon]) => (
                <Button
                  key={label}
                  aria-label={label + " view"}
                  title={label + " view"}
                  size="icon"
                  variant="ghost"
                  aria-pressed={label === "List" ? list : !list}
                  className="size-[34px] rounded-sm text-muted-foreground aria-pressed:bg-accent aria-pressed:text-primary"
                  onClick={() =>
                    update({ ...filters, view: label === "List" ? "list" : undefined })
                  }
                >
                  <Icon />
                </Button>
              ))}
            </div>
          </div>
        </div>

        {isError ? (
          <div className="py-12 text-center">
            <p className="mb-4">
              The card library couldn’t load. Check your connection and try again.
            </p>
            <Button onClick={() => void refetch()}>Try again</Button>
          </div>
        ) : library && !cards.length ? (
          <div className="py-12 text-center">
            <p className="mb-4">No legal cards match this search.</p>
            <Button onClick={clear}>Clear search and filters</Button>
          </div>
        ) : (
          <div
            className={
              list
                ? "grid gap-1.5"
                : "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6"
            }
          >
            {library
              ? visible.map((card) => (
                  <CardResult key={card.id} card={card} setNames={library.setNames} list={list} />
                ))
              : Array.from({ length: 12 }, (_, i) => (
                  <div
                    key={i}
                    aria-hidden
                    className={cn(
                      "rounded-md bg-muted motion-safe:animate-pulse",
                      list ? "h-14" : "aspect-[488/680]",
                    )}
                  />
                ))}
          </div>
        )}
        {pages > 1 && <div className="mt-6">{pager}</div>}
      </div>
    </main>
  );
}
