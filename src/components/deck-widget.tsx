import { DeckCover } from "@/components/deck-cover";
import { MobileDecklist } from "@/components/mobile-decklist";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Check, Copy, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cardImages, cardLink } from "@/lib/card-images";
import { buildPiles, cardTotal, formatDecklist } from "@/lib/deck-piles";
import type { Deck } from "@/lib/format-data";

const cardImage = (name: string) => cardImages[name] ?? "";

const externalLink =
  "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";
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

export function DeckWidget({ deck }: { deck: Deck }) {
  const isMobile = useIsMobile();
  const [view, setView] = useState<"visual" | "list">("visual");

  return (
    <article
      aria-labelledby="deck-title"
      className="overflow-hidden rounded-sm border border-border bg-card shadow-card"
    >
      <header className="border-b border-border bg-secondary/25 p-4 sm:p-7">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:gap-6 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
          <DeckCover
            deck={deck}
            className="aspect-[488/680] w-16 rounded-[4.5%] shadow-card sm:w-24 lg:w-28"
          />
          <div>
            <p className="text-xs tracking-[0.3em] text-muted-foreground">
              {deck.archetype.toUpperCase()} · {deck.colors}
            </p>
            <h1
              id="deck-title"
              className="mt-1 font-display text-2xl leading-tight text-foreground sm:text-4xl"
            >
              {deck.name}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {cardTotal(deck.main)} main deck · {cardTotal(deck.side)} sideboard
            </p>
          </div>
          <div className="col-span-2 flex flex-wrap items-center gap-2 lg:col-span-1">
            <div
              className="flex rounded-sm border border-border p-1"
              role="group"
              aria-label="Decklist view"
            >
              <Button
                variant={view === "visual" ? "default" : "ghost"}
                type="button"
                aria-pressed={view === "visual"}
                onClick={() => setView("visual")}
                className="rounded-sm px-2 sm:px-3"
              >
                <LayoutGrid className="hidden sm:block" aria-hidden /> Visual
              </Button>
              <Button
                variant={view === "list" ? "default" : "ghost"}
                type="button"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className="rounded-sm px-2 sm:px-3"
              >
                <List className="hidden sm:block" aria-hidden /> List
              </Button>
            </div>
            <CopyDecklist key={deck.name} deck={deck} />
          </div>
        </div>
        {deck.description && (
          <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground sm:mt-6">
            {deck.description.split("\n\n").map((paragraph, index) => (
              <p key={index}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        )}
      </header>

      {view === "visual" && isMobile && <MobileDecklist key={deck.name} deck={deck} />}
      {view === "visual" && !isMobile && (
        <div className="hidden bg-background/35 p-7 md:block">
          <DeckSection label="Main deck" list={deck.main} />
          <div className="mt-12 border-t border-border pt-8">
            <DeckSection label="Sideboard" list={deck.side} />
          </div>
        </div>
      )}
      {view === "list" && (
        <div className="grid grid-cols-1 gap-10 p-4 sm:p-7 md:grid-cols-2">
          <TextDeckSection label="Main deck" list={deck.main} />
          <TextDeckSection label="Sideboard" list={deck.side} />
        </div>
      )}
    </article>
  );
}

function CopyDecklist({ deck }: { deck: Deck }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyDecklist() {
    try {
      await navigator.clipboard.writeText(formatDecklist(deck));
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        type="button"
        onClick={copyDecklist}
        className="h-11 rounded-sm border border-primary/50 px-3 text-primary hover:bg-primary/10"
      >
        {copyState === "copied" ? (
          <>
            <Check aria-hidden /> Copied
          </>
        ) : (
          <>
            <Copy aria-hidden />{" "}
            <span>
              Copy<span className="max-[360px]:sr-only"> decklist</span>
            </span>
          </>
        )}
      </Button>
      <p
        role="status"
        className={copyState === "error" ? "w-full text-sm text-destructive" : "sr-only"}
      >
        {copyState === "copied" && `Copied the decklist for ${deck.name}.`}
        {copyState === "error" &&
          "Your browser blocked clipboard access. Switch to List view to select the decklist manually."}
      </p>
    </>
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
      <h2 className="mb-6 font-display text-sm tracking-[0.25em] text-primary">
        {label.toUpperCase()} <span className="text-muted-foreground">({cardTotal(list)})</span>
      </h2>
      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.type}>
            <p className="mb-3 text-xs tracking-widest text-muted-foreground">
              {group.type.toUpperCase()} ({group.count})
            </p>
            <div className="grid grid-cols-4 gap-x-3 gap-y-6 lg:grid-cols-5 xl:grid-cols-6">
              {group.piles.map((pile, pileIndex) => (
                <div
                  key={pileIndex}
                  className="deck-stack"
                  style={{ "--copies": pile.length } as CSSProperties}
                >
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
                      <img
                        src={cardImage(name)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full rounded-[4.5%] object-cover shadow-card"
                      />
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
      <h2 className="mb-4 border-b border-border pb-3 font-display text-sm tracking-[0.25em] text-primary">
        {label.toUpperCase()} <span className="text-muted-foreground">({cardTotal(list)})</span>
      </h2>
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
