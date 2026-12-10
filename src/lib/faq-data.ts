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

/** Banned cards from the Tempest and Urza's blocks quoted in the Millennium answer. */
export const earlyBlockBans = ["Tolarian Academy", "Gaea's Cradle", "Serra's Sanctum", "City of Traitors", "Mox Diamond", "Grim Monolith", "Yawgmoth's Will"];

/** Cards the Classic Legacy answer describes as banned here, and as outside the card pool. */
export const classicLegacyBannedPieces = ["Sensei's Divining Top", "Dread Return", "Show and Tell", "Aether Vial"];
export const classicLegacyOutsidePool = ["Swords to Plowshares", "Path to Exile", "Wild Nacatl", "Natural Order", "Force of Will", "Phyrexian Dreadnought"];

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
          { paragraph: ["The goal is nostalgia with room for new deckbuilding, not an exact reconstruction of a single historical tournament season."] },
        ],
      },
      {
        question: "Why Tempest through Eventide?",
        answer: [
          { paragraph: ["The boundaries define both the gameplay texture and the design philosophy of the format:"] },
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
        answer: "No. Overextended uses current Magic rules, as applied in Standard, so it can also be played online. The card pool is historical, but combat damage does not use the stack and mana burn does not return. Current Oracle text applies to the cards.",
      },
    ],
  },
  {
    id: "card-pool",
    title: "Card pool & removal",
    questions: [
      {
        question: "Why aren't Lightning Bolt, Swords to Plowshares or Path to Exile legal?",
        answer: "They are outside the card pool, not banned cards. Lightning Bolt and Swords to Plowshares were not printed in the included expansions or Sixth through Tenth Edition, and Path to Exile first appeared in Conflux in 2009. Their absence is part of the format's identity: choosing between cards such as Smother, Incinerate, Firebolt, Innocent Blood, Porphyry Nodes and Vindicate becomes a meaningful deckbuilding decision rather than defaulting to the same removal package.",
      },
      {
        question: "Were additional sets or box sets considered?",
        answer: [
          { paragraph: ["Early on, supplemental releases and box sets were evaluated, including Beatdown, Anthologies, Battle Royale and Portal, as well as Judge Gift Cards to potentially bring in specific staples like Lightning Bolt or Mishra's Factory."] },
          { paragraph: ["However, including box sets or promotional releases made the pool feel arbitrary and cluttered, introducing isolated reprints or cards with simplified starter rules. To maintain clear, coherent rules and a clean format identity, Overextended strictly includes premier tournament expansions from Tempest through Eventide alongside Sixth Edition through Tenth Edition. No supplemental box sets, promotional series or single card exceptions are included."] },
        ],
      },
      {
        question: "Can I use a newer printing of a legal card?",
        answer: "Yes. Legality depends on whether the card was printed in one of the format's legal sets, not on the edition or border of the physical copy you sleeve up. Any authentic printing of a legal card is permitted.",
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
          { paragraph: ["The official DCI Extended banlists from September 2005 and August 2008 provided the starting point. These cards are banned here because they really were banned in Extended, not because of an arbitrary decision:"] },
          { list: historicalExtendedBans, compact: true },
          { paragraph: ["The remaining cards on the banlist are additional conservative choices for this combined card pool. The historical lists are references, not proof that today's format is solved: bringing eras together creates interactions and deckbuilding possibilities that their original metagames did not fully explore. The current banlist is the starting position for testing, not a claim that every decision is final."] },
        ],
      },
      {
        question: "Why is Brainstorm banned?",
        answer: "This is a conservative design choice, not a claim that Brainstorm has already been proven too strong here. With Onslaught fetchlands, Ravnica shocklands and a wide selection of blue cards available together, the concern is that it becomes a default four copies in blue decks and narrows their construction. Keeping it banned also gives Overextended an identity distinct from Legacy and leaves room for Ponder, Opt and other card selection. Testing may challenge that judgment.",
      },
      {
        question: "Why ban Dread Return without banning Dredge enablers?",
        answer: "Dredge still has Golgari Grave-Troll, Stinkweed Imp, Bridge from Below and Cabal Therapy. Dread Return is banned to remove a major explosive reanimation finish while leaving the graveyard engine playable. This does not establish that the remaining deck is fair or that every game is interactive: Dredge can still be very strong, especially before sideboarding, and needs focused testing.",
      },
      {
        question: "Why is Sensei's Divining Top banned?",
        answer: "Top was banned in Extended in 2008, with tournament time concerns central to that decision. Repeated activations and library manipulation can consume considerable time. Its interaction with Counterbalance adds another reason for caution in this pool. Overextended keeps the historical ban rather than assuming that a powerful and time-consuming engine must be part of every blue control deck.",
      },
      {
        question: "Why are Chrome Mox and red rituals legal when Dark Ritual and Lotus Petal are banned?",
        answer: "The format does not ban every form of acceleration. Chrome Mox requires exiling a nonartifact, nonland card and costs a card; Rite of Flame and Seething Song provide red mana and support historical Storm decks such as TEPS. These costs help distinguish them from other accelerants, but they do not guarantee safe combo speeds. Their legality is a starting judgment that needs testing, particularly when several rituals, tutors and engines are combined.",
      },
      {
        question: "Isn't Vampiric Tutor too powerful?",
        answer: "It is one of the clearest cards to keep an eye on. Vampiric Tutor was legal in classic Extended and is in the pool through Sixth Edition. Losing a card and two life, and normally waiting to draw the tutored card, are real costs, but access to almost any answer or combo piece is extremely strong. Its current legality is not a guarantee of balance; combo testing should help establish whether those costs are enough in this environment.",
      },
      {
        question: "Why is Parallax Tide banned?",
        answer: "This is a preventive ban based on what was learned in Premodern. Parallax Tide can exile up to five lands, which normally return when it leaves the battlefield. Premodern has shown how easily that return can be avoided, with Stifle or by removing Parallax Tide in response to its own activations, leaving an opponent without lands for the rest of the game. Rather than waiting for that lock to cause problems here, the card is banned from the start.",
      },
      {
        question: "Is the metagame already established?",
        answer: "No. The example decks are starting points inspired by historical lists, not tournament results or a tier ranking. Combining eras may create entirely new decks, and a conservative banlist cannot rule out unexpected combinations. Storm shells, Dredge and other potentially explosive engines are important testing targets, alongside fair decks and mana denial. Match results and actual play patterns matter more than assumptions about how strong a card used to be.",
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
          { paragraph: ["Premodern's card pool runs from Fourth Edition through Scourge. Overextended starts later, at Tempest, and ends later, at Eventide. Beyond the different timeline, the games feel very different because several Premodern pillars are missing. Major Premodern staples include:"] },
          { list: ["Survival of the Fittest", "Gaea's Cradle", "Replenish", "Oath of Druids", "Phyrexian Dreadnought", "Lion's Eye Diamond", "Stasis", "Gush"], compact: true },
          { paragraph: ["All of these are either banned in Overextended or outside its card pool."] },
          { paragraph: ["In exchange, Overextended gains the Mirrodin, Kamigawa, Ravnica, Time Spiral, Lorwyn and Shadowmoor blocks, which bring shocklands, equipment, creatures like Dark Confidant and Tarmogoyf, and Lorwyn's planeswalkers. The formats also have separate banlists; Overextended is not simply Premodern with extra sets."] },
        ],
      },
      {
        question: "How is this different from Millennium?",
        answer: [
          { paragraph: ["Millennium is another community format built on cards from the same years. It starts at Mercadian Masques, so the Tempest and Urza's blocks are outside its pool. It bans the fetchlands, while Brainstorm, Daze and Gush are all legal. It is organized through a Discord server."] },
          { paragraph: ["The first idea for Overextended was to follow that same starting point. Adding just two older blocks turned out to be a fair price to pay for more tools and more decks. The main cost is Intuition, an expensive and very good card that Gifts Ungiven cannot fully replace. Most of the other expensive or overpowered cards from those two blocks are banned, for both price and power level, including:"] },
          { list: earlyBlockBans, compact: true },
          { paragraph: ["The banlists also go in opposite directions. In Overextended the fetchlands and Daze are legal, while Brainstorm and Gush are banned."] },
        ],
      },
      {
        question: "How is this different from Legacy?",
        answer: "Overextended has a fixed historical pool rather than Legacy's expanding one. Original dual lands and Force of Will are outside that pool, Brainstorm is banned, and new Commander or Modern Horizons cards do not enter it. Shocklands, different counterspells and different removal change how familiar archetypes play. It shares some cards and strategies with Legacy, but aims for its own experience rather than being a cheaper copy of it.",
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
            "Sneak and Show: not available. Show and Tell is banned.",
            "Bant Order: not available. Natural Order is outside the card pool.",
            "Merfolk: partly available, without Aether Vial or Force of Will.",
            "Painter: playable only as a blue deck, while in Classic Legacy it is a red and white deck.",
            "Stiflenought: not available. Phyrexian Dreadnought is outside the card pool.",
          ] },
        ],
      },
      {
        question: "Is Overextended a budget format or Reserved List free?",
        answer: "Neither is guaranteed. Excluding original dual lands and many older staples avoids some major costs, but legal Reserved List cards such as Intuition, Humility and Recurring Nightmare can still be expensive, and Intuition is the clearest outlier. Some expensive Legacy decks can be played here in a nerfed version, which could end up being less expensive.",
      },
    ],
  },
];
