import { describe, expect, it } from "vitest";
import { classicLegacyBannedPieces, classicLegacyOutsidePool, earlyBlockBans, faqSections, historicalExtendedBans } from "@/lib/faq-data";
import { bannedCards } from "@/lib/format-data";

describe("FAQ banlist claims", () => {
  it("lists only cards that are on the Overextended banlist as historical Extended bans", () => {
    expect(historicalExtendedBans).toHaveLength(24);
    expect(historicalExtendedBans.filter((card) => !bannedCards.includes(card))).toEqual([]);
  });

  it("explains the Parallax Tide ban right before the metagame question", () => {
    const questions = faqSections.find((section) => section.id === "banlist")?.questions.map((item) => item.question) ?? [];
    const tide = questions.indexOf("Why is Parallax Tide banned?");
    expect(tide).toBeGreaterThanOrEqual(0);
    expect(questions[tide + 1]).toBe("Is the metagame already established?");
  });

  it("quotes only banned cards as the Tempest and Urza's block bans", () => {
    expect(earlyBlockBans.filter((card) => !bannedCards.includes(card))).toEqual([]);
  });

  it("describes missing Classic Legacy pieces as banned or outside the pool correctly", () => {
    const answer = JSON.stringify(faqSections.flatMap((section) => section.questions).find((item) => item.question === "Why not just play Classic Legacy?")?.answer ?? "");
    for (const card of [...classicLegacyBannedPieces, ...classicLegacyOutsidePool]) expect(answer, card).toContain(card);
    expect(classicLegacyBannedPieces.filter((card) => !bannedCards.includes(card))).toEqual([]);
    expect(classicLegacyOutsidePool.filter((card) => bannedCards.includes(card))).toEqual([]);
  });

  it("places the Millennium and Classic Legacy questions in Other formats & cost", () => {
    const questions = faqSections.find((section) => section.id === "comparisons")?.questions.map((item) => item.question);
    expect(questions).toEqual(["How is this different from Premodern?", "How is this different from Millennium?", "How is this different from Legacy?", "Why not just play Classic Legacy?", "Is Overextended a budget format or Reserved List free?"]);
  });
});
