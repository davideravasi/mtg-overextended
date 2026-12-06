import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DeckWidget } from "./deck-widget";
import { cardImages } from "@/lib/card-images";

afterEach(cleanup);

describe("deck cover", () => {
  it("keeps Manabond as Eternal Garden's cover when visual cards are hovered or focused", () => {
    render(<DeckWidget />);
    fireEvent.click(screen.getByRole("button", { name: /Eternal Garden/ }));
    const cover = screen.getByRole("img", { name: "Manabond" });
    const card = screen.getAllByRole("link", { name: "Exploration — view on Scryfall" }).at(-1);
    if (!card) throw new Error("Exploration card missing");
    fireEvent.mouseEnter(card);
    expect(cover).toHaveAttribute("src", cardImages["Manabond"]);
    fireEvent.focus(card);
    expect(cover).toHaveAttribute("alt", "Manabond");
  });

  it("keeps Manabond as Eternal Garden's cover when main-deck and sideboard text links are hovered", () => {
    render(<DeckWidget />);
    fireEvent.click(screen.getByRole("button", { name: /Eternal Garden/ }));
    fireEvent.click(screen.getByRole("button", { name: /^List$/ }));
    const cover = screen.getByRole("img", { name: "Manabond" });
    for (const name of [/Exploration/, /Leyline of the Void/]) {
      const card = screen.getByRole("link", { name });
      fireEvent.mouseEnter(card);
      fireEvent.focus(card);
      expect(cover).toHaveAttribute("src", cardImages["Manabond"]);
      expect(cover).toHaveAttribute("alt", "Manabond");
    }
  });
});