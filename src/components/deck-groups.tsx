import type { ReactNode } from "react";
import { deckGroups, deckSlug, type Deck } from "@/lib/format-data";

type DeckGroupsProps = {
  heading: "h2" | "h3";
  gridClassName: string;
  children: (deck: Deck) => ReactNode;
};

export function DeckGroups({ heading: Heading, gridClassName, children }: DeckGroupsProps) {
  return (
    <div className="space-y-10">
      {deckGroups.map((group) => (
        <section key={group.id} aria-labelledby={deckSlug(group.title)}>
          <div className="flex items-center gap-2 sm:gap-5">
            <Heading
              id={deckSlug(group.title)}
              className="scroll-mt-28 font-display text-[clamp(1.125rem,5.75vw,1.5rem)] leading-tight text-foreground sm:scroll-mt-20 sm:text-3xl"
            >
              {group.title}
            </Heading>
            <div className="h-px flex-1 bg-border" />
            <span className="shrink-0 text-sm text-muted-foreground">
              {group.decks.length} decks
            </span>
          </div>
          <p className="mt-2 mb-5 max-w-3xl leading-relaxed text-muted-foreground">
            {group.description}
          </p>
          <div className={`grid ${gridClassName}`}>{group.decks.map(children)}</div>
        </section>
      ))}
    </div>
  );
}
