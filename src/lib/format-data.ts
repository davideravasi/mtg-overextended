export const bannedCards = [
  "Academy Rector", "Aether Vial", "Ancient Tomb", "Brainstorm", "Dark Ritual", "Earthcraft", "Flash", "Gaea's Cradle", "Goblin Lackey",
  "Goblin Recruiter", "Grim Monolith", "Gush", "Hermit Druid", "Hypergenesis", "Lotus Petal",
  "Memory Jar", "Oath of Druids", "Replenish", "Sensei's Divining Top", "Serra's Sanctum",
  "Show and Tell", "Simian Spirit Guide", "Sol Ring", "Survival of the Fittest", "Time Spiral", "Tinker",
  "Tolarian Academy", "Windfall", "Yawgmoth's Bargain", "Yawgmoth's Will",
];

export const legalSets: { block: string; sets: { name: string; code: string; scryfallCode?: string }[] }[] = [
  { block: "Tempest block", sets: [{ name: "Tempest", code: "tmp" }, { name: "Stronghold", code: "sth" }, { name: "Exodus", code: "exo" }] },
  { block: "Urza block", sets: [{ name: "Urza's Saga", code: "usg" }, { name: "Urza's Legacy", code: "ulg" }, { name: "Urza's Destiny", code: "uds" }] },
  { block: "Masques block", sets: [{ name: "Mercadian Masques", code: "mmq" }, { name: "Nemesis", code: "nem" }, { name: "Prophecy", code: "pcy" }] },
  { block: "Invasion block", sets: [{ name: "Invasion", code: "inv" }, { name: "Planeshift", code: "pls" }, { name: "Apocalypse", code: "apc" }] },
  { block: "Odyssey block", sets: [{ name: "Odyssey", code: "ody" }, { name: "Torment", code: "tor" }, { name: "Judgment", code: "jud" }] },
  { block: "Onslaught block", sets: [{ name: "Onslaught", code: "ons" }, { name: "Legions", code: "lgn" }, { name: "Scourge", code: "scg" }] },
  { block: "Mirrodin block", sets: [{ name: "Mirrodin", code: "mrd" }, { name: "Darksteel", code: "dst" }, { name: "Fifth Dawn", code: "5dn" }] },
  { block: "Kamigawa block", sets: [{ name: "Champions of Kamigawa", code: "chk" }, { name: "Betrayers of Kamigawa", code: "bok" }, { name: "Saviors of Kamigawa", code: "sok" }] },
  { block: "Ravnica block", sets: [{ name: "Ravnica: City of Guilds", code: "rav" }, { name: "Guildpact", code: "gpt" }, { name: "Dissension", code: "dis" }, { name: "Coldsnap", code: "csp" }] },
  { block: "Time Spiral block", sets: [{ name: "Time Spiral", code: "tsp" }, { name: "Planar Chaos", code: "plc" }, { name: "Future Sight", code: "fut" }] },
  { block: "Lorwyn & Shadowmoor", sets: [{ name: "Lorwyn", code: "lrw" }, { name: "Morningtide", code: "mor" }, { name: "Shadowmoor", code: "shm" }, { name: "Eventide", code: "eve" }] },
  { block: "Core sets", sets: [{ name: "Sixth Edition", code: "6ed" }, { name: "Seventh Edition", code: "7ed" }, { name: "Eighth Edition", code: "8ed" }, { name: "Ninth Edition", code: "9ed" }, { name: "Tenth Edition", code: "10e" }] },
  { block: "Extras", sets: [{ name: "Judge Gift Cards 2005", code: "star", scryfallCode: "j05" }] },
];

export type Deck = { name: string; archetype: string; colors: string; description?: string; cover?: string; main: [number, string][]; side: [number, string][] };

export const decks: Deck[] = [
  {
    name: "Eternal Garden", archetype: "Lands", colors: "RGUW",
    description: 'Eternal Garden, or “Lands”, is a famous Legacy archetype that started seeing play with the printing of Life from the Loam. Without access to many of Magic: The Gathering’s earliest sets, the deck loses part of its oppressive prison power, but it remains playable thanks to alternative ways to lock down the combat step.',
    main: [[4,"Manabond"],[4,"Exploration"],[4,"Life from the Loam"],[1,"Crucible of Worlds"],[3,"Gamble"],[2,"Intuition"],[1,"Engineered Explosives"],[4,"Mishra's Factory"],[1,"Treetop Village"],[1,"Nantuko Monastery"],[4,"Rishadan Port"],[4,"Wasteland"],[4,"Tranquil Thicket"],[1,"Kor Haven"],[1,"Prahv, Spires of Order"],[2,"Quicksand"],[1,"Kher Keep"],[1,"Petrified Field"],[1,"Barbarian Ring"],[1,"Nomad Stadium"],[1,"Academy Ruins"],[3,"Mox Diamond"],[3,"Stomping Ground"],[1,"Temple Garden"],[3,"Breeding Pool"],[2,"Windswept Heath"],[2,"Wooded Foothills"]],
    side: [[4,"Leyline of the Void"],[1,"Pithing Needle"],[1,"Seismic Assault"],[3,"Krosan Grip"],[4,"Chalice of the Void"],[1,"Ray of Revelation"],[1,"Firebolt"]],
  },
  {
    name: "Aluren", archetype: "Combo", colors: "UGB", cover: "Aluren",
    description: "Aluren is a blue-green-black combo deck built around the card of the same name. The goal is to get Aluren into play with Cavern Harpy, Man-o'-War and Spike Feeder in hand. In Overextended, Vampiric Tutor and Intuition help the deck find its key pieces.\n\nThis list recreates the Extended Aluren deck that rotated out of the metagame in 2006. Further innovation was developed between 2006 and 2008, so you can find more inspiration in this [article](https://articles.starcitygames.com/articles/innovations-innovator-aluren-quite-possibly-the-most-powerful-deck-in-legacy/). Note that Imperial Recruiter is not legal in Overextended, but the core concept remains the same.",
    main: [[4,"Breeding Pool"],[1,"Overgrown Tomb"],[4,"Forest"],[4,"Havenwood Battleground"],[3,"Island"],[4,"Polluted Delta"],[1,"Swamp"],[2,"Yavimaya Coast"],[1,"Auriok Champion"],[4,"Birds of Paradise"],[3,"Cavern Harpy"],[1,"Cloud of Faeries"],[1,"Eternal Witness"],[3,"Raven Familiar"],[4,"Wall of Blossoms"],[4,"Ponder"],[4,"Intuition"],[4,"Cabal Therapy"],[4,"Living Wish"],[4,"Aluren"]],
    side: [[1,"Auriok Champion"],[1,"Cavern Harpy"],[3,"Eternal Witness"],[1,"Genesis"],[1,"Gilded Drake"],[1,"Maggot Carrier"],[1,"Masticore"],[1,"Raven Familiar"],[1,"Stern Proctor"],[4,"Pernicious Deed"]],
  },
  {
    name: "Psychatog", archetype: "Control", colors: "UB",
    main: [[4,"Psychatog"],[4,"Fact or Fiction"],[4,"Counterspell"],[4,"Mana Leak"],[4,"Cunning Wish"],[4,"Deep Analysis"],[3,"Accumulated Knowledge"],[3,"Smother"],[2,"Chainer's Edict"],[2,"Engineered Explosives"],[2,"Moment's Peace"],[4,"Polluted Delta"],[4,"Underground River"],[4,"Watery Grave"],[2,"Darkwater Catacombs"],[7,"Island"],[3,"Swamp"]],
    side: [[3,"Duress"],[3,"Coffin Purge"],[3,"Pernicious Deed"],[2,"Echoing Truth"],[2,"Haunting Echoes"],[2,"Ravenous Baloth"]],
  },
  {
    name: "Red Deck Wins", archetype: "Aggro", colors: "R",
    main: [[4,"Grim Lavamancer"],[4,"Blistering Firecat"],[4,"Keldon Marauders"],[4,"Spark Elemental"],[4,"Firebolt"],[4,"Rift Bolt"],[4,"Incinerate"],[4,"Lava Dart"],[4,"Sulfuric Vortex"],[3,"Seal of Fire"],[21,"Mountain"]],
    side: [[4,"Flametongue Kavu"],[3,"Molten Rain"],[4,"Pithing Needle"],[4,"Shatter"]],
  },
  {
    name: "Affinity", archetype: "Aggro", colors: "UBR",
    main: [[4,"Arcbound Ravager"],[4,"Frogmite"],[4,"Myr Enforcer"],[4,"Disciple of the Vault"],[4,"Somber Hoverguard"],[4,"Atog"],[4,"Thoughtcast"],[4,"Cranial Plating"],[4,"Chromatic Sphere"],[2,"Welding Jar"],[4,"Seat of the Synod"],[4,"Vault of Whispers"],[4,"Great Furnace"],[4,"Darksteel Citadel"],[3,"Glimmervoid"],[3,"Blinkmoth Nexus"]],
    side: [[3,"Duress"],[4,"Echoing Truth"],[4,"Pithing Needle"],[4,"Chalice of the Void"]],
  },
];

export type CardType = "Creatures" | "Instants" | "Sorceries" | "Enchantments" | "Artifacts" | "Lands";

export const cardTypeOrder: CardType[] = ["Creatures", "Instants", "Sorceries", "Enchantments", "Artifacts", "Lands"];

const typeGroups: Record<CardType, string[]> = {
  Creatures: ["Auriok Champion", "Birds of Paradise", "Cavern Harpy", "Cloud of Faeries", "Eternal Witness", "Raven Familiar", "Wall of Blossoms", "Genesis", "Gilded Drake", "Maggot Carrier", "Stern Proctor", "Arcbound Ravager", "Atog", "Blistering Firecat", "Disciple of the Vault", "Flametongue Kavu", "Frogmite", "Grim Lavamancer", "Keldon Marauders", "Myr Enforcer", "Psychatog", "Ravenous Baloth", "Somber Hoverguard", "Spark Elemental"],
  Instants: ["Brainstorm", "Ponder", "Intuition", "Krosan Grip", "Ray of Revelation", "Accumulated Knowledge", "Coffin Purge", "Counterspell", "Cunning Wish", "Echoing Truth", "Fact or Fiction", "Incinerate", "Lava Dart", "Mana Leak", "Moment's Peace", "Shatter", "Smother"],
  Sorceries: ["Cabal Therapy", "Living Wish", "Life from the Loam", "Gamble", "Chainer's Edict", "Deep Analysis", "Duress", "Firebolt", "Haunting Echoes", "Molten Rain", "Rift Bolt", "Thoughtcast"],
  Enchantments: ["Aluren", "Manabond", "Exploration", "Leyline of the Void", "Seismic Assault", "Pernicious Deed", "Seal of Fire", "Sulfuric Vortex"],
  Artifacts: ["Masticore", "Crucible of Worlds", "Mox Diamond", "Chalice of the Void", "Chromatic Sphere", "Cranial Plating", "Engineered Explosives", "Pithing Needle", "Welding Jar"],
  Lands: ["Overgrown Tomb", "Forest", "Havenwood Battleground", "Yavimaya Coast", "Mishra's Factory", "Treetop Village", "Nantuko Monastery", "Rishadan Port", "Wasteland", "Tranquil Thicket", "Kor Haven", "Prahv, Spires of Order", "Desert", "Quicksand", "Kher Keep", "Petrified Field", "Barbarian Ring", "Nomad Stadium", "Academy Ruins", "Stomping Ground", "Temple Garden", "Breeding Pool", "Windswept Heath", "Wooded Foothills", "Blinkmoth Nexus", "Darksteel Citadel", "Darkwater Catacombs", "Glimmervoid", "Great Furnace", "Island", "Mountain", "Polluted Delta", "Seat of the Synod", "Swamp", "Underground River", "Vault of Whispers", "Watery Grave"],
};

/** Card type used to group visual decklists. Add new deck cards here. */
export const cardTypes: Record<string, CardType> = Object.fromEntries(
  cardTypeOrder.flatMap((type) => typeGroups[type].map((name) => [name, type])),
);
