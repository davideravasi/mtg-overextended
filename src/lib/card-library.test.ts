import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { defaultParseSearch, defaultStringifySearch } from "@tanstack/react-router";
import { bannedCards, cardPoolSets, decks } from "./format-data";
import { cardLink, printingImage } from "./card-images";
import {
  librarySearch,
  prepareLibrary,
  searchCards,
  toggleColor,
  type CardExport,
  type Filters,
} from "./card-library";

const snapshot: CardExport = JSON.parse(readFileSync("src/data/card-library.json", "utf8"));
const { cards } = prepareLibrary(snapshot);
const names = (filters: Filters) => searchCards(cards, filters).map((card) => card.name);

describe("Overextended card pool", () => {
  it("covers every eligible set once per card and applies the current banlist", () => {
    const available = new Set(names({}));
    expect(snapshot.cards.length).toBe(7657);
    expect(available.size).toBe(snapshot.cards.length - bannedCards.length);
    expect(bannedCards.filter((name) => available.has(name))).toEqual([]);
    expect(
      snapshot.cards.every((c) => snapshot.setNames[c.first] && c.id && Object.keys(c.sets).length),
    ).toBe(true);
    expect(new Set(snapshot.cards.flatMap((c) => Object.keys(c.sets)))).toEqual(
      new Set(cardPoolSets.map((s) => s.code)),
    );
    const deckCards = new Set(decks.flatMap((d) => [...d.main, ...d.side].map(([, name]) => name)));
    expect([...deckCards].filter((name) => !available.has(name))).toEqual([]);
  });

  it("uses the original art and link even when eligibility comes from a later set", () => {
    const [card] = searchCards(cards, { q: "Counterspell", set: ["tmp"], rarity: ["common"] });
    expect(card).toMatchObject({ name: "Counterspell", first: "lea", rarity: "uncommon" });
    expect(printingImage(card!.id)).toContain(card!.id);
    expect(cardLink(card!.name, card!.id)).toBe("https://scryfall.com/card/" + card!.id);
    expect(names({ q: "Counterspell", set: ["tmp"], rarity: ["uncommon"] })).not.toContain(
      "Counterspell",
    );
  });

  it("includes timeshifted printings in Time Spiral and matches rarity within one printing", () => {
    expect(names({ q: "Tormods Crypt", set: ["tsp"], rarity: ["special"] })).toContain(
      "Tormod's Crypt",
    );
    expect(names({ q: "Auratog", set: ["tsb"], rarity: ["rare"] })).not.toContain("Auratog");
  });
});

describe("Card Library search", () => {
  it("uses Tribal for type lines and accepts existing Kindred links", () => {
    const filters = librarySearch.parse({ type: ["Kindred"] });
    expect(filters.type).toEqual(["Tribal"]);
    const results = searchCards(cards, filters);
    expect(results).toHaveLength(50);
    expect(results.find((card) => card.name === "Bitterblossom")?.type).toBe(
      "Tribal Enchantment — Faerie",
    );
    expect(results).toEqual(searchCards(cards, { type: ["Tribal"] }));
  });

  it("finds names, split cards and rules text from both faces", () => {
    expect(names({ q: "fire / ice" })[0]).toBe("Fire // Ice");
    expect(names({ q: "Tap target permanent", color: "UR", exact: true })).toContain("Fire // Ice");
    expect(names({ q: "divided as you choose" })).toContain("Fire // Ice");
    expect(names({ q: "counter target spell", cost: "uu", type: ["Instant"] })).toContain(
      "Counterspell",
    );
    expect(names({ cost: "{U}{U}", q: "counterspell" })[0]).toBe("Counterspell");
    expect(names({ q: "Tarmogoyf", type: ["Land"] })).toEqual([]);
  });
  it("supports exact and inclusive colors and colorless cards", () => {
    expect(toggleColor("C", "R")).toBe("R");
    expect(toggleColor("UR", "C")).toBe("C");
    expect(toggleColor("U", "U")).toBeUndefined();
    expect(names({ color: "U" })).toContain("Fire // Ice");
    expect(names({ color: "U", exact: true })).not.toContain("Fire // Ice");
    expect(names({ color: "C", cost: "0", mv: "0", type: ["Artifact"] })).toContain(
      "Tormod's Crypt",
    );
  });
  it("supports creature stats, variable values, keywords and reserved cards", () => {
    expect(names({ power: "*", toughness: "1+*", subtype: ["Lhurgoyf"], mv: "2" })).toContain(
      "Tarmogoyf",
    );
    expect(names({ power: "0", powerOp: "gte" })).not.toContain("Tarmogoyf");
    expect(
      names({
        mv: "3",
        mvOp: "lte",
        power: "3",
        powerOp: "gte",
        toughness: "1",
        keyword: ["Flying"],
        supertype: ["Legendary"],
      }),
    ).toContain("Vendilion Clique");
    expect(names({ set: ["tmp"], reserved: true, type: ["Instant"] })).toContain("Intuition");
    expect(names({ reserved: true })).not.toContain("Counterspell");
  });
  it("keeps sort order independent and round trips a shared search", () => {
    const filters: Filters = {
      color: "U",
      exact: true,
      mv: "0",
      mvOp: "gte",
      type: ["Instant", "Sorcery"],
      sort: "high",
      page: 3,
      view: "list",
    };
    expect(librarySearch.parse(defaultParseSearch(defaultStringifySearch(filters)))).toEqual(
      filters,
    );
    const sorted = searchCards(cards, filters);
    expect(sorted.length).toBeGreaterThan(50);
    expect(sorted.every((card, i) => !i || card.mv <= sorted[i - 1]!.mv)).toBe(true);
    expect(names({ sort: "reverse" })).toEqual(names({}).reverse());
    expect(librarySearch.parse({ type: "bad", page: -3, q: "Tarmogoyf", mvOp: "?" })).toEqual({
      q: "Tarmogoyf",
    });
  });
});
