import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cardArt, cardLink } from "@/lib/card-images";
import { cardMana } from "@/lib/card-mana";
import { cardTotal, groupByCardType } from "@/lib/deck-piles";
import type { Deck } from "@/lib/format-data";

function searchKey(text: string) {
  return text.toLowerCase().replace(/['’]/g, "").trim();
}

export function MobileDecklist({ deck }: { deck: Deck }) {
  const [query, setQuery] = useState("");
  const term = searchKey(query);
  const matches = ([, name]: [number, string]) => searchKey(name).includes(term);
  const main = deck.main.filter(matches);
  const side = deck.side.filter(matches);

  return (
    <div className="mobile-decklist space-y-4 bg-background p-3.5 text-foreground">
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Find in this deck"
          placeholder="Find in this deck"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-11 rounded-xl border-0 bg-secondary pl-9"
        />
      </div>
      {main.length > 0 && <CardRows list={main} />}
      {side.length > 0 && <CardRows list={side} sideboard />}
      {!main.length && !side.length && <p role="status">No matching cards in this deck.</p>}
    </div>
  );
}

function CardRows({ list, sideboard = false }: { list: Deck["main"]; sideboard?: boolean }) {
  return (
    <section aria-label={sideboard ? "Sideboard" : "Main deck"} className="space-y-4">
      {sideboard ? (
        <h3 className="border-t border-muted-foreground/30 pt-4 font-display text-lg text-primary">
          Sideboard {cardTotal(list)}
        </h3>
      ) : (
        <h3 className="sr-only">Main deck {cardTotal(list)}</h3>
      )}
      {groupByCardType(list).map(({ type, entries }) => {
        entries.sort(([, a], [, b]) => {
          const difference = (cardMana[a]?.value ?? 0) - (cardMana[b]?.value ?? 0);
          return difference || a.localeCompare(b, "en");
        });
        return (
          <div key={type}>
            <h4 className="mb-1.5 font-bold text-muted-foreground">
              {type} <span className="ml-1">{cardTotal(entries)}</span>
            </h4>
            <ul className="space-y-1">
              {entries.map(([quantity, name]) => (
                <li key={name}>
                  <a
                    href={cardLink(name)}
                    target="_blank"
                    rel="noreferrer"
                    className="relative isolate flex min-h-11 items-center gap-2 overflow-hidden rounded-xl bg-secondary px-2.5 py-2 leading-tight font-bold focus-visible:outline-2 focus-visible:outline-ring active:bg-primary/20"
                  >
                    <img src={cardArt(name)} alt="" loading="lazy" className="deck-tile-art" />
                    <span className="w-5 shrink-0 text-right">{quantity}</span>
                    <span className="min-w-0 flex-1 wrap-anywhere text-shadow-sm text-shadow-background">
                      {name}
                    </span>
                    <ManaCost name={name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

function ManaCost({ name }: { name: string }) {
  const symbols = cardMana[name]?.symbols;
  if (!symbols?.length) return null;

  return (
    <span className="flex shrink-0 items-center gap-0.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.9)]">
      {symbols.map((symbol, index) =>
        symbol === "//" ? (
          <span key={index} className="text-xs">
            //
          </span>
        ) : (
          <img
            key={index}
            className="size-[0.9375rem]"
            src={`https://svgs.scryfall.io/card-symbols/${symbol.replace("/", "")}.svg`}
            alt={`{${symbol}}`}
            loading="lazy"
          />
        ),
      )}
    </span>
  );
}
