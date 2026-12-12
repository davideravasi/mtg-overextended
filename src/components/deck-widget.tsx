import { DeckCover } from "@/components/deck-cover";
import { DeckGroups } from "@/components/deck-groups";
import { MobileDecklist } from "@/components/mobile-decklist";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Check, Copy, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cardImages, cardLink } from "@/lib/card-images";
import { buildPiles, cardTotal } from "@/lib/deck-piles";
import { decks, type Deck } from "@/lib/format-data";

const cardImage = (name: string) => cardImages[name] ?? "";

const externalLink = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
const markdownLink = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Renders deck copy, turning [label](url) markers into links so the URL itself stays hidden. */
function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(markdownLink)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <a key={start} className={externalLink} href={match[2]} target="_blank" rel="noreferrer">
        {match[1]}
      </a>,
    );
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function formatDecklist(deck: Deck) {
  const formatSection = (label: string, list: [number, string][]) =>
    `${label} (${cardTotal(list)})\n${list.map(([quantity, name]) => `${quantity} ${name}`).join("\n")}`;

  return `${deck.name}\n${deck.archetype} · ${deck.colors}\n\n${formatSection("Main deck", deck.main)}\n\n${formatSection("Sideboard", deck.side)}`;
}

type DeckWidgetProps = {
  /** Deck selected by the URL; falls back to the first deck when missing or unknown. */
  deck?: Deck | undefined;
  /** Called when the visitor picks another deck, so the route can put it in the URL. */
  onSelect?: (deck: Deck) => void;
};

export function DeckWidget({ deck: selectedDeck, onSelect }: DeckWidgetProps) {
  const isMobile = useIsMobile();
  const firstDeck: Deck = decks[0] ?? { name: "", category: "classic", archetype: "", colors: "", main: [], side: [] };
  const [selectedName, setSelectedName] = useState(firstDeck.name);
  const [view, setView] = useState<"visual" | "list">("visual");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const deck = selectedDeck ?? decks.find((item) => item.name === selectedName) ?? firstDeck;

  function selectDeck(nextDeck: Deck) {
    setSelectedName(nextDeck.name);
    onSelect?.(nextDeck);
    setCopyState("idle");
  }

  async function copyDecklist() {
    try {
      await navigator.clipboard.writeText(formatDecklist(deck));
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div>
      <DeckGroups heading="h2" gridClassName="gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(item) => {
          const selected = item.name === deck.name;
          return (
            <Button variant="ghost"
              key={item.name}
              type="button"
              aria-pressed={selected}
              onClick={() => selectDeck(item)}
              className={`deck-tile h-auto justify-start whitespace-normal rounded-sm border px-5 py-4 text-left transition-colors block ${
                selected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/60 hover:bg-primary/5"
              }`}
            >
              <DeckCover deck={item} tile loading="lazy" />
              <span className="block font-display text-xl text-primary">{item.name}</span>
              <span className="mt-1 block text-xs tracking-widest text-muted-foreground">
                {item.archetype.toUpperCase()} · {item.colors}
              </span>
            </Button>
          );
        }}
      </DeckGroups>

      <article className="mt-8 overflow-hidden rounded-sm border border-border bg-card shadow-card">
        <header className="border-b border-border bg-secondary/25 p-5 sm:p-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <DeckCover
              deck={deck}
              className="w-24 shrink-0 rounded-[4.5%] shadow-card sm:w-28"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs tracking-[0.3em] text-muted-foreground">
                {deck.archetype.toUpperCase()} · {deck.colors}
              </p>
              <h2 className="mt-1 font-display text-3xl text-foreground sm:text-4xl">{deck.name}</h2>
              <p className="mt-2 text-muted-foreground">
                {cardTotal(deck.main)} main deck · {cardTotal(deck.side)} sideboard
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="flex rounded-sm border border-border p-1" aria-label="Decklist view">
                <Button variant={view === "visual" ? "default" : "ghost"}
                  type="button"
                  aria-pressed={view === "visual"}
                  onClick={() => setView("visual")}
                  className={`flex items-center gap-2 rounded-sm px-3 py-2 text-sm ${
                    view === "visual" ? "bg-action text-action-foreground" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" /> Visual
                </Button>
                <Button variant={view === "list" ? "default" : "ghost"}
                  type="button"
                  aria-pressed={view === "list"}
                  onClick={() => setView("list")}
                  className={`flex items-center gap-2 rounded-sm px-3 py-2 text-sm ${
                    view === "list" ? "bg-action text-action-foreground" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <List className="h-4 w-4" aria-hidden="true" /> List
                </Button>
              </div>
              <Button variant="ghost"
                type="button"
                onClick={copyDecklist}
                className="flex items-center gap-2 rounded-sm border border-primary/50 px-4 py-2 text-sm text-primary hover:bg-primary/10"
              >
                {copyState === "copied" ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copyState === "copied" ? "Copied" : "Copy decklist"}
              </Button>
            </div>
          </div>
          {deck.description && (
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              {deck.description.split("\n\n").map((paragraph, index) => (
                <p key={index}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          )}
          <p className="sr-only" aria-live="polite">
            {copyState === "copied" ? `${deck.name} copied to clipboard.` : copyState === "error" ? "The decklist could not be copied." : ""}
          </p>
          {copyState === "error" && (
            <p className="mt-4 text-sm text-destructive">Your browser blocked clipboard access. Switch to List view to select the decklist manually.</p>
          )}
        </header>

        {view === "visual" && isMobile && <MobileDecklist key={deck.name} deck={deck} />}
        {view === "visual" && !isMobile && (
          <div className="bg-background/35 p-7 max-[768px]:hidden">
            <DeckSection label="Main deck" list={deck.main} />
            <div className="mt-12 border-t border-border pt-8">
              <DeckSection label="Sideboard" list={deck.side} />
            </div>
          </div>
        )}
        {view === "list" && (
          <div className="grid gap-10 p-5 sm:p-7 md:grid-cols-2">
            <TextDeckSection label="Main deck" list={deck.main} />
            <TextDeckSection label="Sideboard" list={deck.side} />
          </div>
        )}
      </article>
    </div>
  );
}

type SectionProps = {
  label: string;
  list: [number, string][];
};

function DeckSection({ label, list }: SectionProps) {
  const groups = buildPiles(list);
  return (
    <section aria-label={label}>
      <h3 className="mb-6 font-display text-sm tracking-[0.25em] text-primary">
        {label.toUpperCase()} <span className="text-muted-foreground">({cardTotal(list)})</span>
      </h3>
      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.type}>
            <p className="mb-3 text-xs tracking-widest text-muted-foreground">
              {group.type.toUpperCase()} ({group.count})
            </p>
            <div className="grid grid-cols-4 gap-x-3 gap-y-6 lg:grid-cols-5 xl:grid-cols-6">
              {group.piles.map((pile, pileIndex) => (
                <div key={pileIndex} className="deck-stack" style={{ "--copies": pile.length } as CSSProperties}>
                  {pile.map((name, copy) => (
                    <a
                      key={copy}
                      href={cardLink(name)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${name} — view on Scryfall`}
                      className="deck-stack-card"
                      style={{ "--copy": copy } as CSSProperties}
                    >
                      <img src={cardImage(name)} alt="" loading="lazy" className="h-full w-full rounded-[4.5%] object-cover shadow-card" />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TextDeckSection({ label, list }: SectionProps) {
  return (
    <section aria-label={label}>
      <h3 className="mb-4 border-b border-border pb-3 font-display text-sm tracking-[0.25em] text-primary">
        {label.toUpperCase()} <span className="text-muted-foreground">({cardTotal(list)})</span>
      </h3>
      <ul className="space-y-1 text-lg">
        {list.map(([quantity, name]) => (
          <li key={name}>
            <a
              href={cardLink(name)}
              target="_blank"
              rel="noreferrer"
              className="flex gap-3 rounded-sm px-2 py-1 hover:bg-primary/5 hover:text-primary"
            >
              <span className="w-6 shrink-0 text-right text-muted-foreground">{quantity}</span>
              <span>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
