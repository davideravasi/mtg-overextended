import { cardImages, cardLink } from "@/lib/card-images";
import { bannedCards, decks } from "@/lib/format-data";

const firstPrintingIds: Record<string, string> = {
  "Accumulated Knowledge": "ab061406-38f4-40e7-a9ea-e3cbcaabc127",
  "Arcbound Ravager": "72c1a731-7854-42b1-8719-ac3c2a269c1f",
  Atog: "2249fc40-4412-48fd-800a-7ea3678aee3f",
  "Blinkmoth Nexus": "bf51c665-7823-4d6a-b1da-8c2d93dae10b",
  "Blistering Firecat": "e0ddcf4a-1943-49dd-a02c-75804ce4bc3e",
  "Chainer's Edict": "014af391-3b4a-4aab-a3e9-f60e61016985",
  "Chalice of the Void": "1a02ca71-5e39-4a5f-aaba-a1e3e10a6a3e",
  "Chromatic Sphere": "920cd17f-9274-443e-906f-c9904f0658d5",
  "Coffin Purge": "541e06cb-5616-40b4-9d36-89471a795ac8",
  Counterspell: "0df55e3f-14de-46ef-b6b1-616618724d9e",
  "Cranial Plating": "90ea95d0-9f95-462b-a080-22a5da7b2e97",
  "Cunning Wish": "ca097675-5e82-493d-beab-9fc11efd7492",
  "Darksteel Citadel": "c5d0e808-d67b-4ea3-9c04-d20269fe692c",
  "Darkwater Catacombs": "2583b941-6156-4c4b-a068-0d0ac75a3dd3",
  "Deep Analysis": "01e3c2e9-d8df-4a7a-be86-7be8c6254fa2",
  "Disciple of the Vault": "644359dc-3c4c-4291-876d-7390dc466877",
  Duress: "ca367f49-0f4a-4b7f-8104-851893fbcd8a",
  "Echoing Truth": "4aefedd7-1bf5-4148-9084-d7d8f1138140",
  "Engineered Explosives": "8492a272-e595-4f94-a6eb-08d29f211fd6",
  "Fact or Fiction": "7fd4d018-dcf3-4439-8445-02d66e44f7d3",
  Firebolt: "d5e45005-dd81-4d80-b043-02f719aca929",
  "Flametongue Kavu": "e5056bca-bd90-4b50-8630-105558f8ef92",
  Frogmite: "ff504dcb-2eb8-4b3c-a8b9-29697739b649",
  Glimmervoid: "e2ab98a1-664c-4775-a3dd-22a15e2f836b",
  "Great Furnace": "2877281d-c85d-4f32-b40d-828b93c4ee8e",
  "Grim Lavamancer": "5dd72697-24be-42c7-a6d9-a837bdbd4662",
  "Haunting Echoes": "aca4c571-48b8-4150-93f8-4cb5c8e797c4",
  Incinerate: "9c3f00af-010d-4485-b8b7-47400d99c496",
  Island: "90a57c0e-fa61-45ef-955d-d296403967d5",
  "Keldon Marauders": "677c28db-34d2-4325-99d1-9b689753802f",
  "Lava Dart": "865bb1d3-5b7d-40e9-87cc-96be9524a105",
  "Mana Leak": "abcaf16d-aa02-43e2-aa38-bb1835d47a05",
  "Molten Rain": "f888b4d4-31f9-4322-8225-4d7e7a9f4dd5",
  "Moment's Peace": "40ebe935-ccf9-435e-8fe8-53bcbf3526e7",
  Mountain: "eace2c85-976c-425e-9800-5a6ccbd91b56",
  "Myr Enforcer": "eeeef899-a8b5-4416-a208-3bd5a0c7177b",
  "Pernicious Deed": "ae4cbb33-4947-49f0-b612-a92141fbfaa6",
  "Pithing Needle": "78eb9e1d-113e-45ff-8435-32ee42fa5631",
  "Polluted Delta": "0f7585c8-9e21-4eef-afc1-2852de23db2f",
  Psychatog: "6757bf0e-489f-4be2-9e41-463b59f00dd1",
  "Ravenous Baloth": "c98182d6-5b25-4493-9286-f29633e1bec4",
  "Rift Bolt": "88dde96e-6824-4d26-9fb5-86b9f3c50959",
  "Seal of Fire": "37eaf1f6-4bdc-4669-9a15-50b65e016ccf",
  "Seat of the Synod": "5da5587d-6b6c-4645-8cc9-2866d1e6911b",
  Shatter: "50dc7fc1-cb6a-4c68-b993-1a25cf16226e",
  Smother: "9a8321af-d667-44e7-8c03-3957286604b9",
  "Somber Hoverguard": "83a46ac2-d96d-4d5a-94fc-a9fc83a9ea1d",
  "Spark Elemental": "b9c8bcb2-8247-4d91-baf6-b08de1eb9cde",
  "Sulfuric Vortex": "79955e27-eef7-43bd-9895-e9209ed1537f",
  Swamp: "6176936d-72e2-4205-8871-4c5a4f1cb2d8",
  Thoughtcast: "efb965a7-877a-4302-b507-25b0a9e32d9b",
  "Underground River": "92369d7e-5e5a-46f9-bb31-c57d62410283",
  "Vault of Whispers": "73866487-33f4-4f64-b100-2c4ddadcd74e",
  "Watery Grave": "139b90cd-8272-457a-be32-1298145345be",
  "Welding Jar": "42b7b73b-4800-4fc7-9a5c-93e00ea88498",
};

test("every decklist image uses the card's first paper printing", () => {
  const deckCardNames = [
    ...new Set(decks.flatMap((deck) => [...deck.main, ...deck.side].map(([, name]) => name))),
  ].sort();

  expect(deckCardNames).toHaveLength(55);
  for (const name of deckCardNames) {
    const id = firstPrintingIds[name];
    expect(id, `${name} needs a first-printing ID`).toBeDefined();
    if (!id) continue;
    const expectedUrl = `https://cards.scryfall.io/normal/front/${id[0]}/${id[1]}/${id}.jpg`;
    expect(cardImages[name], name).toBe(expectedUrl);
  }
});

test("newly banned cards are listed and shown with their first paper printing", () => {
  const firstPrintings: Record<string, string> = {
    "Academy Rector": "4367bc78-0912-4abd-8edd-bc792558d01a", // Urza's Destiny
    "Aether Vial": "741c479b-5e92-4837-9673-9bc72aa11d26", // Darksteel
    Brainstorm: "8d42d7aa-7f53-4cfc-842a-086aab2448d1", // Ice Age
  };
  for (const [name, id] of Object.entries(firstPrintings)) {
    expect(bannedCards, name).toContain(name);
    expect(cardImages[name], name).toContain(id);
    expect(cardLink(name), name).toBe(`https://scryfall.com/card/${id}`);
  }
});

test("deck image updates preserve the explicitly selected banlist printings", () => {
  expect(cardImages["Dark Ritual"]).toContain("bf4708e8-2149-4990-987c-2ea55fc6c508");
  expect(cardImages["Flash"]).toContain("f4e2f44d-74a9-4635-bf10-bf4cf179cab5");
  expect(cardImages["Goblin Recruiter"]).toContain("61bd1548-2ffa-4705-ba88-913f37d4ce92");
  expect(cardImages["Sol Ring"]).toContain("1a5b855b-f391-4963-a3d9-47880e084a7f");
});

test("deck links open the same first printing as the displayed card", () => {
  for (const name of new Set(decks.flatMap((deck) => [...deck.main, ...deck.side].map(([, card]) => card)))) {
    expect(firstPrintingIds[name], name).toBeDefined();
    expect(cardLink(name), name).toBe(`https://scryfall.com/card/${firstPrintingIds[name]}`);
  }
});

test("banlist links open their pictured printing, including the selected exceptions", () => {
  for (const name of bannedCards) {
    const id = cardImages[name]?.split("/").pop()?.replace(".jpg", "");
    expect(id, name).toMatch(/^[0-9a-f-]{36}$/);
    expect(cardLink(name), name).toBe(`https://scryfall.com/card/${id}`);
  }
  expect(cardLink("Dark Ritual")).toBe("https://scryfall.com/card/bf4708e8-2149-4990-987c-2ea55fc6c508");
  expect(cardLink("Flash")).toBe("https://scryfall.com/card/f4e2f44d-74a9-4635-bf10-bf4cf179cab5");
  expect(cardLink("Goblin Recruiter")).toBe("https://scryfall.com/card/61bd1548-2ffa-4705-ba88-913f37d4ce92");
  expect(cardLink("Sol Ring")).toBe("https://scryfall.com/card/1a5b855b-f391-4963-a3d9-47880e084a7f");
});
