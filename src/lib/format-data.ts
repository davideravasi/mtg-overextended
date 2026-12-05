export const bannedCards = [
  "Ancient Tomb", "Dark Ritual", "Earthcraft", "Flash", "Gaea's Cradle", "Goblin Lackey",
  "Goblin Recruiter", "Grim Monolith", "Gush", "Hermit Druid", "Hypergenesis", "Lotus Petal",
  "Memory Jar", "Oath of Druids", "Replenish", "Sensei's Divining Top", "Serra's Sanctum",
  "Simian Spirit Guide", "Sol Ring", "Survival of the Fittest", "Time Spiral", "Tinker",
  "Tolarian Academy", "Windfall", "Yawgmoth's Bargain", "Yawgmoth's Will",
];

export const legalSets: { block: string; sets: string[] }[] = [
  { block: "Tempest block", sets: ["Exodus"] },
  { block: "Urza block", sets: ["Urza's Saga", "Urza's Legacy", "Urza's Destiny"] },
  { block: "Masques block", sets: ["Mercadian Masques", "Nemesis", "Prophecy"] },
  { block: "Invasion block", sets: ["Invasion", "Planeshift", "Apocalypse"] },
  { block: "Odyssey block", sets: ["Odyssey", "Torment", "Judgment"] },
  { block: "Onslaught block", sets: ["Onslaught", "Legions", "Scourge"] },
  { block: "Mirrodin block", sets: ["Mirrodin", "Darksteel", "Fifth Dawn"] },
  { block: "Kamigawa block", sets: ["Champions of Kamigawa", "Betrayers of Kamigawa", "Saviors of Kamigawa"] },
  { block: "Ravnica block", sets: ["Ravnica: City of Guilds", "Guildpact", "Dissension", "Coldsnap"] },
  { block: "Time Spiral block", sets: ["Time Spiral", "Planar Chaos", "Future Sight"] },
  { block: "Lorwyn & Shadowmoor", sets: ["Lorwyn", "Morningtide", "Shadowmoor", "Eventide"] },
  { block: "Core sets", sets: ["Sixth Edition", "Seventh Edition", "Eighth Edition", "Ninth Edition", "Tenth Edition"] },
  { block: "Extras", sets: ["Judge Gift Cards 2005 (Regrowth, Mishra's Factory)", "World Championship Decks (gold border)", "Collectors' / International Edition"] },
];

export type Deck = { name: string; archetype: string; colors: string; main: [number, string][]; side: [number, string][] };

export const decks: Deck[] = [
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
