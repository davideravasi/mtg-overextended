import { decks, deckSlug, findDeckBySlug, cardTypes, legalSets, cardPoolSets, bannedCards } from "@/lib/format-data";

test("the legal pool is Tempest through Eventide with no Judge promo sets", () => {
  expect(legalSets.map((block) => block.block)).not.toContain("Extras");
  const sets = legalSets.flatMap((block) => block.sets);
  expect(sets.filter((set) => /judge/i.test(set.name))).toEqual([]);
  expect(sets[0]?.name).toBe("Tempest");
  expect(sets.map((set) => set.name)).toContain("Eventide");
});

test("Time Spiral Timeshifted has its own legal set link and appears once in the card pool", () => {
  const block = legalSets.find((group) => group.block === "Time Spiral block")!;
  expect(block.sets.slice(0, 2)).toEqual([
    { name: "Time Spiral", code: "tsp" },
    { name: "Time Spiral Timeshifted", code: "tsp", scryfallCode: "tsb" },
  ]);
  expect(cardPoolSets.filter((set) => set.code === "tsb")).toHaveLength(1);
});

test("no example deck plays a card that was only legal through the Judge promo sets", () => {
  const played = new Set(decks.flatMap((deck) => [...deck.main, ...deck.side].map(([, name]) => name)));
  for (const name of ["Lightning Bolt", "Regrowth", "Mishra's Factory", "Maze of Ith"]) expect(played.has(name), name).toBe(false);
});

test("the banlist has 32 cards and keeps Parallax Tide banned", () => {
  expect(bannedCards).toContain("Parallax Tide");
  expect(bannedCards).not.toContain("Academy Rector");
  expect(bannedCards).not.toContain("Brainstorm");
  expect(bannedCards).not.toContain("Show and Tell");
  expect(bannedCards).not.toContain("Simian Spirit Guide");
  expect(bannedCards).not.toContain("Sol Ring");
  expect(bannedCards).toHaveLength(32);
});

test("deck slugs are URL-friendly and resolve back to their deck", () => {
  expect(deckSlug("Eternal Garden")).toBe("eternal-garden");
  expect(findDeckBySlug("eternal-garden")?.name).toBe("Eternal Garden");
  expect(findDeckBySlug("aluren")?.name).toBe("Aluren");
  expect(findDeckBySlug("not-a-deck")).toBeUndefined();
  expect(findDeckBySlug(undefined)).toBeUndefined();
});

test("example decks contain the owner-supplied lists", () => {
  expect(decks.map((deck) => deck.name)).toEqual(["Affinity", "Aggro Loam", "Aluren", "Burn", "Dark Goblin", "Domain Zoo", "Doran Junk", "Dragon Stompy", "Dredge", "Elves!", "Enduring Ideal", "Eternal Garden", "Faeries", "Heartbeat", "Landstill", "Martyr Proc", "Merfolk", "Mirari's Wake", "Mono Black", "MUD", "Painter", "Psychatog", "Rock", "RUG Thresh", "Scepter Chant", "Solitary", "Sunburst Gifts", "Swans Combo", "TEPS", "UG Madness", "Welder Midrange", "xLevel Blue"]);
});

test("Eternal Garden preserves the approved main deck without Maze of Ith", () => {
  const deck = decks.find((item) => item.name === "Eternal Garden");
  expect(deck?.main).toEqual([[4,"Manabond"],[4,"Exploration"],[4,"Life from the Loam"],[3,"Crucible of Worlds"],[3,"Intuition"],[3,"Engineered Explosives"],[4,"Treetop Village"],[1,"Nantuko Monastery"],[4,"Rishadan Port"],[4,"Wasteland"],[3,"Tranquil Thicket"],[1,"Kor Haven"],[1,"Ghost Quarter"],[1,"Prahv, Spires of Order"],[3,"Quicksand"],[1,"Barbarian Ring"],[1,"Nomad Stadium"],[1,"Academy Ruins"],[1,"Mindslaver"],[3,"Stomping Ground"],[1,"Temple Garden"],[3,"Breeding Pool"],[2,"Windswept Heath"],[2,"Wooded Foothills"],[1,"Forest"],[1,"Island"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
});

test("Eternal Garden preserves the supplied 15-card sideboard", () => {
  const deck = decks.find((item) => item.name === "Eternal Garden");
  expect(deck?.side).toEqual([[4,"Leyline of the Void"],[1,"Pithing Needle"],[1,"Seismic Assault"],[3,"Krosan Grip"],[4,"Chalice of the Void"],[1,"Ray of Revelation"],[1,"Firebolt"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});
test("Eternal Garden runs three Crucibles and three Engineered Explosives in place of Gamble and Ensnaring Bridge", () => {
  const deck = decks.find((item) => item.name === "Eternal Garden");
  expect(deck?.main.some(([, name]) => name === "Mox Diamond")).toBe(false);
  expect(deck?.main.find(([, name]) => name === "Intuition")).toEqual([3, "Intuition"]);
  expect(deck?.main.find(([, name]) => name === "Mindslaver")).toEqual([1, "Mindslaver"]);
  expect(deck?.main.find(([, name]) => name === "Crucible of Worlds")).toEqual([3, "Crucible of Worlds"]);
  expect(deck?.main.find(([, name]) => name === "Engineered Explosives")).toEqual([3, "Engineered Explosives"]);
  expect(deck?.main.some(([, name]) => name === "Gamble" || name === "Ensnaring Bridge")).toBe(false);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
});

test("Eternal Garden keeps three Quicksands and no Desert", () => {
  const deck = decks.find((item) => item.name === "Eternal Garden");
  expect(deck?.main.find(([, name]) => name === "Quicksand")).toEqual([3, "Quicksand"]);
  expect(deck?.main.some(([, name]) => name === "Desert")).toBe(false);
});
test("Aluren has 60 main-deck and 15 sideboard cards", () => {
  const deck = decks.find((item) => item.name === "Aluren");
  expect(deck?.main.reduce((t, [q]) => t + q, 0)).toBe(60);
  expect(deck?.side.reduce((t, [q]) => t + q, 0)).toBe(15);
});

test("Enduring Ideal replaces four tutors with two Ponders and two Peer Through Depths", () => {
  const deck = findDeckBySlug("enduring-ideal");
  expect(deck?.main).toEqual([[4, "Orim's Chant"], [4, "Seething Song"], [4, "Lotus Bloom"], [4, "Tinder Farm"], [4, "Windswept Heath"], [4, "Pentad Prism"], [4, "Burning Wish"], [2, "Ponder"], [2, "Peer Through Depths"], [3, "Enduring Ideal"], [3, "Ancient Spring"], [3, "Sacred Foundry"], [3, "Form of the Dragon"], [3, "Sulfur Vent"], [3, "Solitary Confinement"], [2, "Godless Shrine"], [2, "Dovescape"], [1, "Pernicious Deed"], [1, "Boseiju, Who Shelters All"], [1, "City of Brass"], [1, "Honden of Seeing Winds"], [1, "Mikokoro, Center of the Sea"], [1, "Plains"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.cover).toBe("Enduring Ideal");
});

test("Enduring Ideal preserves the supplied 15-card sideboard", () => {
  const deck = findDeckBySlug("enduring-ideal");
  expect(deck?.side).toEqual([[1, "Enduring Ideal"], [4, "Leyline of the Void"], [3, "Sphere of Law"], [2, "Tormod's Crypt"], [1, "Cranial Extraction"], [1, "Vindicate"], [1, "Pyroclasm"], [1, "Morningtide"], [1, "Shatterstorm"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});


test("Merfolk has 60 main-deck cards with two Tidal Warriors", () => {
  const deck = findDeckBySlug("merfolk");
  expect(deck?.main).toEqual([[3,"Back to Basics"],[4,"Ponder"],[4,"Cursecatcher"],[4,"Daze"],[4,"Counterspell"],[12,"Island"],[4,"Lord of Atlantis"],[4,"Merrow Reejerey"],[4,"Polluted Delta"],[4,"Silvergill Adept"],[3,"Stifle"],[2,"Tidal Warrior"],[1,"Tidings"],[1,"Kira, Great Glass-Spinner"],[2,"Umezawa's Jitte"],[4,"Wasteland"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
});

test("Merfolk preserves the supplied 15-card sideboard with Tormod's Crypt", () => {
  const deck = findDeckBySlug("merfolk");
  expect(deck?.side).toEqual([[1,"Back to Basics"],[2,"Engineered Explosives"],[1,"Mirrorweave"],[2,"Pithing Needle"],[4,"Psionic Blast"],[1,"Tormod's Crypt"],[4,"Thorn of Amethyst"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Merfolk's cards have their correct visual grouping", () => {
  for (const name of ["Cursecatcher", "Lord of Atlantis", "Merrow Reejerey", "Silvergill Adept", "Tidal Warrior", "Kira, Great Glass-Spinner", "Riptide Pilferer"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Daze", "Counterspell", "Stifle", "Mirrorweave", "Psionic Blast"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Ponder", "Tidings"]) expect(cardTypes[name], name).toBe("Sorceries");
  expect(cardTypes["Back to Basics"]).toBe("Enchantments");
  expect(cardTypes["Thorn of Amethyst"]).toBe("Artifacts");
});


test("Merfolk replaces one Stifle and Riptide Pilferer with two Jittes", () => {
  const deck = findDeckBySlug("merfolk");
  expect(deck?.main.find(([, name]) => name === "Stifle")).toEqual([3, "Stifle"]);
  expect(deck?.main.some(([, name]) => name === "Riptide Pilferer")).toBe(false);
  expect(deck?.main.find(([, name]) => name === "Umezawa's Jitte")).toEqual([2, "Umezawa's Jitte"]);
  expect(cardTypes["Umezawa's Jitte"]).toBe("Artifacts");
});


test("Painter preserves the supplied 60-card main deck and cover", () => {
  const deck = findDeckBySlug("painter");
  expect(deck?.main).toEqual([
    [3, "Painter's Servant"],
    [4, "Trinket Mage"],
    [2, "Engineered Explosives"],
    [2, "Grindstone"],
    [1, "Tormod's Crypt"],
    [3, "Vedalken Shackles"],
    [4, "Brainstorm"],
    [4, "Counterspell"],
    [2, "Thwart"],
    [3, "Muddle the Mixture"],
    [3, "Repeal"],
    [2, "Spell Snare"],
    [1, "Cryptic Command"],
    [3, "Jace Beleren"],
    [1, "Academy Ruins"],
    [12, "Island"],
    [3, "Flooded Strand"],
    [3, "Polluted Delta"],
    [1, "Seat of the Synod"],
    [2, "Breeding Pool"],
    [1, "Steam Vents"],
  ]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.cover).toBe("Painter's Servant");
});

test("Painter preserves the supplied 15-card sideboard", () => {
  const deck = findDeckBySlug("painter");
  expect(deck?.side).toEqual([[1, "Sower of Temptation"], [4, "Chill"], [2, "Spell Snare"], [3, "Firespout"], [1, "Threads of Disloyalty"], [1, "Meekstone"], [3, "Tormod's Crypt"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Painter cards have their correct visual grouping", () => {
  expect(cardTypes["Painter's Servant"]).toBe("Creatures");
  expect(cardTypes["Trinket Mage"]).toBe("Creatures");
  expect(cardTypes["Grindstone"]).toBe("Artifacts");
  expect(cardTypes["Vedalken Shackles"]).toBe("Artifacts");
  expect(cardTypes["Brainstorm"]).toBe("Instants");
  expect(cardTypes["Muddle the Mixture"]).toBe("Instants");
  expect(cardTypes["Repeal"]).toBe("Instants");
  expect(cardTypes["Spell Snare"]).toBe("Instants");
  expect(cardTypes["Jace Beleren"]).toBe("Planeswalkers");
  expect(cardTypes["Flooded Strand"]).toBe("Lands");
  expect(cardTypes["Steam Vents"]).toBe("Lands");
  expect(cardTypes["Sower of Temptation"]).toBe("Creatures");
  expect(cardTypes["Chill"]).toBe("Enchantments");
  expect(cardTypes["Firespout"]).toBe("Sorceries");
  expect(cardTypes["Threads of Disloyalty"]).toBe("Enchantments");
  expect(cardTypes["Meekstone"]).toBe("Artifacts");
});


test("Painter replaces its two Mana Leaks with two Thwarts", () => {
  const deck = findDeckBySlug("painter");
  expect(deck?.main.find(([, name]) => name === "Thwart")).toEqual([2, "Thwart"]);
  expect(deck?.main.some(([, name]) => name === "Mana Leak")).toBe(false);
  expect(cardTypes["Thwart"]).toBe("Instants");
});


test("Painter replaces one main-deck Spell Snare with Cryptic Command", () => {
  const deck = findDeckBySlug("painter");
  expect(deck?.main.find(([, name]) => name === "Spell Snare")).toEqual([2, "Spell Snare"]);
  expect(deck?.main.find(([, name]) => name === "Cryptic Command")).toEqual([1, "Cryptic Command"]);
  expect(deck?.side.find(([, name]) => name === "Spell Snare")).toEqual([2, "Spell Snare"]);
  expect(cardTypes["Cryptic Command"]).toBe("Instants");
});


test("Welder Midrange preserves the approved 60-card main deck and Goblin Welder cover", () => {
  const deck = findDeckBySlug("welder-midrange");
  expect(deck?.main).toEqual([[4, "Birds of Paradise"], [4, "Wall of Roots"], [4, "Goblin Welder"], [4, "Myr Servitor"], [1, "Scryb Ranger"], [1, "Llanowar Elves"], [1, "Razormane Masticore"], [1, "Genesis"], [1, "Solemn Simulacrum"], [1, "Sundering Titan"], [1, "Platinum Angel"], [1, "Triskelavus"], [4, "Tangle Wire"], [2, "Trinisphere"], [2, "Smokestack"], [1, "Sword of Fire and Ice"], [4, "Chord of Calling"], [4, "Mulch"], [3, "Mountain"], [4, "Wooded Foothills"], [4, "Stomping Ground"], [1, "Yavimaya Hollow"], [2, "Karplusan Forest"], [5, "Forest"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.cover).toBe("Goblin Welder");
  expect(deck?.archetype).toBe("Midrange");
});

test("Welder Midrange replaces one Blood Moon and one Pithing Needle with two Chokes", () => {
  const deck = findDeckBySlug("welder-midrange");
  expect(deck?.side).toEqual([[2, "Blood Moon"], [2, "Pithing Needle"], [2, "Choke"], [2, "Tormod's Crypt"], [2, "Sun Droplet"], [2, "Pyroclasm"], [1, "Compost"], [1, "Viridian Shaman"], [1, "Ensnaring Bridge"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Welder Midrange cards have their correct visual grouping", () => {
  for (const name of ["Wall of Roots", "Goblin Welder", "Myr Servitor", "Scryb Ranger", "Llanowar Elves", "Razormane Masticore", "Solemn Simulacrum", "Sundering Titan", "Platinum Angel", "Triskelavus", "Viridian Shaman"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Tangle Wire", "Trinisphere", "Smokestack", "Sword of Fire and Ice", "Sun Droplet"]) expect(cardTypes[name], name).toBe("Artifacts");
  for (const name of ["Chord of Calling"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Mulch"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Yavimaya Hollow", "Karplusan Forest"]) expect(cardTypes[name], name).toBe("Lands");
  for (const name of ["Choke", "Blood Moon", "Compost"]) expect(cardTypes[name], name).toBe("Enchantments");
});


test("Welder Midrange keeps one Scryb Ranger and no Quirion Rangers", () => {
  const deck = findDeckBySlug("welder-midrange");
  expect(deck?.main.find(([, name]) => name === "Scryb Ranger")).toEqual([1, "Scryb Ranger"]);
  expect(deck?.main.some(([, name]) => name === "Quirion Ranger")).toBe(false);
});


test("Eternal Garden replaces three Mazes with Kor Haven, Quicksand and Ghost Quarter", () => {
  const deck = findDeckBySlug("eternal-garden");
  expect(deck?.main.some(([, name]) => name === "Maze of Ith")).toBe(false);
  expect(deck?.main.find(([, name]) => name === "Kor Haven")).toEqual([1, "Kor Haven"]);
  expect(deck?.main.find(([, name]) => name === "Ghost Quarter")).toEqual([1, "Ghost Quarter"]);
  expect(deck?.main.find(([, name]) => name === "Quicksand")).toEqual([3, "Quicksand"]);
  for (const name of ["Kor Haven", "Quicksand", "Ghost Quarter"]) expect(cardTypes[name]).toBe("Lands");
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});


test("Rock replaces two Sakura-Tribe Elders with Yavimaya Hollow and Llanowar Wastes", () => {
  const deck = findDeckBySlug("rock");
  expect(deck?.cover).toBe("Recurring Nightmare");
  expect(deck?.main).toEqual([[3, "Eternal Witness"], [2, "Kitchen Finks"], [1, "Deranged Hermit"], [2, "Withered Wretch"], [4, "Birds of Paradise"], [2, "Wall of Blossoms"], [1, "Kodama of the North Tree"], [2, "Vampiric Tutor"], [2, "Smother"], [4, "Cabal Therapy"], [2, "Thoughtseize"], [4, "Pernicious Deed"], [2, "Putrefy"], [2, "Recurring Nightmare"], [2, "Scrabbling Claws"], [1, "Phyrexian Arena"], [4, "Treetop Village"], [4, "Overgrown Tomb"], [5, "Forest"], [4, "Swamp"], [1, "Twilight Mire"], [2, "Bloodstained Mire"], [1, "Volrath's Stronghold"], [1, "Dust Bowl"], [1, "Yavimaya Hollow"], [1, "Llanowar Wastes"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
});

test("Rock has the supplied sideboard plus one Naturalize", () => {
  const deck = findDeckBySlug("rock");
  expect(deck?.side).toEqual([[3, "Engineered Plague"], [2, "Cranial Extraction"], [2, "Kitchen Finks"], [1, "Withered Wretch"], [1, "Choke"], [1, "Diabolic Edict"], [2, "Pithing Needle"], [2, "Duress"], [1, "Naturalize"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Rock’s new cards have their correct visual grouping", () => {
  for (const name of ["Sakura-Tribe Elder", "Kitchen Finks", "Deranged Hermit", "Withered Wretch", "Kodama of the North Tree"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Naturalize", "Vampiric Tutor", "Putrefy", "Diabolic Edict"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Thoughtseize"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Recurring Nightmare", "Phyrexian Arena", "Engineered Plague"]) expect(cardTypes[name], name).toBe("Enchantments");
  for (const name of ["Scrabbling Claws"]) expect(cardTypes[name], name).toBe("Artifacts");
  for (const name of ["Twilight Mire", "Bloodstained Mire", "Volrath's Stronghold", "Dust Bowl", "Yavimaya Hollow", "Llanowar Wastes"]) expect(cardTypes[name], name).toBe("Lands");
});


test("xLevel Blue uses Paul Cheon's 60-card main deck with three Ponders in place of Sensei's Divining Top", () => {
  const deck = findDeckBySlug("xlevel-blue");
  expect(deck?.cover).toBe("Tarmogoyf");
  expect(deck?.main).toEqual([[4, "Tarmogoyf"], [4, "Ancestral Vision"], [4, "Counterspell"], [4, "Cryptic Command"], [4, "Spell Snare"], [3, "Force Spike"], [3, "Ponder"], [2, "Repeal"], [1, "Rude Awakening"], [3, "Threads of Disloyalty"], [4, "Vedalken Shackles"], [10, "Snow-Covered Island"], [4, "Flooded Strand"], [4, "Polluted Delta"], [2, "Breeding Pool"], [1, "Steam Vents"], [1, "Watery Grave"], [1, "Academy Ruins"], [1, "Miren, the Moaning Well"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
});

test("xLevel Blue preserves the 15-card sideboard", () => {
  const deck = findDeckBySlug("xlevel-blue");
  expect(deck?.side).toEqual([[4, "Tormod's Crypt"], [3, "Ancient Grudge"], [3, "Sower of Temptation"], [3, "Tsabo's Decree"], [2, "Yixlid Jailer"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("xLevel Blue cards have correct grouping and avoid banned cards", () => {
  const deck = findDeckBySlug("xlevel-blue");
  expect(deck).toBeDefined();
  if (!deck) return;
  for (const [, name] of [...deck.main, ...deck.side]) {
    expect(cardTypes[name], name).toBeDefined();
    expect(bannedCards, name).not.toContain(name);
  }
  for (const name of ["Tarmogoyf", "Yixlid Jailer", "Sower of Temptation"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Force Spike", "Ancient Grudge", "Repeal", "Tsabo's Decree"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Rude Awakening", "Ancestral Vision", "Ponder"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Threads of Disloyalty"]) expect(cardTypes[name], name).toBe("Enchantments");
  for (const name of ["Vedalken Shackles", "Tormod's Crypt"]) expect(cardTypes[name], name).toBe("Artifacts");
  for (const name of ["Snow-Covered Island", "Miren, the Moaning Well"]) expect(cardTypes[name], name).toBe("Lands");
});

test("links shared for Previous Level Blue and Next Level Blue still open xLevel Blue", () => {
  const deck = findDeckBySlug("xlevel-blue");
  expect(deck?.name).toBe("xLevel Blue");
  expect(findDeckBySlug("previous-level-blue")).toBe(deck);
  expect(findDeckBySlug("next-level-blue")).toBe(deck);
  expect(findDeckBySlug("unknown-deck")).toBeUndefined();
});

test("Enduring Ideal selection spells have correct types and no tutors remain", () => {
  expect(cardTypes["Peer Through Depths"]).toBe("Instants");
  expect(cardTypes["Ponder"]).toBe("Sorceries");
  const deck = findDeckBySlug("enduring-ideal");
  expect(deck?.main.some(([, name]) => name === "Mystical Tutor" || name === "Enlightened Tutor")).toBe(false);
});


test("Dark Goblin preserves the original supplied 60-card main deck without utility additions", () => {
  const deck = findDeckBySlug("dark-goblin");
  expect(deck?.main).toEqual([[3, "Gempalm Incinerator"], [4, "Goblin Matron"], [4, "Goblin Piledriver"], [4, "Goblin Ringleader"], [1, "Goblin Sharpshooter"], [4, "Goblin Warchief"], [4, "Mogg Fanatic"], [4, "Mogg War Marshal"], [1, "Siege-Gang Commander"], [4, "Skirk Prospector"], [1, "Tin Street Hooligan"], [4, "Chrome Mox"], [2, "Patriarch's Bidding"], [4, "Auntie's Hovel"], [1, "Blood Crypt"], [4, "Bloodstained Mire"], [4, "Mountain"], [2, "Mutavault"], [1, "Overgrown Tomb"], [1, "Pendelhaven"], [3, "Wooded Foothills"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.cover).toBe("Patriarch's Bidding");
});

test("Dark Goblin has 15 sideboard cards with the owner-selected Sharpshooter", () => {
  const deck = findDeckBySlug("dark-goblin");
  expect(deck?.side).toEqual([[1, "Goblin Sharpshooter"], [3, "Ancient Grudge"], [2, "Krosan Grip"], [4, "Cabal Therapy"], [1, "Patriarch's Bidding"], [4, "Tormod's Crypt"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Dark Goblin respects the combined four-copy limit and avoids banned cards", () => {
  const deck = findDeckBySlug("dark-goblin");
  expect(deck).toBeDefined();
  if (!deck) return;
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...deck.main, ...deck.side]) {
    counts[name] = (counts[name] ?? 0) + quantity;
    expect(bannedCards, name).not.toContain(name);
  }
  expect(counts["Gempalm Incinerator"]).toBe(3);
  expect(counts["Goblin Sharpshooter"]).toBe(2);
  for (const [name, quantity] of Object.entries(counts)) expect(quantity, name).toBeLessThanOrEqual(4);
});

test("Dark Goblin cards use their correct types", () => {
  for (const name of ["Gempalm Incinerator", "Goblin Matron", "Goblin Piledriver", "Goblin Ringleader", "Goblin Sharpshooter", "Goblin Warchief", "Mogg Fanatic", "Mogg War Marshal", "Siege-Gang Commander", "Skirk Prospector", "Tin Street Hooligan"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Patriarch's Bidding", "Cabal Therapy"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Ancient Grudge", "Krosan Grip"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Chrome Mox", "Tormod's Crypt"]) expect(cardTypes[name], name).toBe("Artifacts");
  for (const name of ["Auntie's Hovel", "Blood Crypt", "Mutavault", "Pendelhaven", "Bloodstained Mire", "Mountain", "Overgrown Tomb", "Wooded Foothills"]) expect(cardTypes[name], name).toBe("Lands");
});

test("RUG Thresh has the owner-approved 60-card main deck and Nimble Mongoose cover", () => {
  const deck = findDeckBySlug("rug-thresh");
  expect(deck?.main).toEqual([
    [1, "Vendilion Clique"],
    [4, "Nimble Mongoose"],
    [4, "Tarmogoyf"],
    [1, "Dead // Gone"],
    [4, "Brainstorm"],
    [4, "Daze"],
    [4, "Fire // Ice"],
    [4, "Counterspell"],
    [4, "Incinerate"],
    [4, "Spell Snare"],
    [4, "Stifle"],
    [4, "Ponder"],
    [3, "Flooded Strand"],
    [1, "Wooded Foothills"],
    [2, "Polluted Delta"],
    [4, "Breeding Pool"],
    [4, "Steam Vents"],
    [4, "Wasteland"],
  ]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.cover).toBe("Nimble Mongoose");
  expect(findDeckBySlug("rug-tresh")?.name).toBe("RUG Thresh");
});

test("RUG Thresh has 15 sideboard cards with Guttural Response instead of Pyroblast", () => {
  const deck = findDeckBySlug("rug-thresh");
  expect(deck?.side).toEqual([[4, "Submerge"], [3, "Guttural Response"], [1, "Pyroclasm"], [2, "Krosan Grip"], [2, "Pithing Needle"], [3, "Tormod's Crypt"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("RUG Thresh avoids banned and out-of-pool cards and respects the four-copy limit", () => {
  const deck = findDeckBySlug("rug-thresh");
  expect(deck).toBeDefined();
  if (!deck) return;
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...deck.main, ...deck.side]) {
    counts[name] = (counts[name] ?? 0) + quantity;
    expect(bannedCards, name).not.toContain(name);
    expect(["Force of Will", "Lightning Bolt", "Pyroblast", "Tropical Island", "Volcanic Island"], name).not.toContain(name);
  }
  for (const [name, quantity] of Object.entries(counts)) expect(quantity, name).toBeLessThanOrEqual(4);
});

test("RUG Thresh cards use their correct types", () => {
  for (const name of ["Vendilion Clique", "Nimble Mongoose", "Tarmogoyf"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of [
    "Dead // Gone",
    "Brainstorm",
    "Fire // Ice",
    "Submerge",
    "Guttural Response",
    "Incinerate",
    "Counterspell",
  ])
    expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Ponder", "Pyroclasm"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Breeding Pool", "Steam Vents", "Wasteland"]) expect(cardTypes[name], name).toBe("Lands");
});


test("Landstill preserves the approved 60-card main deck with an additional Island", () => {
  const deck = findDeckBySlug("landstill");
  expect(deck?.main).toEqual([
    [2, "Eternal Dragon"],
    [3, "Engineered Explosives"],
    [1, "Oblivion Stone"],
    [4, "Brainstorm"],
    [4, "Counterspell"],
    [2, "Mana Leak"],
    [2, "Spell Snare"],
    [2, "Cunning Wish"],
    [2, "Fact or Fiction"],
    [2, "Innocent Blood"],
    [2, "Porphyry Nodes"],
    [3, "Decree of Justice"],
    [2, "Wrath of God"],
    [2, "Humility"],
    [4, "Standstill"],
    [1, "Academy Ruins"],
    [4, "Flooded Strand"],
    [4, "Island"],
    [4, "Faerie Conclave"],
    [2, "Plains"],
    [2, "Polluted Delta"],
    [1, "Godless Shrine"],
    [4, "Hallowed Fountain"],
    [1, "Watery Grave"],
  ]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.main.find(([, name]) => name === "Island")).toEqual([4, "Island"]);
  expect(deck?.main.filter(([, name]) => cardTypes[name] === "Lands").reduce((total, [quantity]) => total + quantity, 0)).toBe(23);
  expect(deck?.cover).toBe("Standstill");
});

test("Landstill preserves the approved 15-card sideboard with three Chills and one Plague", () => {
  const deck = findDeckBySlug("landstill");
  expect(deck?.side).toEqual([[4, "Meddling Mage"], [3, "Chill"], [1, "Engineered Plague"], [1, "Enlightened Tutor"], [3, "Extirpate"], [1, "Pulse of the Fields"], [1, "Return to Dust"], [1, "Slaughter Pact"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Landstill cards have correct types and respect the combined four-copy limit", () => {
  const deck = findDeckBySlug("landstill");
  expect(deck).toBeDefined();
  if (!deck) return;
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...deck.main, ...deck.side]) {
    expect(cardTypes[name], name).toBeDefined();
    expect(bannedCards, name).not.toContain(name);
    counts[name] = (counts[name] ?? 0) + quantity;
  }
  for (const [name, quantity] of Object.entries(counts)) expect(quantity, name).toBeLessThanOrEqual(4);
  for (const name of ["Innocent Blood", "Decree of Justice", "Wrath of God"]) expect(cardTypes[name]).toBe("Sorceries");
  for (const name of ["Brainstorm", "Pulse of the Fields", "Return to Dust", "Slaughter Pact"])
    expect(cardTypes[name]).toBe("Instants");
  expect(cardTypes["Faerie Conclave"]).toBe("Lands");
  expect(cardTypes["Oblivion Stone"]).toBe("Artifacts");
  expect(cardTypes["Humility"]).toBe("Enchantments");
  expect(cardTypes["Porphyry Nodes"]).toBe("Enchantments");
  expect(cardTypes["Standstill"]).toBe("Enchantments");
});


test.each([
  ["doran-junk", "Doran, the Siege Tower", [[4, "Treefolk Harbinger"], [4, "Doran, the Siege Tower"], [4, "Dark Confidant"], [4, "Tarmogoyf"], [3, "Eternal Witness"], [2, "Loxodon Hierarch"], [1, "Chameleon Colossus"], [3, "Smother"], [4, "Vindicate"], [4, "Cabal Therapy"], [2, "Thoughtseize"], [2, "Umezawa's Jitte"], [4, "Windswept Heath"], [4, "Treetop Village"], [2, "Bloodstained Mire"], [2, "Forest"], [2, "Temple Garden"], [2, "Overgrown Tomb"], [1, "Murmuring Bosk"], [1, "Wooded Foothills"], [1, "Polluted Delta"], [1, "Swamp"], [1, "Plains"], [1, "Godless Shrine"], [1, "Shizo, Death's Storehouse"]], [[1, "Loxodon Hierarch"], [1, "Umezawa's Jitte"], [1, "Thoughtseize"], [3, "Pernicious Deed"], [3, "Seal of Primordium"], [3, "Sphere of Law"], [2, "Krosan Grip"], [1, "Nameless Inversion"]]],
  ["teps", "Mind's Desire", [[4, "Seething Song"], [4, "Cabal Ritual"], [4, "Rite of Flame"], [3, "Plunge into Darkness"], [3, "Peer Through Depths"], [4, "Burning Wish"], [3, "Channel the Suns"], [3, "Mind's Desire"], [2, "Tendrils of Agony"], [4, "Lotus Bloom"], [4, "Chromatic Sphere"], [4, "Chromatic Star"], [2, "Chrome Mox"], [4, "Tinder Farm"], [4, "Sulfur Vent"], [3, "Geothermal Crevice"], [3, "Gemstone Mine"], [2, "Irrigation Ditch"]], [[1, "Channel the Suns"], [1, "Mind's Desire"], [1, "Tendrils of Agony"], [3, "Tormod's Crypt"], [3, "Pact of Negation"], [3, "Slaughter Pact"], [1, "Pyroclasm"], [1, "Tranquility"], [1, "Empty the Warrens"]]],
  ["burn", "Keldon Marauders", [[4, "Mogg Fanatic"], [4, "Keldon Marauders"], [4, "Price of Progress"], [4, "Shrapnel Blast"], [4, "Shard Volley"], [3, "Magma Jet"], [2, "Incinerate"], [2, "Chain of Plasma"], [4, "Lava Spike"], [4, "Rift Bolt"], [4, "Sulfuric Vortex"], [4, "Great Furnace"], [3, "Darksteel Citadel"], [3, "Blinkmoth Nexus"], [4, "Barbarian Ring"], [7, "Snow-Covered Mountain"]], [[4, "Pyrostatic Pillar"], [3, "Shattering Spree"], [3, "Flaring Pain"], [3, "Pithing Needle"], [2, "Sun Droplet"]]],
] as const)("%s keeps its supplied 60-card main deck, 15-card sideboard and cover", (slug, cover, main, side) => {
  const deck = findDeckBySlug(slug);
  expect(deck?.main).toEqual(main);
  expect(deck?.side).toEqual(side);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
  expect(deck?.cover).toBe(cover);
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...main, ...side]) {
    expect(cardTypes[name], name).toBeDefined();
    expect(bannedCards, name).not.toContain(name);
    counts[name] = (counts[name] ?? 0) + quantity;
  }
  for (const [name, quantity] of Object.entries(counts)) {
    if (cardTypes[name] === "Lands" && /^(Snow-Covered )?(Plains|Island|Swamp|Mountain|Forest)$/.test(name)) continue;
    expect(quantity, name).toBeLessThanOrEqual(4);
  }
});

test("Burn runs four Price of Progress in place of Spark Elemental", () => {
  const deck = findDeckBySlug("burn");
  expect(deck?.main.find(([, name]) => name === "Price of Progress")).toEqual([4, "Price of Progress"]);
  expect(deck?.main.some(([, name]) => name === "Spark Elemental")).toBe(false);
  expect(deck?.main.some(([, name]) => name === "Lightning Bolt")).toBe(false);
});

test("the three newest decks group their cards under the correct types", () => {
  for (const name of ["Treefolk Harbinger", "Doran, the Siege Tower", "Dark Confidant", "Loxodon Hierarch", "Chameleon Colossus", "Keldon Marauders"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Nameless Inversion", "Cabal Ritual", "Plunge into Darkness", "Pact of Negation", "Price of Progress", "Shrapnel Blast", "Shard Volley", "Magma Jet", "Chain of Plasma", "Flaring Pain"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Rite of Flame", "Channel the Suns", "Mind's Desire", "Tendrils of Agony", "Tranquility", "Empty the Warrens", "Lava Spike", "Shattering Spree"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Seal of Primordium", "Pyrostatic Pillar", "Sulfuric Vortex"]) expect(cardTypes[name], name).toBe("Enchantments");
  for (const name of ["Chromatic Star", "Chromatic Sphere", "Lotus Bloom"]) expect(cardTypes[name], name).toBe("Artifacts");
  for (const name of ["Murmuring Bosk", "Shizo, Death's Storehouse", "Geothermal Crevice", "Gemstone Mine", "Irrigation Ditch", "Snow-Covered Mountain", "Great Furnace", "Darksteel Citadel", "Blinkmoth Nexus"]) expect(cardTypes[name], name).toBe("Lands");
});

 test("Affinity preserves the selected 60/15 list and cover", () => {
  const deck = findDeckBySlug("affinity");
  expect(deck?.main).toEqual([[2, "Blinkmoth Nexus"], [3, "Darksteel Citadel"], [4, "Great Furnace"], [4, "Seat of the Synod"], [1, "Tree of Tales"], [4, "Vault of Whispers"], [4, "Arcbound Ravager"], [4, "Arcbound Worker"], [4, "Frogmite"], [3, "Myr Enforcer"], [4, "Ornithopter"], [3, "Somber Hoverguard"], [2, "Fire // Ice"], [4, "Shrapnel Blast"], [4, "Thoughtcast"], [3, "Chromatic Star"], [3, "Cranial Plating"], [4, "Springleaf Drum"]]);
  expect(deck?.side).toEqual([[2, "Ancient Grudge"], [2, "Delay"], [1, "Myr Enforcer"], [1, "Offalsnout"], [2, "Pithing Needle"], [2, "Seal of Fire"], [3, "Smother"], [2, "Tormod's Crypt"]]);
  expect(deck?.cover).toEqual("Arcbound Ravager");
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
  expect(deck).toBeDefined();
  if (!deck) return;
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...deck.main, ...deck.side]) {
    expect(cardTypes[name], name).toBeDefined();
    expect(bannedCards, name).not.toContain(name);
    counts[name] = (counts[name] ?? 0) + quantity;
  }
  for (const [name, quantity] of Object.entries(counts)) expect(quantity, name).toBeLessThanOrEqual(4);
});

 test("Domain Zoo preserves the selected 60/15 list and cover", () => {
  const deck = findDeckBySlug("domain-zoo");
  expect(deck?.main).toEqual([[4, "Wooded Foothills"], [4, "Tribal Flames"], [4, "Bloodstained Mire"], [4, "Kird Ape"], [4, "Lightning Helix"], [4, "Vindicate"], [4, "Windswept Heath"], [4, "Mogg Fanatic"], [4, "Dark Confidant"], [4, "Grim Lavamancer"], [4, "Tarmogoyf"], [3, "Gaddock Teeg"], [3, "Gaea's Might"], [2, "Isamaru, Hound of Konda"], [1, "Steam Vents"], [1, "Blood Crypt"], [1, "Sacred Foundry"], [1, "Temple Garden"], [1, "Mountain"], [1, "Godless Shrine"], [1, "Stomping Ground"], [1, "Overgrown Tomb"]]);
  expect(deck?.side).toEqual([[1, "Gaddock Teeg"], [4, "Terminate"], [4, "Burrenton Forge-Tender"], [3, "Ancient Grudge"], [3, "Kami of Ancient Law"]]);
  expect(deck?.cover).toEqual("Tribal Flames");
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
  expect(deck).toBeDefined();
  if (!deck) return;
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...deck.main, ...deck.side]) {
    expect(cardTypes[name], name).toBeDefined();
    expect(bannedCards, name).not.toContain(name);
    counts[name] = (counts[name] ?? 0) + quantity;
  }
  for (const [name, quantity] of Object.entries(counts)) expect(quantity, name).toBeLessThanOrEqual(4);
});

test("Affinity and Domain Zoo new cards group by their card types", () => {
  for (const name of ["Ornithopter", "Arcbound Worker", "Offalsnout", "Kird Ape", "Isamaru, Hound of Konda", "Burrenton Forge-Tender", "Kami of Ancient Law"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Delay", "Lightning Helix", "Gaea's Might", "Terminate"]) expect(cardTypes[name], name).toBe("Instants");
  for (const name of ["Tribal Flames"]) expect(cardTypes[name], name).toBe("Sorceries");
  for (const name of ["Springleaf Drum"]) expect(cardTypes[name], name).toBe("Artifacts");
});


test("Solitary keeps the approved 60-card main deck and replacements", () => {
  const deck = findDeckBySlug("solitary-enchantress");
  expect(deck?.main).toEqual([[4, "Argothian Enchantress"], [2, "Enlightened Tutor"], [1, "Holistic Wisdom"], [1, "Mistveil Plains"], [4, "Enchantress's Presence"], [4, "Sterling Grove"], [3, "Ghostly Prison"], [1, "Sacred Mesa"], [4, "Utopia Sprawl"], [1, "Words of War"], [4, "Wild Growth"], [3, "Solitary Confinement"], [4, "Exploration"], [1, "Karmic Justice"], [2, "Oblivion Ring"], [4, "Windswept Heath"], [4, "Plains"], [1, "Temple Garden"], [1, "Stomping Ground"], [11, "Forest"]]);
  expect(deck?.main.reduce((total, [quantity]) => total + quantity, 0)).toBe(60);
  expect(deck?.cover).toBe("Argothian Enchantress");
});

test("Solitary keeps the approved 15-card sideboard replacements", () => {
  const deck = findDeckBySlug("solitary-enchantress");
  expect(deck?.side).toEqual([[1, "Sacred Ground"], [1, "Choke"], [1, "Porphyry Nodes"], [1, "Rule of Law"], [1, "Suppression Field"], [1, "Xantid Swarm"], [2, "Story Circle"], [2, "Circle of Protection: Red"], [1, "Aegis of Honor"], [1, "Ground Seal"], [1, "Wheel of Sun and Moon"], [1, "Solitary Confinement"], [1, "Blood Moon"]]);
  expect(deck?.side.reduce((total, [quantity]) => total + quantity, 0)).toBe(15);
});

test("Solitary avoids banned cards and respects combined copy limits", () => {
  const deck = findDeckBySlug("solitary-enchantress");
  expect(deck).toBeDefined();
  if (!deck) return;
  const counts: Record<string, number> = {};
  for (const [quantity, name] of [...deck.main, ...deck.side]) {
    expect(bannedCards, name).not.toContain(name);
    expect(["Elephant Grass", "Sigil of the Empty Throne", "Leyline of Sanctity", "Phyrexian Unlife", "City of Solitude"], name).not.toContain(name);
    expect(cardTypes[name], name).toBeDefined();
    counts[name] = (counts[name] ?? 0) + quantity;
  }
  expect(counts["Solitary Confinement"]).toBe(4);
  for (const [name, quantity] of Object.entries(counts)) {
    if (name === "Forest" || name === "Plains") continue;
    expect(quantity, name).toBeLessThanOrEqual(4);
  }
});

test("new Enchantress cards have accurate card types", () => {
  for (const name of ["Argothian Enchantress", "Xantid Swarm"]) expect(cardTypes[name], name).toBe("Creatures");
  for (const name of ["Holistic Wisdom", "Enchantress's Presence", "Sterling Grove", "Ghostly Prison", "Sacred Mesa", "Utopia Sprawl", "Words of War", "Wild Growth", "Karmic Justice", "Oblivion Ring", "Sacred Ground", "Rule of Law", "Suppression Field", "Story Circle", "Circle of Protection: Red", "Aegis of Honor", "Ground Seal", "Wheel of Sun and Moon"]) expect(cardTypes[name], name).toBe("Enchantments");
  for (const name of ["Mistveil Plains"]) expect(cardTypes[name], name).toBe("Lands");
});

 test("Solitary preserves its previous shared link after the rename", () => {
  expect(findDeckBySlug("solitary")?.name).toBe("Solitary");
  expect(findDeckBySlug("solitary-enchantress")).toBe(findDeckBySlug("solitary"));
});

test("Dredge has a legal 60-card main deck and 15-card sideboard", () => {
  const deck = findDeckBySlug("dredge")!;
  expect(deck.main.reduce((sum, [n]) => sum + n, 0)).toBe(60);
  expect(deck.side.reduce((sum, [n]) => sum + n, 0)).toBe(15);
  for (const [, name] of [...deck.main, ...deck.side]) {
    expect(bannedCards).not.toContain(name);
    expect(cardTypes[name]).toBeDefined();
  }
});

test("Faeries features Mistbind Clique and swaps all four Mana Leaks for Counterspell", () => {
  const deck = findDeckBySlug("faeries")!;
  expect(deck.category).toBe("classic");
  expect(deck.cover).toBe("Mistbind Clique");
  expect(deck.main).toContainEqual([3, "Mistbind Clique"]);
  expect(deck.main).toContainEqual([4, "Counterspell"]);
  expect(deck.main.some(([, name]) => name === "Mana Leak")).toBe(false);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("UG Madness keeps Siron’s three Dazes and fetches Breeding Pool with both fetchlands", () => {
  const deck = findDeckBySlug("ug-madness")!;
  expect(deck.category).toBe("classic");
  expect(deck.cover).toBe("Wild Mongrel");
  expect(deck.main).toContainEqual([3, "Daze"]);
  expect(deck.main.filter(([, name]) => cardTypes[name] === "Lands")).toEqual([
    [4, "Breeding Pool"], [4, "Flooded Strand"], [4, "Wooded Foothills"], [5, "Island"], [3, "Forest"],
  ]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("Heartbeat keeps Szura’s basic lands and Cunning Wish targets", () => {
  const deck = findDeckBySlug("heartbeat")!;
  expect(deck.category).toBe("classic");
  expect(deck.cover).toBe("Heartbeat of Spring");
  expect(deck.main.filter(([, name]) => cardTypes[name] === "Lands")).toEqual([
    [10, "Forest"], [10, "Island"], [1, "Swamp"],
  ]);
  expect(deck.main).toContainEqual([3, "Cunning Wish"]);
  for (const name of ["Brain Freeze", "Early Harvest"]) {
    expect(deck.main).toContainEqual([2, name]);
    expect(deck.side).toContainEqual([1, name]);
  }
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("Mono Black splits removal between its 60-card main deck and 15-card sideboard", () => {
  const deck = findDeckBySlug("mono-black")!;
  expect(deck.category).toBe("brew");
  expect(deck.main).toContainEqual([1, "Tombstalker"]);
  expect(deck.main).toContainEqual([4, "Smother"]);
  expect(deck.main).toContainEqual([2, "Snuff Out"]);
  expect(deck.main).toContainEqual([1, "Diabolic Edict"]);
  expect(deck.side).toEqual([
    [4, "Engineered Plague"], [3, "Pithing Needle"], [2, "Snuff Out"],
    [2, "Diabolic Edict"], [4, "Withered Wretch"],
  ]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("Swans Combo keeps the Worlds 2008 combo and both Mana Leaks", () => {
  const deck = findDeckBySlug("swans-combo")!;
  expect(deck.category).toBe("classic");
  expect(deck.cover).toBe("Swans of Bryn Argoll");
  expect(deck.main).toContainEqual([4, "Swans of Bryn Argoll"]);
  expect(deck.main).toContainEqual([4, "Chain of Plasma"]);
  expect(deck.main).toContainEqual([1, "Conflagrate"]);
  expect(deck.main).toContainEqual([2, "Simian Spirit Guide"]);
  expect(deck.main).toContainEqual([2, "Mana Leak"]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("Elves! replaces Doise’s three Elvish Visionaries with Multani’s Acolytes", () => {
  const deck = findDeckBySlug("elves")!;
  expect(deck.name).toBe("Elves!");
  expect(deck.category).toBe("classic");
  expect(deck.cover).toBe("Nettle Sentinel");
  expect(deck.main).toContainEqual([3, "Multani's Acolyte"]);
  expect(deck.main).toContainEqual([1, "Mirror Entity"]);
  expect([...deck.main, ...deck.side].some(([, name]) => name === "Elvish Visionary")).toBe(false);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("Aggro Loam keeps LSV’s 2007 Extended threats, Ghost Quarters and Burning Wish targets", () => {
  const deck = findDeckBySlug("aggro-loam")!;
  expect(deck.category).toBe("classic");
  expect(deck.cover).toBe("Terravore");
  expect(deck.main).toContainEqual([4, "Terravore"]);
  expect(deck.main).toContainEqual([4, "Dark Confidant"]);
  expect(deck.main).toContainEqual([2, "Ghost Quarter"]);
  expect(deck.main).toContainEqual([4, "Burning Wish"]);
  expect(deck.main).toContainEqual([3, "Life from the Loam"]);
  expect(deck.main).toContainEqual([2, "Devastating Dreams"]);
  expect(deck.side).toContainEqual([1, "Life from the Loam"]);
  expect(deck.side).toContainEqual([1, "Devastating Dreams"]);
  expect(deck.side).toContainEqual([3, "Ravenous Baloth"]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("Martyr Proc keeps Honigmann’s lifegain engine and sideboard splashes", () => {
  const deck = findDeckBySlug("martyr-proc")!;
  expect(deck.category).toBe("classic");
  expect(deck.archetype).toBe("Control");
  expect(deck.colors).toBe("W");
  expect(deck.cover).toBe("Martyr of Sands");
  expect(deck.main).toContainEqual([4, "Martyr of Sands"]);
  expect(deck.main).toContainEqual([2, "Proclamation of Rebirth"]);
  expect(deck.main).toContainEqual([4, "Eternal Dragon"]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side).toEqual([
    [2, "Angel's Grace"], [3, "Boil"], [3, "Disenchant"],
    [2, "Exalted Angel"], [3, "Extirpate"], [2, "Gilded Light"],
  ]);
});

test("Dragon Stompy replaces the banned lands with Crystal Vein and Gemstone Caverns", () => {
  const deck = findDeckBySlug("dragon-stompy")!;
  expect(deck.category).toBe("brew");
  expect(deck.main.filter(([, name]) => cardTypes[name] === "Lands")).toEqual([
    [4, "Crystal Vein"], [3, "Gemstone Caverns"], [11, "Mountain"],
  ]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
  for (const [, name] of [...deck.main, ...deck.side]) expect(bannedCards).not.toContain(name);
});

test("Mirari's Wake keeps the Verge mana base, Intuition piles and Cunning Wish targets", () => {
  const deck = findDeckBySlug("miraris-wake")!;
  expect(deck.category).toBe("brew");
  expect(deck.cover).toBe("Mirari's Wake");
  expect(deck.main).toContainEqual([4, "Krosan Verge"]);
  expect(deck.main).toContainEqual([4, "Mana Leak"]);
  expect(deck.main).toContainEqual([2, "Intuition"]);
  expect(deck.main).toContainEqual([4, "Accumulated Knowledge"]);
  expect(deck.main).toContainEqual([3, "Moment's Peace"]);
  expect(deck.main).toContainEqual([1, "Engineered Explosives"]);
  expect(deck.main).toContainEqual([2, "Cunning Wish"]);
  expect(deck.side.filter(([, name]) => cardTypes[name] === "Instants")).toEqual([
    [1, "Hunting Pack"], [1, "Stroke of Genius"], [1, "Forbid"], [1, "Stifle"],
    [1, "Krosan Grip"], [1, "Echoing Truth"], [1, "Pulse of the Fields"],
  ]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});

test("MUD pairs Metalworker with Staff and splits Trinisphere across both boards", () => {
  const deck = findDeckBySlug("mud")!;
  expect(deck).toMatchObject({ category: "brew", archetype: "Prison/Combo", colors: "U", cover: "Metalworker" });
  expect(deck.main).toEqual(expect.arrayContaining([
    [4, "Metalworker"], [3, "Staff of Domination"], [4, "Fabricate"], [1, "Goblin Cannon"],
    [4, "Saprazzan Skerry"], [4, "Crystal Vein"], [3, "Trinisphere"],
  ]));
  expect(deck.side).toContainEqual([1, "Trinisphere"]);
  expect(deck.main.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(60);
  expect(deck.side.reduce((sum, [quantity]) => sum + quantity, 0)).toBe(15);
});
