import { cardTypeOrder, cardTypes, type CardType } from "@/lib/format-data";

export const PILE_SIZE = 4;

export type TypeGroup = { type: CardType | "Other"; count: number; piles: string[][] };

export function cardTotal(list: [number, string][]) {
  return list.reduce((total, [quantity]) => total + quantity, 0);
}

export function groupByCardType(list: [number, string][]) {
  const order: (CardType | "Other")[] = [...cardTypeOrder, "Other"];
  return order
    .map((type) => ({
      type,
      entries: list.filter(([, name]) => (cardTypes[name] ?? "Other") === type),
    }))
    .filter((group) => group.entries.length > 0);
}

/** Pack each type into piles of at most four, in list order. */
export function buildPiles(list: [number, string][]): TypeGroup[] {
  return groupByCardType(list).map(({ type, entries }) => {
    const cards = entries.flatMap(([quantity, name]) =>
      Array.from({ length: quantity }, () => name),
    );
    const piles: string[][] = [];
    for (let i = 0; i < cards.length; i += PILE_SIZE) piles.push(cards.slice(i, i + PILE_SIZE));
    return { type, count: cards.length, piles };
  });
}
