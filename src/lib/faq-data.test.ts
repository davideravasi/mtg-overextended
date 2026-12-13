import { describe, expect, it } from "vitest";
import { classicLegacyBannedPieces, classicLegacyLegalPieces, classicLegacyOutsidePool, faqSections, historicalExtendedBans } from "@/lib/faq-data";
import { bannedCards } from "@/lib/format-data";

describe("FAQ banlist claims", () => {
  it("lists only cards that are on the Overextended banlist as historical Extended bans", () => {
    expect(historicalExtendedBans).toHaveLength(24);
    expect(historicalExtendedBans.filter((card) => !bannedCards.includes(card))).toEqual([]);
  });

  it("explains Parallax Wave's legality directly after the Parallax Tide ban", () => {
    const questions = faqSections.find((section) => section.id === "banlist")?.questions.map((item) => item.question) ?? [];
    const tide = questions.indexOf("Why is Parallax Tide banned?");
    expect(tide).toBeGreaterThanOrEqual(0);
    expect(questions[tide + 1]).toBe("Why isn't Parallax Wave banned?");
    expect(questions[tide + 2]).toBe("Is the metagame already established?");
    expect(bannedCards).toEqual(expect.arrayContaining(["Parallax Tide", "Replenish", "Serra's Sanctum"]));
    expect(bannedCards).not.toContain("Parallax Wave");
    expect(bannedCards).not.toContain("Opalescence");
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
