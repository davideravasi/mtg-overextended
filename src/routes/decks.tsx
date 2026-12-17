import { createFileRoute, Link, useLocation, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { z } from "zod";
import { DeckCover } from "@/components/deck-cover";
import { DeckGroups } from "@/components/deck-groups";
import { DeckWidget } from "@/components/deck-widget";
import { deckGroups, decks, deckSlug, findDeckBySlug, type Deck } from "@/lib/format-data";
import { siteOrigin, socialCoverMeta } from "@/lib/site";

declare module "@tanstack/react-router" {
  interface HistoryState {
    fromDeckCatalogue?: boolean;
  }
}

// A bare /decks is the catalogue. Old links with unknown slugs still open the first deck.
function selectedDeck(slug: string | undefined) {
  return slug === undefined ? undefined : (findDeckBySlug(slug) ?? decks[0]);
}

export const Route = createFileRoute("/decks")({
  validateSearch: z.object({ deck: z.string().optional() }),
  head: ({ match }) => {
    const deck = selectedDeck(match.search.deck);
    const title = deck
      ? `${deck.name} Decklist for Overextended MTG`
      : "Example Decklists for Overextended MTG";
    const url = `${siteOrigin}/decks${deck ? "?deck=" + deckSlug(deck.name) : ""}`;
    const description = deck
      ? `Explore the ${deck.name} decklist for Overextended, including the main deck, sideboard and card images.`
      : "Explore example Overextended decklists with visual card stacks, complete main decks, 15-card sideboards, and copyable text lists.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: deck
            ? description
            : `Browse ${decks.map((deck) => deck.name).join(", ")} in visual or text decklist views.`,
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        ...socialCoverMeta,
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: DecksPage,
});

const linkStyle =
  "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function DecksPage() {
  const deck = selectedDeck(Route.useSearch().deck);

  if (deck) {
    return (
      <main className="decks-page mx-auto min-h-screen max-w-7xl px-4 pt-4 pb-14 sm:px-5 sm:pt-8">
        <DeckNavigation deck={deck} />
        <DeckWidget deck={deck} />
      </main>
    );
  }

  return (
    <main className="decks-page mx-auto min-h-screen max-w-7xl px-5 py-14 sm:py-20">
      <Link
        to="/"
        className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the format
      </Link>
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 text-xs tracking-[0.35em] text-muted-foreground">GET INSPIRED</p>
        <h1 className="font-display text-4xl text-foreground sm:text-5xl">Example Decklists</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Browse the{" "}
          <a
            className={linkStyle}
            href="https://mtgtop8.com/format?f=EX&meta=7&a="
            target="_blank"
            rel="noreferrer"
          >
            Tempest to Kamigawa
          </a>{" "}
          and{" "}
          <a
            className={linkStyle}
            href="https://mtgtop8.com/format?f=EX&meta=23&a="
            target="_blank"
            rel="noreferrer"
          >
            Invasion to Lorwyn
          </a>{" "}
          metagames on MTGTop8, or jump to{" "}
          <Link className={linkStyle} to="/decks" hash="overextended-brews">
            Overextended Brews
          </Link>{" "}
          to see what happens when the two eras meet.
        </p>
      </div>
      <DeckGroups heading="h2" gridClassName="gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(item) => (
          <Link
            key={item.name}
            to="/decks"
            search={{ deck: deckSlug(item.name) }}
            state={{ fromDeckCatalogue: true }}
            className="deck-tile block rounded-sm border border-border bg-card px-5 py-4 transition-colors hover:border-primary/60 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <DeckCover deck={item} tile loading="lazy" />
            <span className="block font-display text-xl text-primary">{item.name}</span>
            <span className="mt-1 block text-xs tracking-widest text-muted-foreground">
              {item.archetype.toUpperCase()} · {item.colors}
            </span>
          </Link>
        )}
      </DeckGroups>
    </main>
  );
}

function DeckNavigation({ deck }: { deck: Deck }) {
  const router = useRouter();
  const navigate = Route.useNavigate();
  const fromCatalogue = useLocation({ select: (location) => location.state.fromDeckCatalogue });

  return (
    <nav
      aria-label="Deck navigation"
      className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-6"
    >
      <Link
        to="/decks"
        search={{}}
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        onClick={(event) => {
          // Restore the catalogue entry and its exact scroll position, including after switching decks.
          if (!fromCatalogue || !router.history.canGoBack()) return;
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.altKey ||
            event.shiftKey
          )
            return;
          event.preventDefault();
          router.history.back();
        }}
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to decks
      </Link>
      <label className="relative inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-background px-3 text-sm shadow-sm hover:bg-accent focus-within:ring-2 focus-within:ring-ring">
        Switch deck <ChevronDown className="size-4" aria-hidden />
        <select
          className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
          aria-label="Switch deck"
          value={deckSlug(deck.name)}
          onChange={(event) => {
            // Keep one detail entry so the browser's Back gesture also returns to the catalogue.
            void navigate({
              search: { deck: event.currentTarget.value },
              replace: true,
              state: fromCatalogue ? { fromDeckCatalogue: true } : {},
            });
          }}
        >
          {deckGroups.map((group) => (
            <optgroup key={group.id} label={group.title}>
              {group.decks.map((item) => (
                <option key={item.name} value={deckSlug(item.name)}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
    </nav>
  );
}
