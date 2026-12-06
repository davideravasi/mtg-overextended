import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DeckWidget } from "@/components/deck-widget";

export const Route = createFileRoute("/decks")({
  head: () => ({
    meta: [
      { title: "Example Decklists — Overextended MTG" },
      {
        name: "description",
        content: "Explore example Overextended decklists with visual card stacks, complete 60-card main decks, 15-card sideboards, and copyable text lists.",
      },
      { property: "og:title", content: "Example Decklists — Overextended MTG" },
      {
        property: "og:description",
        content: "Browse Psychatog, Red Deck Wins, and Affinity in visual or text decklist views.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DecksPage,
});

const ext = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function DecksPage() {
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
            Three starting points for exploring Overextended. Every list includes a 60-card main deck and a 15-card sideboard.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            For more ideas, browse the historic Extended metagames on MTGTop8:{" "}
            <a className={ext} href="https://mtgtop8.com/format?f=EX&meta=7&a=" target="_blank" rel="noreferrer">Tempest to Kamigawa</a>{" "}
            and <a className={ext} href="https://mtgtop8.com/format?f=EX&meta=23&a=" target="_blank" rel="noreferrer">Invasion to Lorwyn</a>.
          </p>
        </div>
        <DeckWidget />
      </main>
    </div>
  );
}
