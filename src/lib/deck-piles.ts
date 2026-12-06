import { cardTypeOrder, cardTypes, type CardType } from "@/lib/format-data";

export const PILE_SIZE = 4;

export type TypeGroup = { type: CardType | "Other"; count: number; piles: string[][] };

/** Groups a list by card type, then packs the cards into piles of at most four, in list order. */
export function buildPiles(list: [number, string][]): TypeGroup[] {
  const order: (CardType | "Other")[] = [...cardTypeOrder, "Other"];
  return order
    .map((type) => {
      const cards = list
        .filter(([, name]) => (cardTypes[name] ?? "Other") === type)
        .flatMap(([quantity, name]) => Array.from({ length: quantity }, () => name));
      const piles: string[][] = [];
      for (let i = 0; i < cards.length; i += PILE_SIZE) piles.push(cards.slice(i, i + PILE_SIZE));
      return { type, count: cards.length, piles };
    })
    .filter((group) => group.count > 0);
}
