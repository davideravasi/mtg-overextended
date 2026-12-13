import { readFileSync } from "node:fs";
import { useState } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  prepareLibrary,
  searchCards,
  types,
  type CardExport,
  type Filters,
} from "@/lib/card-library";
import { cardLink, printingImage } from "@/lib/card-images";
import { CardResult } from "./library-card";
import { QuickFilters } from "./library-filters";

afterEach(cleanup);

const { cards, setNames } = prepareLibrary(
  JSON.parse(readFileSync("src/data/card-library.json", "utf8")) as CardExport,
);

function TestFilters() {
  const [filters, setFilters] = useState<Filters>({});
  return <QuickFilters filters={filters} change={setFilters} />;
}

it("lists card types by name, supports multiple choices and resets to all types", async () => {
  render(<TestFilters />);
  const trigger = screen.getByRole("button", { name: /Card type/ });
  fireEvent.keyDown(trigger, { key: "Enter" });
  const menu = within(await screen.findByRole("menu"));
  const option = (name: string) => menu.getByRole("menuitemcheckbox", { name });
  for (const type of types) expect(option(type)).toBeVisible();
  fireEvent.click(option("Instant"));
  expect(trigger).toHaveTextContent("Instant");
  fireEvent.click(option("Sorcery"));
  expect(option("Instant")).toBeChecked();
  expect(option("Sorcery")).toBeChecked();
  fireEvent.click(option("Instant"));
  expect(trigger).toHaveTextContent("Sorcery");
  fireEvent.click(option("All types"));
  expect(trigger).toHaveTextContent("All types");
});

it("explains which sets make a card legal and allows any printing", async () => {
  const card = cards.find((card) => card.name === "Counterspell")!;
  render(<CardResult card={card} setNames={setNames} list={false} />);
  fireEvent.click(screen.getByRole("button", { name: "View Counterspell" }));
  const details = within(await screen.findByRole("dialog"));
  expect(details.getByText("Counter target spell.")).toBeVisible();
  expect(details.getByRole("heading", { name: "Sets that make this card legal" })).toBeVisible();
  expect(details.getByText("Tempest")).toBeVisible();
  expect(details.getByText("You can play any printing of this card.")).toBeVisible();
  expect(details.queryByText(/Played in/i)).toBeNull();
  expect(details.getAllByRole("link")).toEqual([
    details.getByRole("link", { name: "View on Scryfall" }),
  ]);
});

it("uses the selected edition for the grid, list crop, details and Scryfall link", async () => {
  const [card] = searchCards(cards, { q: "Abundance", set: ["10e"] });
  const id = "46184f97-d5c9-4a98-9fd9-e19057ce9b7e";
  const { rerender } = render(<CardResult card={card!} setNames={setNames} list={false} />);
  expect(screen.getByAltText("Abundance")).toHaveAttribute("src", printingImage(id));
  rerender(<CardResult card={card!} setNames={setNames} list />);
  const item = screen.getByRole("button", { name: "View Abundance" });
  expect(within(item).getByAltText("")).toHaveAttribute(
    "src",
    printingImage(id).replace("/normal/", "/art_crop/"),
  );
  fireEvent.click(item);
  const details = within(await screen.findByRole("dialog"));
  expect(details.getByAltText("Abundance")).toHaveAttribute("src", printingImage(id));
  expect(details.getByText("Tenth Edition (2007) · #249 · rare")).toBeVisible();
  expect(details.getByRole("link", { name: "View on Scryfall" })).toHaveAttribute(
    "href",
    cardLink("Abundance", id),
  );
});
