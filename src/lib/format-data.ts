export const bannedCards = [
  "Academy Rector", "Aether Vial", "Ancient Tomb", "Brainstorm", "City of Traitors", "Dark Ritual", "Disciple of the Vault", "Dread Return", "Earthcraft", "Entomb", "Flash", "Frantic Search", "Gaea's Cradle", "Goblin Lackey",
  "Goblin Recruiter", "Grim Monolith", "Gush", "Hermit Druid", "Lotus Petal",
  "Memory Jar", "Mox Diamond", "Oath of Druids", "Parallax Tide", "Replenish", "Sensei's Divining Top", "Serra's Sanctum",
  "Show and Tell", "Skullclamp", "Survival of the Fittest", "Time Spiral", "Tinker",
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
];

export type Deck = { name: string; archetype: string; colors: string; description?: string; cover?: string; /** Earlier ?deck= values that must keep opening this deck after a rename. */ aliases?: string[]; main: [number, string][]; side: [number, string][] };

export const decks: Deck[] = [
  {
    name: "Eternal Garden", archetype: "Prison", colors: "RGUW",
    description: 'Eternal Garden, or “Lands”, is a famous Legacy archetype that started seeing play with the printing of Life from the Loam. Without access to many of Magic: The Gathering’s earliest sets, the deck loses part of its oppressive prison power, but it remains playable thanks to alternative ways to lock down the combat step.',
    main: [[4,"Manabond"],[4,"Exploration"],[4,"Life from the Loam"],[3,"Crucible of Worlds"],[3,"Intuition"],[3,"Engineered Explosives"],[4,"Treetop Village"],[1,"Nantuko Monastery"],[4,"Rishadan Port"],[4,"Wasteland"],[3,"Tranquil Thicket"],[1,"Kor Haven"],[1,"Ghost Quarter"],[1,"Prahv, Spires of Order"],[3,"Quicksand"],[1,"Barbarian Ring"],[1,"Nomad Stadium"],[1,"Academy Ruins"],[1,"Mindslaver"],[3,"Stomping Ground"],[1,"Temple Garden"],[3,"Breeding Pool"],[2,"Windswept Heath"],[2,"Wooded Foothills"],[1,"Forest"],[1,"Island"]],
    side: [[4,"Leyline of the Void"],[1,"Pithing Needle"],[1,"Seismic Assault"],[3,"Krosan Grip"],[4,"Chalice of the Void"],[1,"Ray of Revelation"],[1,"Firebolt"]],
  },
  {
    name: "Aluren", archetype: "Combo", colors: "UGB", cover: "Aluren",
    description: "Aluren is a blue-green-black combo deck built around the card of the same name. The goal is to get Aluren into play with Cavern Harpy, Man-o'-War and Spike Feeder in hand. In Overextended, Vampiric Tutor and Intuition help the deck find its key pieces.\n\nThis list recreates the Extended Aluren deck that rotated out of the metagame in 2006. Further innovation was developed between 2006 and 2008, so you can find more inspiration in this [article](https://articles.starcitygames.com/articles/innovations-innovator-aluren-quite-possibly-the-most-powerful-deck-in-legacy/). Note that Imperial Recruiter is not legal in Overextended, but the core concept remains the same.",
    main: [[4,"Breeding Pool"],[1,"Overgrown Tomb"],[4,"Forest"],[4,"Havenwood Battleground"],[3,"Island"],[4,"Polluted Delta"],[1,"Swamp"],[2,"Yavimaya Coast"],[1,"Auriok Champion"],[4,"Birds of Paradise"],[1,"Cavern Harpy"],[1,"Cloud of Faeries"],[2,"Dream Stalker"],[1,"Eternal Witness"],[3,"Raven Familiar"],[4,"Wall of Blossoms"],[4,"Ponder"],[4,"Intuition"],[4,"Cabal Therapy"],[4,"Living Wish"],[4,"Aluren"]],
    side: [[1,"Auriok Champion"],[1,"Cavern Harpy"],[3,"Eternal Witness"],[1,"Genesis"],[1,"Gilded Drake"],[1,"Maggot Carrier"],[1,"Masticore"],[1,"Raven Familiar"],[1,"Stern Proctor"],[4,"Pernicious Deed"]],
  },
  {
    name: "Enduring Ideal", archetype: "Combo", colors: "WUBRG", cover: "Enduring Ideal",
    description: "Ideal is an iconic Extended deck that uses combo pieces to assemble a winning board state, with Enduring Ideal as its centerpiece. Lotus Bloom and Pentad Prism accelerate its mana production, allowing it to cast Enduring Ideal as quickly as possible. Once it resolves, the deck can search for powerful enchantments such as Form of the Dragon, Solitary Confinement, Dovescape, and Honden of Seeing Winds and put them directly onto the battlefield to lock down the opponent and secure victory. Orim's Chant and Pernicious Deed provide disruption to control the game and protect the combo.",
    main: [[4, "Orim's Chant"], [4, "Seething Song"], [4, "Lotus Bloom"], [4, "Tinder Farm"], [4, "Windswept Heath"], [4, "Pentad Prism"], [4, "Burning Wish"], [2, "Ponder"], [2, "Peer Through Depths"], [3, "Enduring Ideal"], [3, "Ancient Spring"], [3, "Sacred Foundry"], [3, "Form of the Dragon"], [3, "Sulfur Vent"], [3, "Solitary Confinement"], [2, "Godless Shrine"], [2, "Dovescape"], [1, "Pernicious Deed"], [1, "Boseiju, Who Shelters All"], [1, "City of Brass"], [1, "Honden of Seeing Winds"], [1, "Mikokoro, Center of the Sea"], [1, "Plains"]],
    side: [[1, "Enduring Ideal"], [4, "Leyline of the Void"], [3, "Sphere of Law"], [2, "Tormod's Crypt"], [1, "Cranial Extraction"], [1, "Vindicate"], [1, "Pyroclasm"], [1, "Morningtide"], [1, "Shatterstorm"]],
  },
  {
    name: "Merfolk", archetype: "Tempo", colors: "U", cover: "Lord of Atlantis",
    description: "Merfolk became an iconic deck during the Lorwyn cycle. The list presented here is focused on mana denying the opponent via Stifle, Wasteland and Back to Basics. Other variations of the deck play Mutavault and Rishadan Port instead.",
    main: [[3,"Back to Basics"],[4,"Ponder"],[4,"Cursecatcher"],[4,"Daze"],[4,"Counterspell"],[12,"Island"],[4,"Lord of Atlantis"],[4,"Merrow Reejerey"],[4,"Polluted Delta"],[4,"Silvergill Adept"],[3,"Stifle"],[2,"Tidal Warrior"],[1,"Tidings"],[1,"Kira, Great Glass-Spinner"],[2,"Umezawa's Jitte"],[4,"Wasteland"]],
    side: [[1,"Back to Basics"],[2,"Engineered Explosives"],[1,"Mirrorweave"],[2,"Pithing Needle"],[4,"Psionic Blast"],[1,"Tormod's Crypt"],[4,"Thorn of Amethyst"]],
  },
  {
    name: "Painter", archetype: "Control/Combo", colors: "URG", cover: "Painter's Servant",
    description: "Painter Grindstone is a classic combo deck that wins by milling the opponent's entire library with Painter's Servant and Grindstone on the battlefield. Since neither Red Elemental Blast nor Pyroblast is available in Overextended, the strongest version is a primarily mono-blue build that splashes shock lands to support Engineered Explosives. Unlike the fast-mana red versions commonly found in Legacy, this variant is fundamentally a control deck.",
    main: [[3,"Painter's Servant"],[4,"Trinket Mage"],[2,"Engineered Explosives"],[2,"Grindstone"],[1,"Tormod's Crypt"],[3,"Vedalken Shackles"],[4,"Accumulated Knowledge"],[4,"Counterspell"],[2,"Thwart"],[3,"Muddle the Mixture"],[3,"Repeal"],[2,"Spell Snare"],[1,"Cryptic Command"],[3,"Jace Baleren"],[1,"Academy Ruins"],[12,"Island"],[3,"Flooded Strand"],[3,"Polluted Delta"],[1,"Seat of the Synod"],[2,"Breeding Pool"],[1,"Steam Vents"]],
    side: [[1,"Sower of Temptation"],[4,"Chill"],[2,"Spell Snare"],[3,"Firespout"],[1,"Threads of Disloyalty"],[1,"Meekstone"],[3,"Tormod's Crypt"]],
  },
  {
    name: "Welder Midrange", archetype: "Midrange", colors: "RG", cover: "Goblin Welder",
    description: "The deck uses Mulch to fill the graveyard with reanimation targets while locking the opponent down with Tangle Wire, Trinisphere, and Smokestack. Myr Servitor provides a recurring blocker that keeps returning as long as the opponent cannot disrupt the graveyard.",
    main: [[4, "Birds of Paradise"], [4, "Wall of Roots"], [4, "Goblin Welder"], [4, "Myr Servitor"], [1, "Scryb Ranger"], [1, "Llanowar Elves"], [1, "Razormane Masticore"], [1, "Genesis"], [1, "Solemn Simulacrum"], [1, "Sundering Titan"], [1, "Platinum Angel"], [1, "Triskelavus"], [4, "Tangle Wire"], [2, "Trinisphere"], [2, "Smokestack"], [1, "Sword of Fire and Ice"], [4, "Chord of Calling"], [4, "Mulch"], [3, "Mountain"], [4, "Wooded Foothills"], [4, "Stomping Ground"], [1, "Yavimaya Hollow"], [2, "Karplusan Forest"], [5, "Forest"]],
    side: [[2, "Blood Moon"], [2, "Pithing Needle"], [2, "Choke"], [2, "Tormod's Crypt"], [2, "Sun Droplet"], [2, "Pyroclasm"], [1, "Compost"], [1, "Viridian Shaman"], [1, "Ensnaring Bridge"]],
  },
  {
    name: "Rock", archetype: "Midrange", colors: "BG", cover: "Recurring Nightmare",
    description: "Rock is a classic midrange archetype from the era. Some versions ran Death Cloud, while others splashed white for Loxodon Hierarch. The list presented here is the classic black-green version built around Recurring Nightmare and Vampiric Tutor that won Grand Prix Seattle in 2005, with a few updates from sets released in the years that followed.",
    main: [[3, "Eternal Witness"], [2, "Kitchen Finks"], [1, "Deranged Hermit"], [2, "Withered Wretch"], [4, "Birds of Paradise"], [2, "Wall of Blossoms"], [1, "Kodama of the North Tree"], [2, "Vampiric Tutor"], [2, "Smother"], [4, "Cabal Therapy"], [2, "Thoughtseize"], [4, "Pernicious Deed"], [2, "Putrefy"], [2, "Recurring Nightmare"], [2, "Scrabbling Claws"], [1, "Phyrexian Arena"], [4, "Treetop Village"], [4, "Overgrown Tomb"], [5, "Forest"], [4, "Swamp"], [1, "Twilight Mire"], [2, "Bloodstained Mire"], [1, "Volrath's Stronghold"], [1, "Dust Bowl"], [1, "Yavimaya Hollow"], [1, "Llanowar Wastes"]],
    side: [[3, "Engineered Plague"], [2, "Cranial Extraction"], [2, "Kitchen Finks"], [1, "Withered Wretch"], [1, "Choke"], [1, "Diabolic Edict"], [2, "Pithing Needle"], [2, "Duress"], [1, "Naturalize"]],
  },
  {
    name: "Previous Level Blue", aliases: ["next-level-blue"], archetype: "Control", colors: "UGBR", cover: "Vedalken Shackles",
    description: "In the 2007–2008 Extended season, Patrick Chapin’s Next Level Blue changed how players viewed Tarmogoyf. Until then, it had been seen as a card for beatdown and midrange decks; Chapin put it in a blue control shell built around the Counterbalance and Sensei’s Divining Top lock, and brought the phrase “next level” into Magic’s vocabulary.\n\nPrevious Level Blue is the tongue-in-cheek answer. For Grand Prix Vancouver in February 2008, Paul Cheon cut Counterbalance entirely and played a more traditional blue control deck: a full set of Vedalken Shackles, Threads of Disloyalty, plenty of counterspells and Tarmogoyf as the finisher. He won the tournament with it.\n\nThis list was chosen over Next Level Blue because Sensei’s Divining Top was banned in Extended in 2008 and is banned in Overextended as well. Without Top, the Counterbalance lock falls apart, while Cheon’s deck only used it to smooth its draws, so the three Tops are simply replaced with three Ponders.",
    main: [[4, "Tarmogoyf"], [4, "Ancestral Vision"], [4, "Counterspell"], [4, "Cryptic Command"], [4, "Spell Snare"], [3, "Force Spike"], [3, "Ponder"], [2, "Repeal"], [1, "Rude Awakening"], [3, "Threads of Disloyalty"], [4, "Vedalken Shackles"], [10, "Snow-Covered Island"], [4, "Flooded Strand"], [4, "Polluted Delta"], [2, "Breeding Pool"], [1, "Steam Vents"], [1, "Watery Grave"], [1, "Academy Ruins"], [1, "Miren, the Moaning Well"]],
    side: [[4, "Tormod's Crypt"], [3, "Ancient Grudge"], [3, "Sower of Temptation"], [3, "Tsabo's Decree"], [2, "Yixlid Jailer"]],
  },
  {
    name: "Dark Goblin", archetype: "Aggro/Combo", colors: "RBG", cover: "Patriarch's Bidding",
    description: "Dark Goblin follows the Goblin Bidding tradition that emerged in Onslaught-era Standard, notably with Wolfgang Eder’s Goblins at the 2003 World Championship. Patriarch’s Bidding gave an aggressive tribal deck a second life: instead of running out of threats after a sweeper, it could bring its Goblins back for another attack.\n\nThe archetype carried that engine into Extended. Goblin Matron finds the right tool, Goblin Ringleader refills the hand, and Skirk Prospector turns expendable Goblins into mana. With Goblin Warchief granting haste, a resolved Bidding can turn a quiet battlefield into a lethal one, while Goblin Sharpshooter and Siege-Gang Commander provide reach beyond combat. Lorwyn and Morningtide strengthened the mana base with Auntie’s Hovel and Mutavault.\n\nThis Overextended version is adapted from Chris Nighbor’s winning Goblin Bidding list at the Indianapolis PTQ for Pro Tour Hollywood in February 2008. The main deck retains that list’s aggressive core and reanimation engine, with an additional Goblin Sharpshooter replacing the sideboard Gempalm Incinerator.",
    main: [[3, "Gempalm Incinerator"], [4, "Goblin Matron"], [4, "Goblin Piledriver"], [4, "Goblin Ringleader"], [1, "Goblin Sharpshooter"], [4, "Goblin Warchief"], [4, "Mogg Fanatic"], [4, "Mogg War Marshal"], [1, "Siege-Gang Commander"], [4, "Skirk Prospector"], [1, "Tin Street Hooligan"], [4, "Chrome Mox"], [2, "Patriarch's Bidding"], [4, "Auntie's Hovel"], [1, "Blood Crypt"], [4, "Bloodstained Mire"], [4, "Mountain"], [2, "Mutavault"], [1, "Overgrown Tomb"], [1, "Pendelhaven"], [3, "Wooded Foothills"]],
    side: [[1, "Goblin Sharpshooter"], [3, "Ancient Grudge"], [2, "Krosan Grip"], [4, "Cabal Therapy"], [1, "Patriarch's Bidding"], [4, "Tormod's Crypt"]],
  },
  {
    name: "RUG Thresh", aliases: ["rug-tresh"], archetype: "Tempo", colors: "URG", cover: "Nimble Mongoose",
    description: "RUG Thresh, known in the late 2000s as Canadian Threshold, is the quintessential tempo deck. The plan is simple and punishing: play a cheap and efficient threat, either Nimble Mongoose, which cannot be targeted, or an oversized Tarmogoyf, then strangle the opponent's mana with Wasteland, Daze and Stifle aimed at their fetch lands. When the opponent cannot develop their board, a single creature is often enough to win the game.\n\nIn Overextended the disruption engine remains intact. Shock lands take the place of the original dual lands, so the life total becomes a resource to manage. With Brainstorm banned, Opt joins Ponder to smooth the draws and fill the graveyard for threshold.\n\nCounterspell and Spell Snare replace Force of Will, while Incinerate takes over from Lightning Bolt as the main burn spell, with the bonus of stopping regeneration. In the sideboard, Guttural Response helps win counterspell fights in a format without Pyroblast.",
    main: [[1, "Vendilion Clique"], [4, "Nimble Mongoose"], [4, "Tarmogoyf"], [1, "Dead // Gone"], [4, "Opt"], [4, "Daze"], [4, "Fire // Ice"], [4, "Counterspell"], [4, "Incinerate"], [4, "Spell Snare"], [4, "Stifle"], [4, "Ponder"], [3, "Flooded Strand"], [1, "Wooded Foothills"], [2, "Polluted Delta"], [4, "Breeding Pool"], [4, "Steam Vents"], [4, "Wasteland"]],
    side: [[4, "Submerge"], [3, "Guttural Response"], [1, "Pyroclasm"], [2, "Krosan Grip"], [2, "Pithing Needle"], [3, "Tormod's Crypt"]],
  },
  {
    name: "Landstill", archetype: "Control", colors: "WUB", cover: "Standstill",
    description: "Landstill is a classic control archetype from the Extended and Legacy eras. Its namesake enchantment rewards a patient game plan, resolve Standstill on an empty or controlled battlefield and force the opponent to choose between waiting and casting a spell that gives you three fresh cards.\n\nWhile the opponent hesitates, the deck develops its mana and wins through creature lands or Decree of Justice. Activating Faerie Conclave and cycling Decree do not involve casting spells, so both can produce threats without breaking Standstill. Counterspell and Fact or Fiction support the long game, while Wrath of God, Humility and an Oblivion Stone that can be recovered with Academy Ruins keep the battlefield under control.\n\nThis Overextended version replaces Mishra's Factory with Faerie Conclave and the original dual lands with their shock land equivalents. Ponder replaces the banned Brainstorm, Mana Leak and Spell Snare fill the Force of Will slots, and a mix of Innocent Blood, Condemn and Last Breath takes the place of Swords to Plowshares.",
    main: [[2, "Eternal Dragon"], [3, "Engineered Explosives"], [1, "Oblivion Stone"], [4, "Ponder"], [4, "Counterspell"], [2, "Mana Leak"], [2, "Spell Snare"], [2, "Cunning Wish"], [2, "Fact or Fiction"], [2, "Innocent Blood"], [1, "Condemn"], [1, "Last Breath"], [3, "Decree of Justice"], [2, "Wrath of God"], [2, "Humility"], [4, "Standstill"], [1, "Academy Ruins"], [4, "Flooded Strand"], [4, "Island"], [4, "Faerie Conclave"], [2, "Plains"], [2, "Polluted Delta"], [1, "Godless Shrine"], [4, "Hallowed Fountain"], [1, "Watery Grave"]],
    side: [[4, "Meddling Mage"], [3, "Chill"], [1, "Engineered Plague"], [1, "Enlightened Tutor"], [3, "Extirpate"], [1, "Pulse of the Fields"], [1, "Return to Dust"], [1, "Slaughter Pact"]],
  },
];

export type CardType = "Creatures" | "Instants" | "Sorceries" | "Enchantments" | "Artifacts" | "Planeswalkers" | "Lands";

export const cardTypeOrder: CardType[] = ["Creatures", "Planeswalkers", "Instants", "Sorceries", "Enchantments", "Artifacts", "Lands"];

const typeGroups: Record<CardType, string[]> = {
  Planeswalkers: ["Jace Baleren"],
  Creatures: ["Eternal Dragon", "Meddling Mage", "Vendilion Clique", "Nimble Mongoose", "Gempalm Incinerator", "Goblin Matron", "Goblin Piledriver", "Goblin Ringleader", "Goblin Sharpshooter", "Goblin Warchief", "Mogg Fanatic", "Mogg War Marshal", "Siege-Gang Commander", "Skirk Prospector", "Tin Street Hooligan", "Yixlid Jailer", "Venser, Shaper Savant", "Tarmogoyf", "Gaddock Teeg", "Sakura-Tribe Elder", "Kitchen Finks", "Deranged Hermit", "Withered Wretch", "Kodama of the North Tree", "Wall of Roots", "Goblin Welder", "Myr Servitor", "Scryb Ranger", "Llanowar Elves", "Razormane Masticore", "Solemn Simulacrum", "Sundering Titan", "Platinum Angel", "Triskelavus", "Viridian Shaman", "Painter's Servant", "Trinket Mage", "Sower of Temptation", "Cursecatcher", "Lord of Atlantis", "Merrow Reejerey", "Silvergill Adept", "Tidal Warrior", "Kira, Great Glass-Spinner", "Riptide Pilferer", "Auriok Champion", "Birds of Paradise", "Cavern Harpy", "Cloud of Faeries", "Dream Stalker", "Eternal Witness", "Raven Familiar", "Wall of Blossoms", "Genesis", "Gilded Drake", "Maggot Carrier", "Stern Proctor", "Arcbound Ravager", "Atog", "Blistering Firecat", "Disciple of the Vault", "Flametongue Kavu", "Frogmite", "Grim Lavamancer", "Keldon Marauders", "Myr Enforcer", "Psychatog", "Ravenous Baloth", "Somber Hoverguard", "Spark Elemental"],
  Instants: ["Condemn", "Last Breath", "Pulse of the Fields", "Return to Dust", "Slaughter Pact", "Dead // Gone", "Opt", "Fire // Ice", "Submerge", "Guttural Response", "Peer Through Depths", "Tsabo's Decree", "Mystical Tutor", "Enlightened Tutor", "Force Spike", "Ancient Grudge", "Thirst for Knowledge", "Extirpate", "Naturalize", "Vampiric Tutor", "Putrefy", "Diabolic Edict", "Chord of Calling", "Cryptic Command", "Thwart", "Muddle the Mixture", "Repeal", "Spell Snare", "Daze", "Stifle", "Mirrorweave", "Psionic Blast", "Orim's Chant", "Seething Song", "Brainstorm", "Intuition", "Krosan Grip", "Ray of Revelation", "Accumulated Knowledge", "Coffin Purge", "Counterspell", "Cunning Wish", "Echoing Truth", "Fact or Fiction", "Incinerate", "Lava Dart", "Mana Leak", "Moment's Peace", "Shatter", "Smother"],
  Sorceries: ["Innocent Blood", "Decree of Justice", "Wrath of God", "Patriarch's Bidding", "Rude Awakening", "Ancestral Vision", "Thoughtseize", "Mulch", "Firespout", "Ponder", "Tidings", "Burning Wish", "Enduring Ideal", "Cranial Extraction", "Vindicate", "Pyroclasm", "Morningtide", "Shatterstorm", "Cabal Therapy", "Living Wish", "Life from the Loam", "Gamble", "Chainer's Edict", "Deep Analysis", "Duress", "Firebolt", "Haunting Echoes", "Molten Rain", "Rift Bolt", "Thoughtcast"],
  Enchantments: ["Standstill", "Humility", "Counterbalance", "Recurring Nightmare", "Phyrexian Arena", "Engineered Plague", "Choke", "Blood Moon", "Compost", "Chill", "Threads of Disloyalty", "Back to Basics", "Form of the Dragon", "Solitary Confinement", "Dovescape", "Honden of Seeing Winds", "Sphere of Law", "Aluren", "Manabond", "Exploration", "Leyline of the Void", "Seismic Assault", "Pernicious Deed", "Seal of Fire", "Sulfuric Vortex"],
  Artifacts: ["Oblivion Stone", "Chrome Mox", "Scrabbling Claws", "Tangle Wire", "Trinisphere", "Smokestack", "Sword of Fire and Ice", "Sun Droplet", "Grindstone", "Vedalken Shackles", "Meekstone", "Umezawa's Jitte", "Thorn of Amethyst", "Lotus Bloom", "Pentad Prism", "Tormod's Crypt", "Scroll Rack", "Masticore", "Crucible of Worlds", "Mox Diamond", "Chalice of the Void", "Chromatic Sphere", "Cranial Plating", "Engineered Explosives", "Pithing Needle", "Welding Jar", "Mindslaver", "Ensnaring Bridge"],
  Lands: ["Faerie Conclave", "Auntie's Hovel", "Blood Crypt", "Mutavault", "Pendelhaven", "Ghost Quarter", "Tolaria West", "Snow-Covered Island", "Tree of Tales", "Hallowed Fountain", "Miren, the Moaning Well", "Llanowar Wastes", "Twilight Mire", "Bloodstained Mire", "Volrath's Stronghold", "Dust Bowl", "Maze of Ith", "Yavimaya Hollow", "Karplusan Forest", "Flooded Strand", "Steam Vents", "Tinder Farm", "Ancient Spring", "Sacred Foundry", "Sulfur Vent", "Godless Shrine", "Boseiju, Who Shelters All", "City of Brass", "Mikokoro, Center of the Sea", "Plains", "Overgrown Tomb", "Forest", "Havenwood Battleground", "Yavimaya Coast", "Treetop Village", "Nantuko Monastery", "Rishadan Port", "Wasteland", "Tranquil Thicket", "Kor Haven", "Prahv, Spires of Order", "Desert", "Quicksand", "Kher Keep", "Petrified Field", "Barbarian Ring", "Nomad Stadium", "Academy Ruins", "Stomping Ground", "Temple Garden", "Breeding Pool", "Windswept Heath", "Wooded Foothills", "Blinkmoth Nexus", "Darksteel Citadel", "Darkwater Catacombs", "Glimmervoid", "Great Furnace", "Island", "Mountain", "Polluted Delta", "Seat of the Synod", "Swamp", "Underground River", "Vault of Whispers", "Watery Grave"],
};

/** Card type used to group visual decklists. Add new deck cards here. */
export const cardTypes: Record<string, CardType> = Object.fromEntries(
  cardTypeOrder.flatMap((type) => typeGroups[type].map((name) => [name, type])),
);

/** URL-friendly deck identifier used by the /decks?deck=… search param. */
export const deckSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Deck matching a /decks?deck=… value, or undefined when it matches none. */
export const findDeckBySlug = (slug: string | undefined) =>
  slug === undefined
    ? undefined
    : (decks.find((deck) => deckSlug(deck.name) === slug) ?? decks.find((deck) => deck.aliases?.includes(slug)));
