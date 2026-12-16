import { describe, expect, it } from "vitest";
import { additionalBans, classicLegacyBannedPieces, classicLegacyLegalPieces, classicLegacyOutsidePool, extendedBanExceptions, faqSections, historicalExtendedBans } from "@/lib/faq-data";
import { bannedCards } from "@/lib/format-data";

describe("FAQ banlist claims", () => {
  it("splits the banlist into 24 historical Extended bans and 8 Overextended decisions", () => {
    expect(historicalExtendedBans).toHaveLength(24);
    expect(additionalBans).toHaveLength(8);
    expect([...historicalExtendedBans, ...additionalBans].sort()).toEqual([...bannedCards].sort());
  });

  it("explains the three Extended bans left legal immediately after the banlist overview", () => {
    const questions = faqSections.find((section) => section.id === "banlist")!.questions;
    const overview = questions.findIndex(({ question }) => question === "How was the banlist created?");
    expect(overview).toBeGreaterThanOrEqual(0);
    const item = questions[overview + 1];
    const answer = JSON.stringify(item.answer);
    expect(extendedBanExceptions).toHaveLength(3);
    for (const card of extendedBanExceptions) expect(item.question).toContain(card);
    for (const card of [...extendedBanExceptions, "Show and Tell", "Counterspell", "Staff of Domination", "Arcanis the Omnipotent"]) {
      expect(answer).toContain(card);
      expect(bannedCards).not.toContain(card);
    }
    for (const card of ["Time Spiral", "Windfall", "Ancient Tomb", "City of Traitors", "Grim Monolith", "Tolarian Academy"]) {
      expect(answer).toContain(card);
      expect(bannedCards).toContain(card);
    }
  });

  it("distinguishes the Sanctum and Cradle bans from Extended’s fast mana bans", () => {
    const item = faqSections.find((section) => section.id === "banlist")?.questions.find(
      ({ question }) => question === "Why are Serra's Sanctum and Gaea's Cradle banned?",
    );
    expect(item).toBeDefined();
    expect(additionalBans).toEqual(expect.arrayContaining(["Serra's Sanctum", "Gaea's Cradle"]));
    const answer = JSON.stringify(item?.answer);
    for (const card of ["Ancient Tomb", "Grim Monolith", "Tolarian Academy"]) {
      expect(answer).toContain(card);
      expect(historicalExtendedBans).toContain(card);
    }
  });

  it("explains the Mox Diamond ban while Chrome Mox and Life from the Loam remain legal", () => {
    const item = faqSections.find((section) => section.id === "banlist")?.questions.find(
      ({ question }) => question === "Why is Mox Diamond banned?",
    );
    expect(item).toBeDefined();
    expect(additionalBans).toContain("Mox Diamond");
    const answer = JSON.stringify(item?.answer);
    for (const card of ["Chrome Mox", "Life from the Loam"]) {
      expect(answer).toContain(card);
      expect(bannedCards).not.toContain(card);
    }
  });

  it("describes Gush as an Overextended ban while Brainstorm and Daze remain legal", () => {
    const item = faqSections.find((section) => section.id === "banlist")?.questions.find(
      ({ question }) => question === "Why is Gush banned?",
    );
    expect(item).toBeDefined();
    expect(additionalBans).toContain("Gush");
    const answer = JSON.stringify(item?.answer);
    for (const card of ["Brainstorm", "Daze", "Breeding Pool", "Steam Vents"]) {
      expect(answer).toContain(card);
      expect(bannedCards).not.toContain(card);
    }
  });

  it("explains Parallax Wave's legality directly after the Parallax Tide ban", () => {
    const items = faqSections.find((section) => section.id === "banlist")?.questions ?? [];
    const questions = items.map((item) => item.question);
    const tide = questions.indexOf("Why is Parallax Tide banned?");
    expect(tide).toBeGreaterThanOrEqual(0);
    expect(questions[tide + 1]).toBe("Why isn't Parallax Wave banned?");
    expect(questions[tide + 2]).toBe("Is the metagame already established?");
    expect(bannedCards).toEqual(expect.arrayContaining(["Parallax Tide", "Replenish", "Serra's Sanctum"]));
    expect(bannedCards).not.toContain("Parallax Wave");
    expect(bannedCards).not.toContain("Opalescence");
    const answer = JSON.stringify(items[tide + 1]?.answer);
    for (const card of ["Krosan Grip", "Pithing Needle"]) {
      expect(answer).toContain(card);
      expect(bannedCards).not.toContain(card);
    }
  });

  it("keeps the Classic Legacy comparison consistent with the banlist", () => {
    const answer = JSON.stringify(faqSections.flatMap((section) => section.questions).find((item) => item.question === "Why not just play Classic Legacy?")?.answer ?? "");
    for (const card of [...classicLegacyBannedPieces, ...classicLegacyLegalPieces, ...classicLegacyOutsidePool]) expect(answer, card).toContain(card);
    expect(classicLegacyBannedPieces.filter((card) => !bannedCards.includes(card))).toEqual([]);
    expect(classicLegacyLegalPieces.filter((card) => bannedCards.includes(card))).toEqual([]);
    expect(classicLegacyOutsidePool.filter((card) => bannedCards.includes(card))).toEqual([]);
  });

  it("places the Millennium and Classic Legacy questions in Other formats & cost", () => {
    const questions = faqSections.find((section) => section.id === "comparisons")?.questions.map((item) => item.question);
    expect(questions).toEqual(["How is this different from Premodern?", "How is this different from Millennium?", "How is this different from Legacy?", "Why not just play Classic Legacy?", "Is Overextended a budget format or Reserved List free?"]);
  });
});
