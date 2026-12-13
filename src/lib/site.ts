export const siteOrigin = "https://www.overextendedmagic.com";
export const discordInviteUrl = "https://discord.gg/WtCZkHv9k3";

const socialCoverUrl = `${siteOrigin}/artwork/overextended-social-golden-clouds-srgb.jpg`;
const socialCoverAlt =
  "Overextended, Tempest 1997 through Eventide 2008. Eternal Witness sits among golden clouds beside the format introduction.";

export const socialCoverMeta = [
  { property: "og:image", content: socialCoverUrl },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: socialCoverAlt },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:image", content: socialCoverUrl },
  { name: "twitter:image:alt", content: socialCoverAlt },
];
