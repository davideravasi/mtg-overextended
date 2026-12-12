import { buildPiles } from "@/lib/deck-piles";
import { cardMana } from "@/lib/card-mana";
import { cardTypes, decks } from "@/lib/format-data";

test("every deck card has a type", () => {
  for (const deck of decks) for (const [, name] of [...deck.main, ...deck.side]) expect(cardTypes[name], name).toBeDefined();
});

test("every nonland in the mobile decklists has mana data", () => {
  for (const deck of decks) {
    for (const [, name] of [...deck.main, ...deck.side]) {
      if (cardTypes[name] !== "Lands") expect(cardMana[name], name).toBeDefined();
    }
  }
});

test("piles hold at most four cards and keep every copy", () => {
  for (const deck of decks) {
    for (const list of [deck.main, deck.side]) {
      const groups = buildPiles(list);
      const cards = groups.flatMap((g) => g.piles.flat());
      expect(cards.length).toBe(list.reduce((t, [n]) => t + n, 0));
      for (const [n, name] of list) expect(cards.filter((c) => c === name).length).toBe(n);
      for (const g of groups) for (const pile of g.piles) expect(pile.length).toBeLessThanOrEqual(4);
    }
  }
});

test("21 Mountains become five full piles and one single", () => {
  const lands = buildPiles([[21, "Mountain"]])[0]!;
  expect(lands.piles.map((p) => p.length)).toEqual([4, 4, 4, 4, 4, 1]);
});

test("a remainder shares a pile with the next card of the same type", () => {
  const [group] = buildPiles([[3, "Smother"], [2, "Counterspell"]]);
  expect(group!.piles).toEqual([["Smother", "Smother", "Smother", "Counterspell"], ["Counterspell"]]);
});

test("cards of different types never share a pile", () => {
  const groups = buildPiles([[3, "Psychatog"], [3, "Island"]]);
  expect(groups.map((g) => g.type)).toEqual(["Creatures", "Lands"]);
});
