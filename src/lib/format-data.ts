export const bannedCards = [
  "Aether Vial",
  "Ancient Tomb",
  "City of Traitors",
  "Dark Ritual",
  "Disciple of the Vault",
  "Dread Return",
  "Earthcraft",
  "Entomb",
  "Flash",
  "Frantic Search",
  "Gaea's Cradle",
  "Goblin Lackey",
  "Goblin Recruiter",
  "Grim Monolith",
  "Gush",
  "Hermit Druid",
  "Lotus Petal",
  "Memory Jar",
  "Mox Diamond",
  "Oath of Druids",
  "Parallax Tide",
  "Replenish",
  "Sensei's Divining Top",
  "Serra's Sanctum",
  "Skullclamp",
  "Survival of the Fittest",
  "Time Spiral",
  "Tinker",
  "Tolarian Academy",
  "Windfall",
  "Yawgmoth's Bargain",
  "Yawgmoth's Will",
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
  { block: "Time Spiral block", sets: [
    { name: "Time Spiral", code: "tsp" },
    // The timeshifted cards share the Time Spiral symbol but have their own Scryfall set.
    { name: "Time Spiral Timeshifted", code: "tsp", scryfallCode: "tsb" },
    { name: "Planar Chaos", code: "plc" },
    { name: "Future Sight", code: "fut" },
  ] },
  { block: "Lorwyn & Shadowmoor", sets: [{ name: "Lorwyn", code: "lrw" }, { name: "Morningtide", code: "mor" }, { name: "Shadowmoor", code: "shm" }, { name: "Eventide", code: "eve" }] },
  { block: "Core sets", sets: [{ name: "Sixth Edition", code: "6ed" }, { name: "Seventh Edition", code: "7ed" }, { name: "Eighth Edition", code: "8ed" }, { name: "Ninth Edition", code: "9ed" }, { name: "Tenth Edition", code: "10e" }] },
];

export const cardPoolSets = legalSets.flatMap(({ sets }) =>
  sets.map(({ name, code, scryfallCode }) => ({ name, code: scryfallCode ?? code })),
);

const deckCategories = [
  {
    id: "classic",
    title: "Extended Classics",
    description: "Revisit the decks that defined Extended from 1997 to 2008, adapted where needed for Overextended’s card pool and banlist.",
  },
  {
    id: "brew",
    title: "Overextended Brews",
    description: "What can you build with both Extended eras in one card pool? These experimental lists draw inspiration from Legacy and other formats.",
  },
] as const;

export type Deck = {
  name: string;
  category: (typeof deckCategories)[number]["id"];
  archetype: string;
  colors: string;
  description?: string;
  cover?: string;
  /** Earlier ?deck= values that must keep opening this deck after a rename. */
  aliases?: string[];
  main: [number, string][];
  side: [number, string][];
};

const deckCatalog: Deck[] = [
  {
    name: "Eternal Garden", archetype: "Prison", colors: "RGUW",
    category: "brew",
    description: 'Eternal Garden, or “Lands”, is a famous Legacy archetype that started seeing play with the printing of Life from the Loam. Without access to many of Magic: The Gathering’s earliest sets, the deck loses part of its oppressive prison power, but it remains playable thanks to alternative ways to lock down the combat step.',
    main: [[4,"Manabond"],[4,"Exploration"],[4,"Life from the Loam"],[3,"Crucible of Worlds"],[3,"Intuition"],[3,"Engineered Explosives"],[4,"Treetop Village"],[1,"Nantuko Monastery"],[4,"Rishadan Port"],[4,"Wasteland"],[3,"Tranquil Thicket"],[1,"Kor Haven"],[1,"Ghost Quarter"],[1,"Prahv, Spires of Order"],[3,"Quicksand"],[1,"Barbarian Ring"],[1,"Nomad Stadium"],[1,"Academy Ruins"],[1,"Mindslaver"],[3,"Stomping Ground"],[1,"Temple Garden"],[3,"Breeding Pool"],[2,"Windswept Heath"],[2,"Wooded Foothills"],[1,"Forest"],[1,"Island"]],
    side: [[4,"Leyline of the Void"],[1,"Pithing Needle"],[1,"Seismic Assault"],[3,"Krosan Grip"],[4,"Chalice of the Void"],[1,"Ray of Revelation"],[1,"Firebolt"]],
  },
  {
    name: "Aluren", archetype: "Combo", colors: "UGB", cover: "Aluren",
    category: "classic",
    description: "Aluren is a blue-green-black combo deck built around the card of the same name. The goal is to get Aluren into play with Cavern Harpy, Man-o'-War and Spike Feeder in hand. In Overextended, Vampiric Tutor and Intuition help the deck find its key pieces.\n\nThis list recreates the Extended Aluren deck that rotated out of the metagame in 2006. Further innovation was developed between 2006 and 2008, so you can find more inspiration in this [article](https://articles.starcitygames.com/articles/innovations-innovator-aluren-quite-possibly-the-most-powerful-deck-in-legacy/). Note that Imperial Recruiter is not legal in Overextended, but the core concept remains the same.",
    main: [[4,"Breeding Pool"],[1,"Overgrown Tomb"],[4,"Forest"],[4,"Havenwood Battleground"],[3,"Island"],[4,"Polluted Delta"],[1,"Swamp"],[2,"Yavimaya Coast"],[1,"Auriok Champion"],[4,"Birds of Paradise"],[1,"Cavern Harpy"],[1,"Cloud of Faeries"],[2,"Dream Stalker"],[1,"Eternal Witness"],[3,"Raven Familiar"],[4,"Wall of Blossoms"],[4,"Ponder"],[4,"Intuition"],[4,"Cabal Therapy"],[4,"Living Wish"],[4,"Aluren"]],
    side: [[1,"Auriok Champion"],[1,"Cavern Harpy"],[3,"Eternal Witness"],[1,"Genesis"],[1,"Gilded Drake"],[1,"Maggot Carrier"],[1,"Masticore"],[1,"Raven Familiar"],[1,"Stern Proctor"],[4,"Pernicious Deed"]],
  },
  {
    name: "Enduring Ideal", archetype: "Combo", colors: "WUBRG", cover: "Enduring Ideal",
    category: "classic",
    description: "Ideal is an iconic Extended deck that uses combo pieces to assemble a winning board state, with Enduring Ideal as its centerpiece. Lotus Bloom and Pentad Prism accelerate its mana production, allowing it to cast Enduring Ideal as quickly as possible. Once it resolves, the deck can search for powerful enchantments such as Form of the Dragon, Solitary Confinement, Dovescape, and Honden of Seeing Winds and put them directly onto the battlefield to lock down the opponent and secure victory. Orim's Chant and Pernicious Deed provide disruption to control the game and protect the combo.",
    main: [[4, "Orim's Chant"], [4, "Seething Song"], [4, "Lotus Bloom"], [4, "Tinder Farm"], [4, "Windswept Heath"], [4, "Pentad Prism"], [4, "Burning Wish"], [2, "Ponder"], [2, "Peer Through Depths"], [3, "Enduring Ideal"], [3, "Ancient Spring"], [3, "Sacred Foundry"], [3, "Form of the Dragon"], [3, "Sulfur Vent"], [3, "Solitary Confinement"], [2, "Godless Shrine"], [2, "Dovescape"], [1, "Pernicious Deed"], [1, "Boseiju, Who Shelters All"], [1, "City of Brass"], [1, "Honden of Seeing Winds"], [1, "Mikokoro, Center of the Sea"], [1, "Plains"]],
    side: [[1, "Enduring Ideal"], [4, "Leyline of the Void"], [3, "Sphere of Law"], [2, "Tormod's Crypt"], [1, "Cranial Extraction"], [1, "Vindicate"], [1, "Pyroclasm"], [1, "Morningtide"], [1, "Shatterstorm"]],
  },
  {
    name: "Merfolk", archetype: "Tempo", colors: "U", cover: "Lord of Atlantis",
    category: "brew",
    description: "Merfolk became an iconic deck during the Lorwyn cycle. The list presented here is focused on mana denying the opponent via Stifle, Wasteland and Back to Basics. Other variations of the deck play Mutavault and Rishadan Port instead.",
    main: [[3,"Back to Basics"],[4,"Ponder"],[4,"Cursecatcher"],[4,"Daze"],[4,"Counterspell"],[12,"Island"],[4,"Lord of Atlantis"],[4,"Merrow Reejerey"],[4,"Polluted Delta"],[4,"Silvergill Adept"],[3,"Stifle"],[2,"Tidal Warrior"],[1,"Tidings"],[1,"Kira, Great Glass-Spinner"],[2,"Umezawa's Jitte"],[4,"Wasteland"]],
    side: [[1,"Back to Basics"],[2,"Engineered Explosives"],[1,"Mirrorweave"],[2,"Pithing Needle"],[4,"Psionic Blast"],[1,"Tormod's Crypt"],[4,"Thorn of Amethyst"]],
  },
  {
    name: "Painter", archetype: "Control/Combo", colors: "URG", cover: "Painter's Servant",
    category: "brew",
    description:
      "Painter Grindstone is a classic combo deck that wins by milling the opponent's entire library with Painter's Servant and Grindstone on the battlefield. With Red Elemental Blast and Pyroblast outside the Overextended card pool, this version relies on blue countermagic to protect the combo. Shock lands give Engineered Explosives access to additional colors.\n\nBrainstorm helps find either half of the combo. You can put spare cards back on top of your library, then shuffle them away when you search for Grindstone with Trinket Mage.",
    main: [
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
    ],
    side: [[1,"Sower of Temptation"],[4,"Chill"],[2,"Spell Snare"],[3,"Firespout"],[1,"Threads of Disloyalty"],[1,"Meekstone"],[3,"Tormod's Crypt"]],
  },
  {
    name: "Welder Midrange", archetype: "Midrange", colors: "RG", cover: "Goblin Welder",
    category: "brew",
    description: "The deck uses Mulch to fill the graveyard with reanimation targets while locking the opponent down with Tangle Wire, Trinisphere, and Smokestack. Myr Servitor provides a recurring blocker that keeps returning as long as the opponent cannot disrupt the graveyard.",
    main: [[4, "Birds of Paradise"], [4, "Wall of Roots"], [4, "Goblin Welder"], [4, "Myr Servitor"], [1, "Scryb Ranger"], [1, "Llanowar Elves"], [1, "Razormane Masticore"], [1, "Genesis"], [1, "Solemn Simulacrum"], [1, "Sundering Titan"], [1, "Platinum Angel"], [1, "Triskelavus"], [4, "Tangle Wire"], [2, "Trinisphere"], [2, "Smokestack"], [1, "Sword of Fire and Ice"], [4, "Chord of Calling"], [4, "Mulch"], [3, "Mountain"], [4, "Wooded Foothills"], [4, "Stomping Ground"], [1, "Yavimaya Hollow"], [2, "Karplusan Forest"], [5, "Forest"]],
    side: [[2, "Blood Moon"], [2, "Pithing Needle"], [2, "Choke"], [2, "Tormod's Crypt"], [2, "Sun Droplet"], [2, "Pyroclasm"], [1, "Compost"], [1, "Viridian Shaman"], [1, "Ensnaring Bridge"]],
  },
  {
    name: "Rock", archetype: "Midrange", colors: "BG", cover: "Recurring Nightmare",
    category: "classic",
    description: "Rock is a classic midrange archetype from the era. Some versions ran Death Cloud, while others splashed white for Loxodon Hierarch. The list presented here is the classic black-green version built around Recurring Nightmare and Vampiric Tutor that won Grand Prix Seattle in 2005, with a few updates from sets released in the years that followed.",
    main: [[3, "Eternal Witness"], [2, "Kitchen Finks"], [1, "Deranged Hermit"], [2, "Withered Wretch"], [4, "Birds of Paradise"], [2, "Wall of Blossoms"], [1, "Kodama of the North Tree"], [2, "Vampiric Tutor"], [2, "Smother"], [4, "Cabal Therapy"], [2, "Thoughtseize"], [4, "Pernicious Deed"], [2, "Putrefy"], [2, "Recurring Nightmare"], [2, "Scrabbling Claws"], [1, "Phyrexian Arena"], [4, "Treetop Village"], [4, "Overgrown Tomb"], [5, "Forest"], [4, "Swamp"], [1, "Twilight Mire"], [2, "Bloodstained Mire"], [1, "Volrath's Stronghold"], [1, "Dust Bowl"], [1, "Yavimaya Hollow"], [1, "Llanowar Wastes"]],
    side: [[3, "Engineered Plague"], [2, "Cranial Extraction"], [2, "Kitchen Finks"], [1, "Withered Wretch"], [1, "Choke"], [1, "Diabolic Edict"], [2, "Pithing Needle"], [2, "Duress"], [1, "Naturalize"]],
  },
  {
    name: "xLevel Blue", aliases: ["previous-level-blue", "next-level-blue"], archetype: "Control", colors: "UGBR", cover: "Tarmogoyf",
    category: "classic",
    description: "In the 2007–2008 Extended season, Patrick Chapin’s Next Level Blue changed how players viewed Tarmogoyf. Until then, it had been seen as a card for beatdown and midrange decks; Chapin put it in a blue control shell built around the Counterbalance and Sensei’s Divining Top lock, and brought the phrase “next level” into Magic’s vocabulary.\n\nPrevious Level Blue is the tongue-in-cheek answer. For Grand Prix Vancouver in February 2008, Paul Cheon cut Counterbalance entirely and played a more traditional blue control deck: a full set of Vedalken Shackles, Threads of Disloyalty, plenty of counterspells and Tarmogoyf as the finisher. He won the tournament with it.\n\nThis list was chosen over Next Level Blue because Sensei’s Divining Top was banned in Extended in 2008 and is banned in Overextended as well. Without Top, the Counterbalance lock falls apart, while Cheon’s deck only used it to smooth its draws, so the three Tops are simply replaced with three Ponders.",
    main: [[4, "Tarmogoyf"], [4, "Ancestral Vision"], [4, "Counterspell"], [4, "Cryptic Command"], [4, "Spell Snare"], [3, "Force Spike"], [3, "Ponder"], [2, "Repeal"], [1, "Rude Awakening"], [3, "Threads of Disloyalty"], [4, "Vedalken Shackles"], [10, "Snow-Covered Island"], [4, "Flooded Strand"], [4, "Polluted Delta"], [2, "Breeding Pool"], [1, "Steam Vents"], [1, "Watery Grave"], [1, "Academy Ruins"], [1, "Miren, the Moaning Well"]],
    side: [[4, "Tormod's Crypt"], [3, "Ancient Grudge"], [3, "Sower of Temptation"], [3, "Tsabo's Decree"], [2, "Yixlid Jailer"]],
  },
  {
    name: "Dark Goblin", archetype: "Aggro/Combo", colors: "RBG", cover: "Patriarch's Bidding",
    category: "classic",
    description: "Dark Goblin follows the Goblin Bidding tradition that emerged in Onslaught-era Standard, notably with Wolfgang Eder’s Goblins at the 2003 World Championship. Patriarch’s Bidding gave an aggressive tribal deck a second life: instead of running out of threats after a sweeper, it could bring its Goblins back for another attack.\n\nThe archetype carried that engine into Extended. Goblin Matron finds the right tool, Goblin Ringleader refills the hand, and Skirk Prospector turns expendable Goblins into mana. With Goblin Warchief granting haste, a resolved Bidding can turn a quiet battlefield into a lethal one, while Goblin Sharpshooter and Siege-Gang Commander provide reach beyond combat. Lorwyn and Morningtide strengthened the mana base with Auntie’s Hovel and Mutavault.\n\nThis Overextended version is adapted from Chris Nighbor’s winning Goblin Bidding list at the Indianapolis PTQ for Pro Tour Hollywood in February 2008. The main deck retains that list’s aggressive core and reanimation engine, with an additional Goblin Sharpshooter replacing the sideboard Gempalm Incinerator.",
    main: [[3, "Gempalm Incinerator"], [4, "Goblin Matron"], [4, "Goblin Piledriver"], [4, "Goblin Ringleader"], [1, "Goblin Sharpshooter"], [4, "Goblin Warchief"], [4, "Mogg Fanatic"], [4, "Mogg War Marshal"], [1, "Siege-Gang Commander"], [4, "Skirk Prospector"], [1, "Tin Street Hooligan"], [4, "Chrome Mox"], [2, "Patriarch's Bidding"], [4, "Auntie's Hovel"], [1, "Blood Crypt"], [4, "Bloodstained Mire"], [4, "Mountain"], [2, "Mutavault"], [1, "Overgrown Tomb"], [1, "Pendelhaven"], [3, "Wooded Foothills"]],
    side: [[1, "Goblin Sharpshooter"], [3, "Ancient Grudge"], [2, "Krosan Grip"], [4, "Cabal Therapy"], [1, "Patriarch's Bidding"], [4, "Tormod's Crypt"]],
  },
  {
    name: "RUG Thresh", aliases: ["rug-tresh"], archetype: "Tempo", colors: "URG", cover: "Nimble Mongoose",
    category: "brew",
    description:
      "RUG Thresh, known in the late 2000s as Canadian Threshold, is the quintessential tempo deck. An early Nimble Mongoose or Tarmogoyf can win the game on its own if Wasteland and Stifle keep the opponent short on mana. Daze punishes them for tapping out.\n\nBrainstorm and Ponder help find threats and fill the graveyard for threshold. You can leave one blue mana open for Stifle. If your opponent holds back their fetchland, cast Brainstorm on their end step. With shock lands in place of the original dual lands, keeping that mana open can cost you life.\n\nCounterspell and Spell Snare replace Force of Will, while Incinerate takes over from Lightning Bolt as the main burn spell, with the bonus of stopping regeneration. In the sideboard, Guttural Response helps win counterspell fights in a format without Pyroblast.",
    main: [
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
    ],
    side: [[4, "Submerge"], [3, "Guttural Response"], [1, "Pyroclasm"], [2, "Krosan Grip"], [2, "Pithing Needle"], [3, "Tormod's Crypt"]],
  },
  {
    name: "Landstill", archetype: "Control", colors: "WUB", cover: "Standstill",
    category: "brew",
    description:
      "Landstill is a classic control archetype from the Extended and Legacy eras. Brainstorm helps you find the lands and removal you need before casting Standstill. Once the board is clear, Standstill forces the opponent to choose between waiting and casting a spell that gives you three fresh cards.\n\nWhile the opponent hesitates, the deck develops its mana and wins through creature lands or Decree of Justice. Activating Faerie Conclave and cycling Decree do not involve casting spells, so both can produce threats without breaking Standstill. Counterspell and Fact or Fiction support the long game, while Wrath of God, Humility and an Oblivion Stone that can be recovered with Academy Ruins keep the battlefield under control.\n\nThis Overextended version replaces Mishra's Factory with Faerie Conclave and the original dual lands with their shock land equivalents. Mana Leak and Spell Snare fill the Force of Will slots, and a mix of Innocent Blood and Porphyry Nodes takes the place of Swords to Plowshares.",
    main: [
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
    ],
    side: [[4, "Meddling Mage"], [3, "Chill"], [1, "Engineered Plague"], [1, "Enlightened Tutor"], [3, "Extirpate"], [1, "Pulse of the Fields"], [1, "Return to Dust"], [1, "Slaughter Pact"]],
  },
  {
    name: "Doran Junk", archetype: "Midrange", colors: "WBG", cover: "Doran, the Siege Tower",
    category: "classic",
    description: "Doran Junk is the white, black and green midrange deck that took over from the classic Rock once Lorwyn arrived in late 2007. Its namesake, Doran, the Siege Tower, makes every creature deal combat damage equal to its toughness, so Doran himself attacks as a three mana 5/5 and a humble Treefolk Harbinger becomes a one mana 3/3.\n\nThe Harbinger is also a tutor. It finds Doran, Murmuring Bosk when the mana needs fixing, and the changelings Chameleon Colossus and Nameless Inversion, which count as Treefolk. Around this core sits the best disruption of the era: Cabal Therapy and Thoughtseize strip the opponent's hand, Dark Confidant and Tarmogoyf apply pressure, and Vindicate answers any permanent.\n\nThe list needs no changes for Overextended, since it already ran shock lands and every card falls between Tempest and Eventide.",
    main: [[4, "Treefolk Harbinger"], [4, "Doran, the Siege Tower"], [4, "Dark Confidant"], [4, "Tarmogoyf"], [3, "Eternal Witness"], [2, "Loxodon Hierarch"], [1, "Chameleon Colossus"], [3, "Smother"], [4, "Vindicate"], [4, "Cabal Therapy"], [2, "Thoughtseize"], [2, "Umezawa's Jitte"], [4, "Windswept Heath"], [4, "Treetop Village"], [2, "Bloodstained Mire"], [2, "Forest"], [2, "Temple Garden"], [2, "Overgrown Tomb"], [1, "Murmuring Bosk"], [1, "Wooded Foothills"], [1, "Polluted Delta"], [1, "Swamp"], [1, "Plains"], [1, "Godless Shrine"], [1, "Shizo, Death's Storehouse"]],
    side: [[1, "Loxodon Hierarch"], [1, "Umezawa's Jitte"], [1, "Thoughtseize"], [3, "Pernicious Deed"], [3, "Seal of Primordium"], [3, "Sphere of Law"], [2, "Krosan Grip"], [1, "Nameless Inversion"]],
  },
  {
    name: "TEPS", archetype: "Combo", colors: "WUBRG", cover: "Mind's Desire",
    category: "classic",
    description: "TEPS, short for The Extended Perfect Storm, is the pure storm combo deck of the 2007 and 2008 Extended seasons. The plan is to spend the first turns setting up, suspend a Lotus Bloom, lay Invasion sacrifice lands, and then cast everything in a single turn: Rite of Flame, Cabal Ritual and Seething Song build up mana and the storm count until Mind's Desire flips a pile of free spells off the top of the library. Tendrils of Agony ends the game, either from hand or fetched by Burning Wish.\n\nChannel the Suns, Chromatic Sphere and Chromatic Star turn red and green mana into the blue and black the finishers need, while Plunge into Darkness and Peer Through Depths dig for the missing piece.\n\nIn Overextended the deck is riskier than it was in Extended. Its lands enter the battlefield tapped and give their burst of mana only once, which makes them easy targets for Wasteland and Rishadan Port, cards the original deck never had to face.",
    main: [[4, "Seething Song"], [4, "Cabal Ritual"], [4, "Rite of Flame"], [3, "Plunge into Darkness"], [3, "Peer Through Depths"], [4, "Burning Wish"], [3, "Channel the Suns"], [3, "Mind's Desire"], [2, "Tendrils of Agony"], [4, "Lotus Bloom"], [4, "Chromatic Sphere"], [4, "Chromatic Star"], [2, "Chrome Mox"], [4, "Tinder Farm"], [4, "Sulfur Vent"], [3, "Geothermal Crevice"], [3, "Gemstone Mine"], [2, "Irrigation Ditch"]],
    side: [[1, "Channel the Suns"], [1, "Mind's Desire"], [1, "Tendrils of Agony"], [3, "Tormod's Crypt"], [3, "Pact of Negation"], [3, "Slaughter Pact"], [1, "Pyroclasm"], [1, "Tranquility"], [1, "Empty the Warrens"]],
  },
  {
    name: "Burn", archetype: "Aggro", colors: "R", cover: "Keldon Marauders",
    category: "classic",
    description: "Burn does one thing: it points every card at the opponent's life total. With no Lightning Bolt in Overextended, this list looks for efficiency elsewhere. Shrapnel Blast deals five damage for two mana by sacrificing a Great Furnace, a Darksteel Citadel or a Blinkmoth Nexus, while Shard Volley and Barbarian Ring turn the remaining lands into the last points of damage.\n\nKeldon Marauders and Mogg Fanatic are burn spells with a body, Rift Bolt and Lava Spike deal three damage for a single mana, and four Sulfuric Vortex in the main deck stop Loxodon Hierarch, Kitchen Finks and Umezawa's Jitte from gaining life.\n\nThe original Extended list never had access to Price of Progress. Overextended reaches back to Exodus, and in a format full of shock lands, fetch lands and creature lands it is often the strongest card in the deck, so four copies take the place of Spark Elemental.",
    main: [[4, "Mogg Fanatic"], [4, "Keldon Marauders"], [4, "Price of Progress"], [4, "Shrapnel Blast"], [4, "Shard Volley"], [3, "Magma Jet"], [2, "Incinerate"], [2, "Chain of Plasma"], [4, "Lava Spike"], [4, "Rift Bolt"], [4, "Sulfuric Vortex"], [4, "Great Furnace"], [3, "Darksteel Citadel"], [3, "Blinkmoth Nexus"], [4, "Barbarian Ring"], [7, "Snow-Covered Mountain"]],
    side: [[4, "Pyrostatic Pillar"], [3, "Shattering Spree"], [3, "Flaring Pain"], [3, "Pithing Needle"], [2, "Sun Droplet"]],
  },
  {
    name: "Affinity",
    category: "classic",
    archetype: "Aggro",
    colors: "URBG",
    cover: "Arcbound Ravager",
    description: "Affinity emerged with Mirrodin, turning a battlefield full of artifacts into cheap creatures and explosive attacks. Arcbound Ravager and Cranial Plating made it one of the defining aggressive decks of the era, and its core remained a force in Extended after the Standard bans.\n\nThis list is Wilson Wong’s Top 8 Affinity deck from a 73 player Extended event in March 2008. Artifact lands power Frogmite, Myr Enforcer and Thoughtcast, while Springleaf Drum turns even an Ornithopter into a source of colored mana. Somber Hoverguard and Blinkmoth Nexus carry Cranial Plating over blockers, and Shrapnel Blast provides the final five damage.\n\nThe list needs no substitutions for Overextended. Unlike the Tarmogoyf variant, it keeps the focus on artifact synergy and burn. The sideboard adds creature removal, artifact hate and graveyard interaction, with Delay buying time against opposing answers.",
    main: [[2, "Blinkmoth Nexus"], [3, "Darksteel Citadel"], [4, "Great Furnace"], [4, "Seat of the Synod"], [1, "Tree of Tales"], [4, "Vault of Whispers"], [4, "Arcbound Ravager"], [4, "Arcbound Worker"], [4, "Frogmite"], [3, "Myr Enforcer"], [4, "Ornithopter"], [3, "Somber Hoverguard"], [2, "Fire // Ice"], [4, "Shrapnel Blast"], [4, "Thoughtcast"], [3, "Chromatic Star"], [3, "Cranial Plating"], [4, "Springleaf Drum"]],
    side: [[2, "Ancient Grudge"], [2, "Delay"], [1, "Myr Enforcer"], [1, "Offalsnout"], [2, "Pithing Needle"], [2, "Seal of Fire"], [3, "Smother"], [2, "Tormod's Crypt"]],
  },
  {
    name: "Domain Zoo",
    category: "classic",
    archetype: "Aggro",
    colors: "WUBRG",
    cover: "Tribal Flames",
    description: "Domain Zoo, also known as Tribal Zoo, combines the efficient creatures of Extended Zoo with the domain spells from Invasion block. Ravnica’s shock lands and Onslaught’s fetch lands let an aggressive deck assemble all five basic land types without playing five different basic lands.\n\nKird Ape, Isamaru and Tarmogoyf put the opponent under pressure, while Tribal Flames deals five damage for two mana once domain is complete. Gaea’s Might can turn an unblocked creature into a decisive attack. Dark Confidant keeps cards flowing, Lightning Helix offsets some of the life spent on the mana base, and Vindicate answers troublesome permanents.\n\nGaddock Teeg disrupts expensive noncreature spells such as Mind’s Desire, Enduring Ideal and Wrath of God. The list transfers directly into Overextended, but its ambitious mana base must respect Wasteland, Blood Moon and Price of Progress.",
    main: [[4, "Wooded Foothills"], [4, "Tribal Flames"], [4, "Bloodstained Mire"], [4, "Kird Ape"], [4, "Lightning Helix"], [4, "Vindicate"], [4, "Windswept Heath"], [4, "Mogg Fanatic"], [4, "Dark Confidant"], [4, "Grim Lavamancer"], [4, "Tarmogoyf"], [3, "Gaddock Teeg"], [3, "Gaea's Might"], [2, "Isamaru, Hound of Konda"], [1, "Steam Vents"], [1, "Blood Crypt"], [1, "Sacred Foundry"], [1, "Temple Garden"], [1, "Mountain"], [1, "Godless Shrine"], [1, "Stomping Ground"], [1, "Overgrown Tomb"]],
    side: [[1, "Gaddock Teeg"], [4, "Terminate"], [4, "Burrenton Forge-Tender"], [3, "Ancient Grudge"], [3, "Kami of Ancient Law"]],
  },
  {
    name: "Solitary", aliases: ["solitary-enchantress"], archetype: "Prison", colors: "GWR", cover: "Argothian Enchantress",
    category: "brew",
    description: "Solitary, also known as Enchantress, is a prison deck built around Argothian Enchantress and Enchantress’s Presence. Enchantress was already played in Extended in the early 2000s, and contemporary coverage described both combo and defensive versions. A [2005 Extended article](https://articles.starcitygames.com/articles/yawgmoths-whimsy-123-enchantress-in-extended/) documents the archetype’s tournament presence, while an [early Legacy Solitaire primer](https://www.mtgthesource.com/forums/archive/index.php/t-2601.html) shows the familiar Confinement and Words of War shell.\n\nWild Growth, Utopia Sprawl and Exploration develop the mana while the Enchantress effects turn each enchantment spell into more cards. Those extra draws help sustain Solitary Confinement despite skipping the draw step, and Sterling Grove protects the enchantments or finds a missing piece. Ghostly Prison slows attacks while the deck assembles its defenses. Sacred Mesa creates flying Pegasus tokens, and Words of War converts surplus draws into damage.\n\nThis Overextended adaptation replaces Elephant Grass with Ghostly Prison and the banned Replenish with Holistic Wisdom and Mistveil Plains for slower recovery. Sacred Mesa takes the place of the later Sigil of the Empty Throne. Temple Garden and Stomping Ground replace the banned Serra’s Sanctum, with Windswept Heath able to find the red source for Words of War and sideboard Blood Moon. The sideboard offers protection and disruption for different matchups, though Rule of Law also limits your own enchantment chains and Suppression Field taxes your fetch lands and activated abilities.",
    main: [[4, "Argothian Enchantress"], [2, "Enlightened Tutor"], [1, "Holistic Wisdom"], [1, "Mistveil Plains"], [4, "Enchantress's Presence"], [4, "Sterling Grove"], [3, "Ghostly Prison"], [1, "Sacred Mesa"], [4, "Utopia Sprawl"], [1, "Words of War"], [4, "Wild Growth"], [3, "Solitary Confinement"], [4, "Exploration"], [1, "Karmic Justice"], [2, "Oblivion Ring"], [4, "Windswept Heath"], [4, "Plains"], [1, "Temple Garden"], [1, "Stomping Ground"], [11, "Forest"]],
    side: [[1, "Sacred Ground"], [1, "Choke"], [1, "Porphyry Nodes"], [1, "Rule of Law"], [1, "Suppression Field"], [1, "Xantid Swarm"], [2, "Story Circle"], [2, "Circle of Protection: Red"], [1, "Aegis of Honor"], [1, "Ground Seal"], [1, "Wheel of Sun and Moon"], [1, "Solitary Confinement"], [1, "Blood Moon"]],
  },
  {
    name: "Sunburst Gifts", archetype: "Control", colors: "UBRG", cover: "Gifts Ungiven",
    category: "classic",
    description: "Robert Graves won the 2008 Winter King Extended tournament with Sunburst Gifts, a four-color take on The Rock that he later showcased in a [Worlds deck tech](https://www.youtube.com/watch?v=WN1oDvakoS8). Sakura-Tribe Elder fixes the mana, Spell Snare buys time, and Tarmogoyf gives the deck a way to close games. The payoff for assembling all four colors is Etched Oracle, which can enter as a 4/4 and cash in its four counters to draw three cards.\n\nGifts Ungiven ties the deck together. When a crowded board calls for Engineered Explosives, one pile to offer is Explosives, Academy Ruins, Eternal Witness, and Reclaim. Whatever the opponent sends to the graveyard, there’s a route back to Explosives. Once Ruins is in play, it can keep bringing Explosives back to clear the board or return a spent Etched Oracle for another three cards.\n\nGraves’s entire main deck carries over to Overextended. The only changes are in the sideboard, where Tormod’s Crypt and a second Firespout replace the two Jund Charms. Crypt gives Academy Ruins a repeatable answer to graveyard decks, while Firespout can sweep both flying and ground creatures when cast with red and green mana.",
    main: [[4, "Sakura-Tribe Elder"], [4, "Tarmogoyf"], [1, "Eternal Witness"], [1, "Etched Oracle"], [1, "Kitchen Finks"], [1, "Ravenous Baloth"], [1, "Selkie Hedge-Mage"], [4, "Engineered Explosives"], [2, "Chrome Mox"], [1, "Umezawa's Jitte"], [1, "Vedalken Shackles"], [4, "Gifts Ungiven"], [4, "Spell Snare"], [2, "Night of Souls' Betrayal"], [2, "Putrefy"], [1, "Firespout"], [1, "Reclaim"], [1, "Smother"], [4, "Polluted Delta"], [4, "Wooded Foothills"], [2, "Breeding Pool"], [2, "Twilight Mire"], [1, "Academy Ruins"], [1, "Blood Crypt"], [1, "Forest"], [1, "Island"], [1, "Mountain"], [1, "Overgrown Tomb"], [1, "Snow-Covered Forest"], [1, "Snow-Covered Island"], [1, "Steam Vents"], [1, "Stomping Ground"], [1, "Swamp"], [1, "Watery Grave"]],
    side: [[3, "Ancient Grudge"], [2, "Firespout"], [2, "Vedalken Shackles"], [1, "Chalice of the Void"], [1, "Clearwater Goblet"], [1, "Deathmark"], [1, "Glen Elendra Archmage"], [1, "Putrefy"], [1, "Ravenous Baloth"], [1, "Smother"], [1, "Tormod's Crypt"]],
  },
  {
    name: "Psychatog", archetype: "Control", colors: "UB", cover: "Psychatog",
    category: "classic",
    description: "Antoine Ruel won Pro Tour Los Angeles in 2005 with this blue-black Psychatog deck. Force Spike makes tapping out risky from the first turn, and Boomerang can return a land to keep that threat alive. Once the opponent can pay for Force Spike, Counterspell still answers the spell that matters. [Ruel’s winning list on MTGTop8](https://www.mtgtop8.com/event?e=9218&d=252852&f=EX)\n\nPsychatog turns a long game into a single lethal attack. Mental Note draws a card while stocking the graveyard. Thirst for Knowledge can pitch a spare artifact land or put Wonder and Deep Analysis where they are useful. With Wonder in the graveyard and an Island in play, Psychatog can fly over blockers. Even Circular Logic does double duty. Discard it to grow Psychatog, then cast it for its madness cost to protect the attack.",
    main: [[2, "Cephalid Coliseum"], [7, "Island"], [1, "Oboro, Palace in the Clouds"], [4, "Polluted Delta"], [2, "Seat of the Synod"], [2, "Stalking Stones"], [1, "Swamp"], [1, "Vault of Whispers"], [3, "Watery Grave"], [4, "Psychatog"], [1, "Wonder"], [3, "Boomerang"], [4, "Circular Logic"], [4, "Counterspell"], [1, "Deep Analysis"], [3, "Fact or Fiction"], [4, "Force Spike"], [1, "Gifts Ungiven"], [2, "Mana Leak"], [4, "Mental Note"], [2, "Opt"], [2, "Smother"], [2, "Thirst for Knowledge"]],
    side: [[1, "Stalking Stones"], [1, "Smother"], [2, "Darkblast"], [4, "Duress"], [3, "Ghastly Demise"], [1, "Meloku the Clouded Mirror"], [2, "Razormane Masticore"], [1, "Skeletal Scrying"]],
  },
  {
    name: "Scepter Chant", archetype: "Prison", colors: "WU", cover: "Isochron Scepter",
    category: "classic",
    description: "Ryuichi Arita reached the Top 8 of Pro Tour Los Angeles in 2005 with [Scepter Chant](https://www.mtgtop8.com/event?e=9218&d=252858&f=EX). Imprint Orim’s Chant on Isochron Scepter and activate it during the opponent’s upkeep. Once Chant resolves, they can’t cast spells for the rest of the turn. Pay an extra white mana to kick the copy and their creatures can’t attack that turn either.\n\nThis is a UW version tuned for the Overextended card pool. Memory Lapse gives Scepter another imprint target, Wrath of God buys time to assemble the lock, and Enlightened Tutor finds Sacred Mesa when it’s time to end the game.",
    main: [[4, "Wrath of God"], [4, "Angel's Grace"], [2, "Mine Excavation"], [3, "Dawn Charm"], [1, "Disenchant"], [4, "Enlightened Tutor"], [4, "Orim's Chant"], [4, "Rebuff the Wicked"], [4, "Memory Lapse"], [3, "Condemn"], [4, "Isochron Scepter"], [2, "Sacred Mesa"], [1, "Story Circle"], [2, "Faerie Conclave"], [4, "Flooded Strand"], [9, "Plains"], [4, "Hallowed Fountain"], [1, "Academy Ruins"]],
    side: [[4, "Meddling Mage"], [3, "Ghostly Prison"], [3, "Circle of Protection: Red"], [2, "Disenchant"], [1, "Condemn"], [1, "Pithing Needle"], [1, "Oblivion Ring"]],
  },
  {
    name: "Dredge", archetype: "Aggro/Combo", colors: "UB", cover: "Golgari Grave-Troll",
    category: "classic",
    description: "Dredge turns its graveyard into a battlefield. A first-turn Putrid Imp or Careful Study puts a dredger in the graveyard, then Breakthrough can replace several draws in a row with dredge. Narcomoeba enters play along the way. Sacrifice it to flash back Cabal Therapy and each Bridge from Below in your graveyard leaves a Zombie behind. Ichorid keeps the pressure on, attacking with haste and leaving more Zombies when it dies at end of turn.\n\nThis adaptation of the [Extended list](https://mtgtop8.com/event?e=120&d=108933&f=EX) uses three Street Wraiths and the fourth Golgari Thug in the slots opened by Dread Return and its two reanimation targets. Cycling Street Wraith can start another dredge without spending mana, and its black creature card can feed Ichorid on the next upkeep. Two sideboard Pithing Needles answer activated graveyard hate such as Tormod’s Crypt.",
    main: [[3,"Street Wraith"],[2,"Deep Analysis"],[3,"Polluted Delta"],[4,"Golgari Thug"],[4,"Watery Grave"],[4,"Stinkweed Imp"],[4,"Putrid Imp"],[4,"Narcomoeba"],[4,"Ichorid"],[4,"Golgari Grave-Troll"],[4,"Gemstone Mine"],[4,"Cephalid Coliseum"],[4,"Careful Study"],[4,"Cabal Therapy"],[4,"Bridge from Below"],[4,"Breakthrough"]],
    side: [[1,"Filth"],[4,"Leyline of the Void"],[4,"Chalice of the Void"],[4,"Chain of Vapor"],[2,"Pithing Needle"]],
  },
  {
    name: "Faeries", archetype: "Midrange", colors: "UB", cover: "Mistbind Clique",
    category: "classic",
    description: "Elves took six of the Top 8 spots at Pro Tour Berlin in 2008. Denis Sinner claimed one of the other two with [blue-black Faeries](https://mtgtop8.com/event?e=393&d=130098&f=EX).\n\nBitterblossom gives you a new flier on each of your upkeeps, leaving your mana free for your opponent’s turn. Each token lets Spellstutter Sprite counter a bigger spell, and Riptide Laboratory can return the Sprite to your hand to do it again. Flash in Mistbind Clique during your opponent’s upkeep and champion a Faerie to tap all their lands. If you’re running low on life, you can even champion Bitterblossom itself.\n\nThe only change for Overextended is four copies of Counterspell in place of Mana Leak. With four Mutavaults and two Riptide Laboratories, getting two blue mana on turn two takes a little planning.",
    main: [
      [1, "Watery Grave"], [1, "Swamp"], [1, "Remand"], [2, "Riptide Laboratory"],
      [2, "Umezawa's Jitte"], [2, "Flooded Strand"], [2, "Threads of Disloyalty"],
      [3, "Ancestral Vision"], [3, "Cryptic Command"], [3, "Mistbind Clique"],
      [3, "Vendilion Clique"], [3, "Smother"], [4, "Bitterblossom"], [4, "Secluded Glen"],
      [4, "Mutavault"], [4, "Counterspell"], [4, "Spellstutter Sprite"], [4, "Polluted Delta"],
      [4, "Spell Snare"], [6, "Island"],
    ],
    side: [
      [1, "Stifle"], [2, "Sower of Temptation"], [2, "Annul"], [3, "Chalice of the Void"],
      [4, "Thoughtseize"], [2, "Threads of Disloyalty"], [1, "Smother"],
    ],
  },
  {
    name: "UG Madness", archetype: "Tempo", colors: "UG", cover: "Wild Mongrel",
    category: "classic",
    description: "Geoffrey Siron took [UG Madness](https://mtgtop8.com/event?d=250945&e=8928&f=EX) to the Top 8 of Pro Tour Columbus in 2004.\n\nDiscard two Basking Rootwallas to a turn-one Careful Study and you can cast both for free. Once Wild Mongrel hits the table, every card in your hand makes combat harder to read. Discard Arrogant Wurm before blocks and three mana gets you a surprise 4/4 blocker while the Mongrel grows to 3/3. When the ground stalls, discard Wonder to send the whole team over the top.\n\nOnly the mana base changes for Overextended. Flooded Strand and Wooded Foothills both find Breeding Pool, an Island you can return to cast one of Siron’s three Dazes. Just watch the timing. If you pick up your last Island before blockers are declared, Wonder stops giving your creatures flying.",
    main: [
      [4, "Aquamoeba"], [4, "Arrogant Wurm"], [4, "Basking Rootwalla"], [1, "Merfolk Looter"],
      [1, "Thought Courier"], [4, "Wild Mongrel"], [2, "Wonder"],
      [4, "Careful Study"], [4, "Circular Logic"], [3, "Daze"], [3, "Deep Analysis"],
      [2, "Intuition"], [2, "Roar of the Wurm"], [2, "Chrome Mox"],
      [4, "Breeding Pool"], [4, "Flooded Strand"], [4, "Wooded Foothills"], [5, "Island"], [3, "Forest"],
    ],
    side: [
      [4, "Chill"], [2, "Masticore"], [3, "Oxidize"], [1, "Ray of Revelation"],
      [3, "Submerge"], [2, "Waterfront Bouncer"],
    ],
  },
  {
    name: "Heartbeat", archetype: "Combo", colors: "UG", cover: "Heartbeat of Spring",
    category: "classic",
    description: "Robert Szura reached the Top 8 of an Extended tournament in Rzeszów, Poland, in January 2008 with [Heartbeat](https://mtgtop8.com/event?e=132&d=110827&f=EX). All 75 cards are legal in Overextended, so this is his original list.\n\nEarly Harvest untaps every basic land you control. That’s all 21 lands in this deck, including the lone Swamp for flashing back Mystical Teachings. With Heartbeat of Spring in play, tap five lands for ten mana, spend three on Early Harvest, then tap them again. You now have seventeen mana to work with.\n\nMind’s Desire lets you cast spells for free, each one adding to the storm count for Brain Freeze. Cunning Wish gives you a choice mid-combo. Grab another Early Harvest from the sideboard if you need more mana, or fetch Brain Freeze once you can mill your opponent’s entire library.",
    main: [
      [10, "Forest"], [10, "Island"], [1, "Swamp"], [4, "Sakura-Tribe Elder"], [2, "Brain Freeze"],
      [3, "Cunning Wish"], [1, "Deep Analysis"], [2, "Early Harvest"], [3, "Fact or Fiction"],
      [3, "Gifts Ungiven"], [3, "Ideas Unbound"], [4, "Mind's Desire"], [3, "Moment's Peace"],
      [1, "Mystical Teachings"], [2, "Nostalgic Dreams"], [1, "Recollect"],
      [3, "Search for Tomorrow"], [4, "Heartbeat of Spring"],
    ],
    side: [
      [1, "Brain Freeze"], [1, "Counterspell"], [1, "Early Harvest"], [1, "Echoing Truth"],
      [1, "Eyes of the Wisent"], [1, "Fact or Fiction"], [2, "Gigadrowse"], [1, "Krosan Grip"],
      [1, "Meloku the Clouded Mirror"], [1, "Moment's Peace"], [1, "Naturalize"], [1, "Repeal"],
      [1, "Seedtime"], [1, "Trickbind"],
    ],
  },
  {
    name: "Mono Black", archetype: "Midrange", colors: "B", cover: "Hypnotic Specter",
    category: "brew",
    description: "Mono Black can open with a Swamp, Chrome Mox and Dark Confidant. On turn two, you can use Wasteland to take out your opponent’s first nonbasic land and still have two black mana for Nantuko Shade. Thoughtseize clears the way for Hypnotic Specter, and between its random discards and Stupor, your opponent can quickly run out of cards.\n\nDusk Urchins gets smaller each time it attacks or blocks, then pays you back in cards when it dies. Umezawa’s Jitte helps recover the life you spend on Thoughtseize and Snuff Out. If you’re low on life, use those counters before Dark Confidant’s trigger resolves. Delve can bring Tombstalker’s cost down to two black mana, but revealing it to Confidant still costs you eight life.",
    main: [
      [4, "Chrome Mox"], [4, "Smother"], [4, "Dark Confidant"], [4, "Dusk Urchins"],
      [4, "Stupor"], [4, "Nantuko Shade"], [4, "Hypnotic Specter"], [18, "Swamp"],
      [4, "Thoughtseize"], [2, "Umezawa's Jitte"], [4, "Wasteland"], [2, "Snuff Out"],
      [1, "Diabolic Edict"], [1, "Tombstalker"],
    ],
    side: [
      [4, "Engineered Plague"], [3, "Pithing Needle"], [2, "Snuff Out"],
      [2, "Diabolic Edict"], [4, "Withered Wretch"],
    ],
  },
  {
    name: "Swans Combo", archetype: "Control/Combo", colors: "UR", cover: "Swans of Bryn Argoll",
    category: "classic",
    description: "Luis Scott-Vargas went 6–0 in the Extended rounds of [Worlds 2008](https://mtgtop8.com/event?e=397&d=132888&f=EX&show_pts=Y) with this exact 75. In [his guide to the deck](https://articles.starcitygames.com/articles/luck-skill-victory-blue-red-swans-in-extended/), he explains how much an early Blood Moon can shape the game. Fetch a basic Island first so you can keep casting blue spells while your opponent struggles to find the right colors. Firespout and Engineered Explosives buy time against creature decks.\n\nTo go off, point Chain of Plasma at your own Swans of Bryn Argoll. Swans prevents the damage and you draw three cards. Discard one to copy Chain, target Swans again and repeat. Discard Conflagrate along the way. Once you have enough cards in hand, you can exile both Simian Spirit Guides for two red mana and flash back Conflagrate, discarding one card for each point of damage.",
    main: [
      [1, "Breeding Pool"], [1, "Cascade Bluffs"], [3, "Flooded Strand"], [4, "Polluted Delta"],
      [8, "Snow-Covered Island"], [2, "Steam Vents"], [1, "Watery Grave"],
      [2, "Simian Spirit Guide"], [4, "Swans of Bryn Argoll"],
      [4, "Chain of Plasma"], [2, "Condescend"], [1, "Conflagrate"], [4, "Firespout"],
      [2, "Mana Leak"], [4, "Ponder"], [4, "Spell Snare"], [4, "Thirst for Knowledge"],
      [3, "Blood Moon"], [4, "Chrome Mox"], [2, "Engineered Explosives"],
    ],
    side: [
      [3, "Ancient Grudge"], [1, "Blood Moon"], [2, "Engineered Explosives"],
      [1, "Gigadrowse"], [1, "Muddle the Mixture"], [2, "Mystical Teachings"],
      [2, "Pact of Negation"], [2, "Remove Soul"], [1, "Vexing Shusher"],
    ],
  },
  {
    name: "Elves!", archetype: "Aggro/Combo", colors: "GWB", cover: "Nettle Sentinel",
    category: "classic",
    description: "Six of the Top 8 decks at Pro Tour Berlin in 2008 were Elves. [Jan Doise’s version](https://mtgtop8.com/event?e=393&d=130100&f=EX) used Wirewood Hivemaster to fill the board with Insect tokens and Chord of Calling to find a single Mirror Entity. One activation could turn a swarm of 1/1s into a lethal attack.\n\nWith Glimpse of Nature active, each creature spell you cast draws you a card. Heritage Druid lets you tap three Elves for three green mana, even if they just entered play. Cast another green Elf and your Nettle Sentinels can untap to make mana again.\n\nThe only change for Overextended is three copies of Multani’s Acolyte in place of Elvish Visionary. When echo triggers on your upkeep, use Wirewood Symbiote to return the Acolyte to your hand and untap a creature. You can spend the two green mana you saved to cast the Acolyte again and draw another card.",
    main: [
      [3, "Forest"], [3, "Gilt-Leaf Palace"], [1, "Overgrown Tomb"], [1, "Pendelhaven"],
      [1, "Temple Garden"], [4, "Windswept Heath"], [4, "Wooded Foothills"],
      [4, "Birchlore Rangers"], [3, "Multani's Acolyte"], [4, "Essence Warden"],
      [4, "Heritage Druid"], [4, "Llanowar Elves"], [1, "Mirror Entity"], [4, "Nettle Sentinel"],
      [1, "Regal Force"], [4, "Wirewood Hivemaster"], [4, "Wirewood Symbiote"],
      [2, "Chord of Calling"], [4, "Glimpse of Nature"], [4, "Summoner's Pact"],
    ],
    side: [
      [1, "Brain Freeze"], [2, "Burrenton Forge-Tender"], [1, "Chord of Calling"],
      [1, "Gaddock Teeg"], [2, "Orzhov Pontiff"], [2, "Seal of Primordium"],
      [2, "Thorn of Amethyst"], [3, "Thoughtseize"], [1, "Viridian Shaman"],
    ],
  },
  {
    name: "Aggro Loam", archetype: "Midrange", colors: "BRG", cover: "Terravore",
    category: "classic",
    description: "Luis Scott-Vargas finished second at the Los Angeles qualifier for Pro Tour Yokohama in February 2007. In [the list Zac Hill published that month](https://articles.starcitygames.com/articles/chatter-of-the-squirrel-examining-extended/), three copies of Life from the Loam start in the main deck. The fourth sits in the sideboard, where any of the four Burning Wishes can find it.\n\nWith Life from the Loam in your graveyard, cycle Forgotten Cave or Tranquil Thicket and dredge Loam in place of the draw. Cast it to pick up the land you just cycled and up to two more. With Seismic Assault in play, those three lands are worth six damage.\n\nTerravore counts lands in both graveyards. With Terravore in play, discard two cards at random to cast Devastating Dreams with X set to two. If each player sacrifices two lands, Terravore gets +4/+4 before Dreams deals two damage to every creature.",
    main: [
      [4, "Birds of Paradise"], [4, "Terravore"], [3, "Wall of Roots"], [4, "Dark Confidant"],
      [1, "Forest"], [4, "Wooded Foothills"], [1, "Swamp"], [2, "Mountain"], [3, "Bloodstained Mire"],
      [4, "Tranquil Thicket"], [4, "Forgotten Cave"], [1, "Overgrown Tomb"], [2, "Stomping Ground"],
      [1, "Blood Crypt"], [2, "Ghost Quarter"],
      [2, "Duress"], [3, "Seismic Assault"], [4, "Burning Wish"], [3, "Cabal Therapy"],
      [2, "Devastating Dreams"], [1, "Engineered Explosives"], [3, "Life from the Loam"], [2, "Putrefy"],
    ],
    side: [
      [1, "Duress"], [2, "Smother"], [1, "Cabal Therapy"], [3, "Ravenous Baloth"],
      [1, "Hull Breach"], [1, "Devastating Dreams"], [1, "Engineered Explosives"],
      [1, "Life from the Loam"], [1, "Shattering Spree"], [1, "Deathmark"], [2, "Ancient Grudge"],
    ],
  },
  {
    name: "Martyr Proc", archetype: "Control", colors: "W", cover: "Martyr of Sands",
    category: "classic",
    description: "On December 31, 2008, Mike Flores wrote about [testing mono-white control in Extended](https://fivewithflores.com/2008/12/mono-white-control-in-extended/). Ten days later, Scott Honigmann won the [Louisville qualifier for Pro Tour Honolulu](https://www.mtgtop8.com/event?e=399&d=134986&f=EX) with this version of Martyr Proc. All 75 cards are unchanged.\n\nPay one mana, reveal four white cards and sacrifice Martyr of Sands to gain 12 life. For six mana during your upkeep, you can use Proclamation of Rebirth’s forecast ability to bring the Martyr back. Proclamation stays in your hand, so it counts as one of the white cards you can reveal each turn.\n\nEternal Dragon helps you hit your land drops early and comes back to finish the game after Wrath of God. After sideboarding, you can use its plainscycling ability to find Sacred Foundry for Boil or Godless Shrine for Extirpate.",
    main: [
      [2, "Godless Shrine"], [1, "Mistveil Plains"], [16, "Plains"], [2, "Sacred Foundry"],
      [4, "Temple of the False God"],
      [2, "Crovax, Ascendant Hero"], [4, "Eternal Dragon"], [4, "Martyr of Sands"],
      [2, "Akroma's Vengeance"], [3, "Condemn"], [3, "Decree of Justice"],
      [2, "Proclamation of Rebirth"], [4, "Wrath of God"],
      [3, "Chalice of the Void"], [4, "Oblivion Ring"], [4, "Runed Halo"],
    ],
    side: [
      [2, "Angel's Grace"], [3, "Boil"], [3, "Disenchant"],
      [2, "Exalted Angel"], [3, "Extirpate"], [2, "Gilded Light"],
    ],
  },
  {
    name: "Dragon Stompy", archetype: "Aggro/Prison", colors: "R", cover: "Rakdos Pit Dragon",
    category: "brew",
    description: "Dragon Stompy can open with Chalice of the Void set to one without shutting off a single spell of its own. All it takes is a Crystal Vein and a willingness to sacrifice your first land.\n\nWith Ancient Tomb and City of Traitors banned, this build pairs four Crystal Veins with three Gemstone Caverns. On the draw, you can exile another card from your opening hand to start with Gemstone Caverns in play. Follow it with Crystal Vein and you have three mana for Blood Moon, Magus of the Moon or Trinisphere on your first turn.\n\nEmptying your hand is part of the plan. Attack with Rakdos Pit Dragon and a face-down Gathan Raiders. Once your opponent declares blockers, discard your last card to turn the Raiders face up. The Raiders become a 5/5 and the Dragon gains double strike.",
    main: [
      [1, "Akroma, Angel of Fury"], [4, "Crystal Vein"], [4, "Arc-Slogger"], [3, "Blood Moon"],
      [4, "Chalice of the Void"], [4, "Chrome Mox"], [3, "Gemstone Caverns"], [3, "Gathan Raiders"],
      [2, "Loxodon Warhammer"], [3, "Magus of the Moon"], [11, "Mountain"], [4, "Rakdos Pit Dragon"],
      [4, "Seething Song"], [4, "Simian Spirit Guide"], [4, "Trinisphere"], [2, "Umezawa's Jitte"],
    ],
    side: [
      [2, "Cave-In"], [4, "Demigod of Revenge"], [4, "Faerie Macabre"],
      [2, "Flametongue Kavu"], [2, "Jaya Ballard, Task Mage"], [1, "Magus of the Moon"],
    ],
  },
  {
    name: "Mirari's Wake", archetype: "Control", colors: "WUG", cover: "Mirari's Wake",
    category: "brew",
    description: "This Bant control deck takes its cue from [Daniel Zink’s 2003 World Championship deck](https://www.mtgtop8.com/event?d=252487&e=9174&f=ST). On turn three, leave mana open for Mana Leak. If there’s nothing to counter, sacrifice Krosan Verge at the end of your opponent’s turn to find Breeding Pool and Hallowed Fountain. Your next land drop gives you five mana for Mirari’s Wake.\n\nWhat you find with Intuition depends on how much time you have. Three copies of Accumulated Knowledge put two in the graveyard so the third draws three cards. Against an army of creatures, three copies of Moment’s Peace can buy you up to four turns thanks to flashback.\n\nWith Wake in play, seven lands produce enough mana to cycle Decree of Justice for eleven 2/2 Soldiers at the end of your opponent’s turn. If a counterspell fight breaks out instead, Cunning Wish can fetch Hunting Pack to turn all those spells into 5/5 Beasts.",
    main: [
      [4, "Flooded Strand"], [4, "Krosan Verge"], [2, "Windswept Heath"],
      [3, "Hallowed Fountain"], [2, "Breeding Pool"], [1, "Temple Garden"],
      [5, "Island"], [2, "Plains"], [1, "Forest"], [1, "Academy Ruins"],
      [4, "Brainstorm"], [2, "Intuition"], [4, "Accumulated Knowledge"],
      [1, "Fact or Fiction"], [1, "Deep Analysis"], [1, "Life from the Loam"],
      [1, "Gaea's Blessing"], [4, "Mana Leak"], [2, "Spell Snare"],
      [1, "Engineered Explosives"], [3, "Moment's Peace"], [3, "Wrath of God"],
      [3, "Mirari's Wake"], [3, "Decree of Justice"], [2, "Cunning Wish"],
    ],
    side: [
      [1, "Hunting Pack"], [1, "Stroke of Genius"], [1, "Forbid"], [1, "Stifle"],
      [1, "Krosan Grip"], [1, "Echoing Truth"], [1, "Pulse of the Fields"],
      [3, "Meddling Mage"], [3, "Tormod's Crypt"], [2, "Circle of Protection: Red"],
    ],
  },
  {
    name: "MUD", archetype: "Prison/Combo", colors: "U", cover: "Metalworker",
    category: "brew",
    description: "MUD can win on turn three without playing a third land. Lead with Saprazzan Skerry, then play an Island and cast Metalworker on turn two. If it survives, those same lands can pay for Staff of Domination. Keep Seat of the Synod and Darksteel Citadel in hand if you need them for Metalworker.\n\nWith Staff in play, tap Metalworker and reveal three artifacts for six mana. Spend four to untap both cards. You can reveal the same three artifacts each time, gaining two mana per loop. Use Staff to draw Goblin Cannon, then activate the Cannon enough times for lethal damage before the first activation resolves.\n\nFabricate finds either combo piece. If your opponent keeps killing Metalworker, Chalice of the Void and Trinisphere can buy you time to win with Razormane Masticore or Sundering Titan.",
    main: [
      [4, "Metalworker"], [3, "Razormane Masticore"], [2, "Triskelion"], [1, "Sundering Titan"],
      [4, "Chalice of the Void"], [4, "Mind Stone"], [3, "Trinisphere"],
      [3, "Staff of Domination"], [2, "Worn Powerstone"], [1, "Thousand-Year Elixir"],
      [1, "Goblin Cannon"], [4, "Fabricate"], [4, "Thirst for Knowledge"],
      [4, "Saprazzan Skerry"], [4, "Crystal Vein"], [4, "Seat of the Synod"],
      [4, "Darksteel Citadel"], [1, "Academy Ruins"], [7, "Island"],
    ],
    side: [
      [3, "Tormod's Crypt"], [3, "Defense Grid"], [3, "Echoing Truth"], [3, "Propaganda"],
      [1, "Trinisphere"], [1, "Duplicant"], [1, "Platinum Angel"],
    ],
  },
];

export const decks = deckCatalog.sort((a, b) => a.name.localeCompare(b.name, "en"));

export const deckGroups = deckCategories.map((category) => ({
  ...category,
  decks: decks.filter((deck) => deck.category === category.id),
}));

export type CardType = "Creatures" | "Instants" | "Sorceries" | "Enchantments" | "Artifacts" | "Planeswalkers" | "Lands";

export const cardTypeOrder: CardType[] = ["Creatures", "Planeswalkers", "Instants", "Sorceries", "Enchantments", "Artifacts", "Lands"];

const typeGroups: Record<CardType, string[]> = {
  Planeswalkers: ["Jace Beleren"],
  Creatures: ["Metalworker", "Triskelion", "Duplicant", "Terravore", "Crovax, Ascendant Hero", "Martyr of Sands", "Akroma, Angel of Fury", "Arc-Slogger", "Demigod of Revenge", "Faerie Macabre", "Gathan Raiders", "Jaya Ballard, Task Mage", "Magus of the Moon", "Rakdos Pit Dragon", "Birchlore Rangers", "Essence Warden", "Heritage Druid", "Mirror Entity", "Multani's Acolyte", "Nettle Sentinel", "Orzhov Pontiff", "Regal Force", "Wirewood Hivemaster", "Wirewood Symbiote", "Simian Spirit Guide", "Swans of Bryn Argoll", "Vexing Shusher", "Dusk Urchins", "Hypnotic Specter", "Nantuko Shade", "Tombstalker", "Aquamoeba", "Arrogant Wurm", "Basking Rootwalla", "Merfolk Looter", "Thought Courier", "Waterfront Bouncer", "Wild Mongrel", "Mistbind Clique", "Spellstutter Sprite", "Street Wraith", "Stinkweed Imp", "Putrid Imp", "Narcomoeba", "Ichorid", "Golgari Thug", "Golgari Grave-Troll", "Filth", "Kataki, War's Wage", "Exalted Angel", "Wonder", "Meloku the Clouded Mirror", "Glen Elendra Archmage", "Selkie Hedge-Mage", "Etched Oracle", "Argothian Enchantress", "Xantid Swarm", "Ornithopter", "Arcbound Worker", "Offalsnout", "Kird Ape", "Isamaru, Hound of Konda", "Burrenton Forge-Tender", "Kami of Ancient Law", "Treefolk Harbinger", "Doran, the Siege Tower", "Dark Confidant", "Loxodon Hierarch", "Chameleon Colossus", "Eternal Dragon", "Meddling Mage", "Vendilion Clique", "Nimble Mongoose", "Gempalm Incinerator", "Goblin Matron", "Goblin Piledriver", "Goblin Ringleader", "Goblin Sharpshooter", "Goblin Warchief", "Mogg Fanatic", "Mogg War Marshal", "Siege-Gang Commander", "Skirk Prospector", "Tin Street Hooligan", "Yixlid Jailer", "Venser, Shaper Savant", "Tarmogoyf", "Gaddock Teeg", "Sakura-Tribe Elder", "Kitchen Finks", "Deranged Hermit", "Withered Wretch", "Kodama of the North Tree", "Wall of Roots", "Goblin Welder", "Myr Servitor", "Scryb Ranger", "Llanowar Elves", "Razormane Masticore", "Solemn Simulacrum", "Sundering Titan", "Platinum Angel", "Triskelavus", "Viridian Shaman", "Painter's Servant", "Trinket Mage", "Sower of Temptation", "Cursecatcher", "Lord of Atlantis", "Merrow Reejerey", "Silvergill Adept", "Tidal Warrior", "Kira, Great Glass-Spinner", "Riptide Pilferer", "Auriok Champion", "Birds of Paradise", "Cavern Harpy", "Cloud of Faeries", "Dream Stalker", "Eternal Witness", "Raven Familiar", "Wall of Blossoms", "Genesis", "Gilded Drake", "Maggot Carrier", "Stern Proctor", "Arcbound Ravager", "Atog", "Blistering Firecat", "Disciple of the Vault", "Flametongue Kavu", "Frogmite", "Grim Lavamancer", "Keldon Marauders", "Myr Enforcer", "Psychatog", "Ravenous Baloth", "Somber Hoverguard", "Spark Elemental"],
  Instants: ["Forbid", "Hunting Pack", "Stroke of Genius", "Boil", "Gilded Light", "Summoner's Pact", "Condescend", "Remove Soul", "Snuff Out", "Early Harvest", "Gigadrowse", "Mystical Teachings", "Seedtime", "Trickbind", "Oxidize", "Annul", "Remand", "Rebuff the Wicked", "Memory Lapse", "Dawn Charm", "Angel's Grace", "Chain of Vapor", "Prohibit", "Disenchant", "Brain Freeze", "Skeletal Scrying", "Mental Note", "Ghastly Demise", "Darkblast", "Circular Logic", "Boomerang", "Reclaim", "Gifts Ungiven", "Delay", "Lightning Helix", "Gaea's Might", "Terminate", "Nameless Inversion", "Cabal Ritual", "Plunge into Darkness", "Pact of Negation", "Price of Progress", "Shrapnel Blast", "Shard Volley", "Magma Jet", "Chain of Plasma", "Flaring Pain", "Condemn", "Last Breath", "Pulse of the Fields", "Return to Dust", "Slaughter Pact", "Dead // Gone", "Opt", "Fire // Ice", "Submerge", "Guttural Response", "Peer Through Depths", "Tsabo's Decree", "Mystical Tutor", "Enlightened Tutor", "Force Spike", "Ancient Grudge", "Thirst for Knowledge", "Extirpate", "Naturalize", "Vampiric Tutor", "Putrefy", "Diabolic Edict", "Chord of Calling", "Cryptic Command", "Thwart", "Muddle the Mixture", "Repeal", "Spell Snare", "Daze", "Stifle", "Mirrorweave", "Psionic Blast", "Orim's Chant", "Seething Song", "Brainstorm", "Intuition", "Krosan Grip", "Ray of Revelation", "Accumulated Knowledge", "Coffin Purge", "Counterspell", "Cunning Wish", "Echoing Truth", "Fact or Fiction", "Incinerate", "Lava Dart", "Mana Leak", "Moment's Peace", "Shatter", "Smother"],
  Sorceries: ["Fabricate", "Gaea's Blessing", "Devastating Dreams", "Hull Breach", "Akroma's Vengeance", "Proclamation of Rebirth", "Cave-In", "Glimpse of Nature", "Conflagrate", "Stupor", "Ideas Unbound", "Nostalgic Dreams", "Recollect", "Search for Tomorrow", "Roar of the Wurm", "Mine Excavation", "Careful Study", "Breakthrough", "Deathmark", "Tribal Flames", "Rite of Flame", "Channel the Suns", "Mind's Desire", "Tendrils of Agony", "Tranquility", "Empty the Warrens", "Lava Spike", "Shattering Spree", "Innocent Blood", "Decree of Justice", "Wrath of God", "Patriarch's Bidding", "Rude Awakening", "Ancestral Vision", "Thoughtseize", "Mulch", "Firespout", "Ponder", "Tidings", "Burning Wish", "Enduring Ideal", "Cranial Extraction", "Vindicate", "Pyroclasm", "Morningtide", "Shatterstorm", "Cabal Therapy", "Living Wish", "Life from the Loam", "Gamble", "Chainer's Edict", "Deep Analysis", "Duress", "Firebolt", "Haunting Echoes", "Molten Rain", "Rift Bolt", "Thoughtcast"],
  Enchantments: ["Propaganda", "Mirari's Wake", "Runed Halo", "Eyes of the Wisent", "Heartbeat of Spring", "Bitterblossom", "Bridge from Below", "Night of Souls' Betrayal", "Holistic Wisdom", "Enchantress's Presence", "Sterling Grove", "Ghostly Prison", "Sacred Mesa", "Utopia Sprawl", "Words of War", "Wild Growth", "Karmic Justice", "Oblivion Ring", "Sacred Ground", "Rule of Law", "Suppression Field", "Story Circle", "Circle of Protection: Red", "Aegis of Honor", "Ground Seal", "Wheel of Sun and Moon", "Porphyry Nodes", "Seal of Primordium", "Pyrostatic Pillar", "Standstill", "Humility", "Counterbalance", "Recurring Nightmare", "Phyrexian Arena", "Engineered Plague", "Choke", "Blood Moon", "Compost", "Chill", "Threads of Disloyalty", "Back to Basics", "Form of the Dragon", "Solitary Confinement", "Dovescape", "Honden of Seeing Winds", "Sphere of Law", "Aluren", "Manabond", "Exploration", "Leyline of the Void", "Seismic Assault", "Pernicious Deed", "Seal of Fire", "Sulfuric Vortex"],
  Artifacts: ["Mind Stone", "Staff of Domination", "Worn Powerstone", "Thousand-Year Elixir", "Goblin Cannon", "Defense Grid", "Loxodon Warhammer", "Isochron Scepter", "Clearwater Goblet", "Springleaf Drum", "Chromatic Star", "Oblivion Stone", "Chrome Mox", "Scrabbling Claws", "Tangle Wire", "Trinisphere", "Smokestack", "Sword of Fire and Ice", "Sun Droplet", "Grindstone", "Vedalken Shackles", "Meekstone", "Umezawa's Jitte", "Thorn of Amethyst", "Lotus Bloom", "Pentad Prism", "Tormod's Crypt", "Scroll Rack", "Masticore", "Crucible of Worlds", "Mox Diamond", "Chalice of the Void", "Chromatic Sphere", "Cranial Plating", "Engineered Explosives", "Pithing Needle", "Welding Jar", "Mindslaver", "Ensnaring Bridge"],
  Lands: ["Saprazzan Skerry", "Krosan Verge", "Forgotten Cave", "Temple of the False God", "Crystal Vein", "Gemstone Caverns", "Gilt-Leaf Palace", "Cascade Bluffs", "Riptide Laboratory", "Secluded Glen", "Skycloud Expanse", "Adarkar Wastes", "Stalking Stones", "Oboro, Palace in the Clouds", "Cephalid Coliseum", "Snow-Covered Forest", "Mistveil Plains", "Murmuring Bosk", "Shizo, Death's Storehouse", "Geothermal Crevice", "Gemstone Mine", "Irrigation Ditch", "Snow-Covered Mountain", "Faerie Conclave", "Auntie's Hovel", "Blood Crypt", "Mutavault", "Pendelhaven", "Ghost Quarter", "Tolaria West", "Snow-Covered Island", "Tree of Tales", "Hallowed Fountain", "Miren, the Moaning Well", "Llanowar Wastes", "Twilight Mire", "Bloodstained Mire", "Volrath's Stronghold", "Dust Bowl", "Maze of Ith", "Yavimaya Hollow", "Karplusan Forest", "Flooded Strand", "Steam Vents", "Tinder Farm", "Ancient Spring", "Sacred Foundry", "Sulfur Vent", "Godless Shrine", "Boseiju, Who Shelters All", "City of Brass", "Mikokoro, Center of the Sea", "Plains", "Overgrown Tomb", "Forest", "Havenwood Battleground", "Yavimaya Coast", "Treetop Village", "Nantuko Monastery", "Rishadan Port", "Wasteland", "Tranquil Thicket", "Kor Haven", "Prahv, Spires of Order", "Desert", "Quicksand", "Kher Keep", "Petrified Field", "Barbarian Ring", "Nomad Stadium", "Academy Ruins", "Stomping Ground", "Temple Garden", "Breeding Pool", "Windswept Heath", "Wooded Foothills", "Blinkmoth Nexus", "Darksteel Citadel", "Darkwater Catacombs", "Glimmervoid", "Great Furnace", "Island", "Mountain", "Polluted Delta", "Seat of the Synod", "Swamp", "Underground River", "Vault of Whispers", "Watery Grave"],
};

/** Card type used to group visual decklists. Add new deck cards here. */
export const cardTypes: Record<string, CardType> = Object.fromEntries(
  cardTypeOrder.flatMap((type) => typeGroups[type].map((name) => [name, type])),
);

/** URL-friendly deck identifier used by the /decks?deck=… search param. */
export const deckSlug = (name: string) =>
  name.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Deck matching a /decks?deck=… value, or undefined when it matches none. */
export const findDeckBySlug = (slug: string | undefined) =>
  slug === undefined
    ? undefined
    : (decks.find((deck) => deckSlug(deck.name) === slug) ?? decks.find((deck) => deck.aliases?.includes(slug)));
