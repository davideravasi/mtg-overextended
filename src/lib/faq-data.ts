export type FaqInline = string | { text: string; href: string };
export type FaqBlock = { paragraph: FaqInline[] } | { list: string[]; compact?: boolean };
export type FaqQuestion = { question: string; answer: string | FaqBlock[] };
export type FaqSection = { id: string; title: string; questions: FaqQuestion[] };

/** Cards on the Overextended banlist because the DCI banned them in Extended. */
export const historicalExtendedBans = [
  "Aether Vial", "Ancient Tomb", "Dark Ritual", "Disciple of the Vault", "Earthcraft", "Entomb", "Frantic Search", "Goblin Lackey",
  "Goblin Recruiter", "Grim Monolith", "Hermit Druid", "Lotus Petal", "Memory Jar", "Oath of Druids", "Replenish", "Sensei's Divining Top",
  "Skullclamp", "Survival of the Fittest", "Time Spiral", "Tinker", "Tolarian Academy", "Windfall", "Yawgmoth's Bargain", "Yawgmoth's Will",
];

/** Overextended legality of the cards discussed in the Classic Legacy answer. */
export const classicLegacyBannedPieces = ["Sensei's Divining Top", "Dread Return", "Aether Vial"];
export const classicLegacyLegalPieces = ["Show and Tell", "Sneak Attack"];
export const classicLegacyOutsidePool = ["Swords to Plowshares", "Path to Exile", "Wild Nacatl", "Emrakul, the Aeons Torn", "Natural Order", "Force of Will", "Phyrexian Dreadnought"];

export const faqSections: FaqSection[] = [
  {
    id: "format",
    title: "Format & philosophy",
    questions: [
      {
        question: "What is Overextended?",
        answer: [
          { paragraph: ["Overextended is an unofficial, nonrotating Magic: The Gathering format created in 2026. Its card pool runs from Tempest through Eventide, including Sixth Edition through Tenth Edition."] },
          { paragraph: [
            "Classic Extended rotated in large steps, as shown in ",
            { text: "the rotation history on MTG Wiki", href: "https://mtg.wiki/page/Extended#Online_variant" },
            ". Its two biggest card pools were the one that existed just before the October 2005 rotation, which removed the Tempest, Urza's and Masques blocks, and the one that existed just before the October 2008 rotation, which removed the Invasion and Odyssey blocks as Shards of Alara arrived. Overextended joins those two pools into a single format that never rotates, with its own banlist.",
          ] },
          { paragraph: ["You can revisit a favorite Extended deck and tune it for opponents it never faced in its original season."] },
        ],
      },
      {
        question: "What are the unique selling points of the format?",
        answer: [
          { paragraph: ["Two generations of Extended share a permanent home. You can sleeve up Aluren against Doran Junk, or give Psychatog a mana base with Polluted Delta and Watery Grave. The pool stays fixed, so a deck you build today can keep playing as people discover new matchups."] },
          { paragraph: ["Even choosing a removal spell changes how your deck plays. Lightning Bolt, Swords to Plowshares and Path to Exile all fall outside the pool. A white control deck might choose Condemn to answer an attacker for one mana, or splash black for Vindicate to answer a creature, an enchantment or even a land. In red, Firebolt gives you a second shot through flashback, while Incinerate lets you keep mana open on the opponent’s turn."] },
        ],
      },
      {
        question: "Why Tempest through Eventide?",
        answer: [
          { paragraph: ["Each boundary brings a different generation of Extended decks into the pool."] },
          { list: [
            "Why start at Tempest: Tempest opened the Rath cycle and introduced competitive staples like Wasteland and Intuition. Starting here leaves out the original dual lands and Force of Will while capturing the golden age of old border Extended.",
            "Why end at Eventide: Eventide was the final expansion before Shards of Alara changed card design by introducing mythic rares. Ending here brings Ravnica shocklands, Tarmogoyf, Dark Confidant and the original five Lorwyn planeswalkers into the format, without the power creep that followed.",
            "Two eras in one pool: classic old border engines like Aluren, Psychatog and The Rock can face new border powerhouses like Affinity, Domain Zoo and Doran Junk.",
          ] },
        ],
      },
      {
        question: "Wasn't Overextended already the name of another format?",
        answer: [
          { paragraph: ["Yes. Before Modern's introduction in 2011, Gavin Verhey promoted a community format called Overextended with a Mercadian Masques starting point, as a response to Extended shrinking to four years. Once Wizards of the Coast introduced Modern later that year, the original Overextended never materialized as a lasting format."] },
          { paragraph: ["This project carries the name as a tribute to that community effort, with its own boundaries, Tempest through Eventide, and its own banlist."] },
        ],
      },
      {
        question: "Does the format use old Magic rules?",
        answer: "Overextended uses current Magic rules and Oracle text, including for online play. Combat damage does not use the stack, and there is no mana burn.",
      },
    ],
  },
  {
    id: "card-pool",
    title: "Card pool & printings",
    questions: [
      {
        question: "Were additional sets or box sets considered?",
        answer: [
          { paragraph: ["Yes. Early proposals considered Beatdown, Anthologies, Battle Royale, Portal and Judge Gift Cards. Those releases could have brought in individual staples such as Lightning Bolt and Mishra's Factory."] },
          { paragraph: ["Those proposals made legality depend on isolated reprints and starter sets. The final rule is easier to follow: a card needs a printing in a Tempest–Eventide expansion or Sixth through Tenth Edition. Supplemental sets and promos do not add cards to the pool."] },
        ],
      },
      {
        question: "Can I use a newer printing of a legal card?",
        answer: "Yes. Once a card is legal, you can play any authentic printing of it, including a newer edition or a different border.",
      },
    ],
  },
  {
    id: "banlist",
    title: "Banlist & balance",
    questions: [
      {
        question: "How was the banlist created?",
        answer: [
          { paragraph: ["The starting point was the official DCI Extended banlists from September 2005 and August 2008. Overextended retains the following historical bans."] },
          { list: historicalExtendedBans, compact: true },
          { paragraph: ["The additional bans account for interactions between cards that spent little or no time together in Extended. They give testing a conservative starting point and can be revisited as the metagame develops."] },
        ],
      },
      {
        question: "Isn't the banlist too cautious?",
        answer: "Yes, deliberately so. Some of these cards could break the format. Others could be so efficient that nearly every deck in their color would start with four copies, leaving less room to try something different. We’d rather start cautiously and unban cards later, once we’ve seen how the format plays.",
      },
      {
        question: "Why is Brainstorm banned?",
        answer: "Onslaught fetchlands let you shuffle away the cards you put back with Brainstorm. With Ravnica shocklands supporting several colors, that interaction could make four Brainstorms the starting point for most blue decks. The ban leaves room for Ponder, Opt and other choices. Testing may change that assessment.",
      },
      {
        question: "Why ban Dread Return without banning Dredge enablers?",
        answer: "Banning Dread Return takes away Dredge’s explosive reanimation finish. Golgari Grave-Troll and Stinkweed Imp still fill the graveyard, and Bridge from Below turns creatures sacrificed to Cabal Therapy into Zombies. How strong that plan is, especially before sideboarding, remains an open question.",
      },
      {
        question: "Why is Sensei's Divining Top banned?",
        answer: "Repeated Top activations take time, often on both players’ turns. Tournament time was a central concern when Extended banned Top in 2008. Overextended keeps that ban, with the Counterbalance interaction giving another reason for caution.",
      },
      {
        question: "Why are Chrome Mox and red rituals legal when Dark Ritual and Lotus Petal are banned?",
        answer: "Chrome Mox asks you to give up a nonartifact, nonland card to produce mana. Rite of Flame and Seething Song produce red mana and help keep historical Storm decks such as TEPS playable. Testing those decks will show how much these costs matter when a player can chain several rituals and tutors in one turn.",
      },
      {
        question: "Isn't Vampiric Tutor too powerful?",
        answer: "Vampiric Tutor was legal in classic Extended and qualifies here through Sixth Edition. It costs a card and two life, and you usually have to wait for your next draw. Finding exactly the answer or combo piece you need is a considerable payoff. Whether those costs are enough is a priority for combo testing.",
      },
      {
        question: "Why is Parallax Tide banned?",
        answer: "Premodern showed how Parallax Tide can exile up to five lands permanently. Stifle can counter the trigger that returns them. Another route is to remove Tide while its exile abilities are still on the stack. The return trigger resolves first, then the lands are exiled. Overextended adopted the ban from the outset.",
      },
      {
        question: "Why isn't Parallax Wave banned?",
        answer: "Parallax Wave raises many of the same concerns as Parallax Tide. With Replenish and Serra’s Sanctum banned, we expect the combo with Opalescence to be harder to assemble and far less common. White has few cheap, unconditional answers to creatures in Overextended, so we think it’s worth keeping a powerful removal spell like Wave legal.",
      },
      {
        question: "Is the metagame already established?",
        answer: "No. The example decks are starting points drawn from historical lists. The combined pool gives those decks new cards and new opponents, so their old tournament finishes tell only part of the story. Testing across Storm, Dredge, fair decks and mana denial will help establish which strategies hold up.",
      },
    ],
  },
  {
    id: "comparisons",
    title: "Other formats & cost",
    questions: [
      {
        question: "How is this different from Premodern?",
        answer: [
          { paragraph: ["Premodern's card pool runs from Fourth Edition through Scourge. Overextended starts later, at Tempest, and ends later, at Eventide. Several cards that shape Premodern are absent here, including the following."] },
          { list: ["Survival of the Fittest", "Gaea's Cradle", "Replenish", "Oath of Druids", "Phyrexian Dreadnought", "Lion's Eye Diamond", "Stasis", "Gush"], compact: true },
          { paragraph: ["All of these are either banned in Overextended or outside its card pool."] },
          { paragraph: ["In exchange, Overextended gains the Mirrodin, Kamigawa, Ravnica, Time Spiral, Lorwyn and Shadowmoor blocks, which bring shocklands, equipment, creatures like Dark Confidant and Tarmogoyf, and Lorwyn's planeswalkers. The formats also have separate banlists; Overextended is not simply Premodern with extra sets."] },
        ],
      },
      {
        question: "How is this different from Millennium?",
        answer: [
          { paragraph: ["Millennium starts at Mercadian Masques. Overextended also includes the Tempest and Urza’s blocks. Those earlier sets open up strategies of their own and give players more ways to build decks that exist in both formats."] },
          { paragraph: ["The formats also have different banlists. One difference you’ll notice when building a mana base is that Overextended allows fetchlands and Millennium bans them. The Millennium community organizes games on Discord."] },
        ],
      },
      {
        question: "How is this different from Legacy?",
        answer: "Legacy grows with new releases. Overextended’s pool ends at Eventide, so later Commander and Modern Horizons cards never enter it. Original dual lands and Force of Will fall outside the pool, and Brainstorm is banned. Even familiar archetypes play differently when you build their mana bases around shocklands and choose from a different set of counters and removal.",
      },
      {
        question: "Why not just play Classic Legacy?",
        answer: [
          { paragraph: ["Classic Legacy is a community format that keeps Legacy as it was up to Rise of the Eldrazi. Overextended aims for something different:"] },
          { list: ["Lower power level", "A smaller card pool", "No need for original dual lands", "Relatively cheap, if you set Intuition aside"] },
          { paragraph: [
            "The difference shows when you go through ",
            { text: "the Classic Legacy metagame on MTGDecks", href: "https://mtgdecks.net/Classic-Legacy" },
            " deck by deck:",
          ] },
          { list: [
            "Countertop: not available. Sensei's Divining Top is banned.",
            "Maverick and Bant Aggro: not available. Swords to Plowshares and Path to Exile are outside the card pool.",
            "Dredge: playable but weaker, without Dread Return.",
            "Zoo: playable but weaker, without Wild Nacatl.",
            "Sneak and Show keeps its two key spells, Sneak Attack and Show and Tell. Emrakul, the Aeons Torn falls outside the card pool.",
            "Bant Order: not available. Natural Order is outside the card pool.",
            "Merfolk: partly available, without Aether Vial or Force of Will.",
            "Painter: playable only as a blue deck, while in Classic Legacy it is a red and white deck.",
            "Stiflenought: not available. Phyrexian Dreadnought is outside the card pool.",
          ] },
        ],
      },
      {
        question: "Is Overextended a budget format or Reserved List free?",
        answer: "Some Reserved List cards are legal in Overextended, including Humility, Recurring Nightmare, and Intuition. Adapting a Legacy deck can cost less because you don’t need original dual lands. The price of a deck still depends on which Reserved List cards it uses, if any, and how many copies it needs.",
      },
    ],
  },
];
