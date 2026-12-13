import { readFileSync } from "node:fs";
import { useState } from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { types, type CardExport, type Filters } from "@/lib/card-library";
import { CardResult } from "./library-card";
import { QuickFilters } from "./library-filters";

afterEach(cleanup);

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
  const { cards, setNames }: CardExport = JSON.parse(
    readFileSync("src/data/card-library.json", "utf8"),
  );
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
