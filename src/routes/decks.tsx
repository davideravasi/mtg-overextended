import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";
import { DeckWidget } from "@/components/deck-widget";
import { decks, deckSlug, findDeckBySlug } from "@/lib/format-data";
import socialPreview from "@/assets/overextended-social-preview-logo-right.jpg.asset.json";

export const Route = createFileRoute("/decks")({
  // An unknown or missing value simply falls back to the first deck.
  validateSearch: z.object({ deck: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Example Decklists — Overextended MTG" },
      {
        name: "description",
        content: "Explore example Overextended decklists with visual card stacks, complete main decks, 15-card sideboards, and copyable text lists.",
      },
      { property: "og:title", content: "Example Decklists — Overextended MTG" },
      {
        property: "og:description",
        content: `Browse ${decks.map((deck) => deck.name).join(", ")} in visual or text decklist views.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `https://overextended-deck-compass.lovable.app${socialPreview.url}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Overextended Forest Halo logo with the format introduction, Tempest 1997 through Eventide 2008." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `https://overextended-deck-compass.lovable.app${socialPreview.url}` },
      { name: "twitter:image:alt", content: "Overextended Forest Halo logo with the format introduction, Tempest 1997 through Eventide 2008." },
    ],
  }),
  component: DecksPage,
});

const ext = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function DecksPage() {
  const search = useSearch({ from: "/decks" });
  const navigate = useNavigate({ from: "/decks" });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to the format
        </Link>
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs tracking-[0.35em] text-muted-foreground">GET INSPIRED</p>
          <h1 className="font-display text-4xl text-foreground sm:text-5xl">Example Decklists</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Starting points for exploring Overextended. Browse the main decks and sideboards below.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            For more ideas, browse the historic Extended metagames on MTGTop8:{" "}
            <a className={ext} href="https://mtgtop8.com/format?f=EX&meta=7&a=" target="_blank" rel="noreferrer">Tempest to Kamigawa</a>{" "}
            and <a className={ext} href="https://mtgtop8.com/format?f=EX&meta=23&a=" target="_blank" rel="noreferrer">Invasion to Lorwyn</a>.
          </p>
        </div>
        <DeckWidget
          deck={findDeckBySlug(search.deck)}
          onSelect={(deck) => navigate({ to: "/decks", resetScroll: false, search: { deck: deckSlug(deck.name) } })}
        />
      </main>
    </div>
  );
}
