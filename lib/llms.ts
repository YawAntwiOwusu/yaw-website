import { getAllNotes } from "@/lib/notes";
import { SITE_URL, noteMetaDescription } from "@/lib/site";

const BIO =
  "Product and commercial operator in Accra. Founder of Printmote under Mote Technologies, building growth infrastructure for Africa's print economy, crossed GHS 100k revenue in year one. Product at Daakye Digital. Build Ambassador, part of the SpaceXSI Community. Prior work at Dexwin on MyMTN, MTN Pulse, and mtnhoods.com. Co-founder of Ubadi.";

const ABOUT_BIO = [
  "I'm a product and commercial operator based in Accra.",
  "The short version of what I do: I take ideas and turn them into products that actually work in-market and make money. Not just slides, not just interfaces. Execution.",
  "Right now, I'm building Printmote, growth infrastructure for Africa's print economy, starting with commercial print, merch, and event check-in in Ghana. I founded it in 2025 and grew revenue past GHS 100k in year one while building out our own production and delivery operations so businesses get their print done right and delivered when promised.",
  "Alongside Printmote, I work in product at Daakye Digital, and I serve as a Build Ambassador, part of the SpaceXSI Community, running hackathons, workshops, and build sessions to help developers and builders in Ghana ship faster with AI tools.",
  "Before this, I worked at Dexwin on MTN Ghana's digital products, contributing to MyMTN and MTN Pulse. I led the redesign of mtnhoods.com, improving the airtime and data purchase flow for over 1 million daily users and adding new revenue through in-app advertising.",
  "I also co-founded Ubadi, a fintech product for families, where I led product strategy and development. Building in African fintech gave me a real education in product-market fit, distribution, and what customers actually pay for.",
  "Earlier in my career, I worked in media and digital content, producing work that reached millions. I've moved well past that lane, but it still shapes how I think about storytelling, distribution, and growth.",
  "Today my focus is simple: build real products, drive revenue, and own systems that compound.",
];

const BUILDING = [
  {
    name: "Printmote",
    period: "Now",
    line: "Growth infrastructure for Africa's print economy, starting with commercial print, merch, and event check-in in Ghana. Founded in 2025; crossed GHS 100k in revenue in year one.",
    href: "https://www.printmote.com",
  },
  {
    name: "SpaceXSI Community",
    period: "Now",
    line: "Build Ambassador, part of the SpaceXSI Community, supporting AI-native developers and builders in Ghana.",
  },
  {
    name: "PubFas",
    period: "2026",
    line: "AI tool for high-CTR YouTube titles, SEO tags, timestamps, and descriptions.",
    href: "http://pubfas.com",
  },
  {
    name: "Daakye Digital",
    period: "Now",
    line: "Product and commercial growth at Daakye Digital.",
    href: "https://daakyedigital.com",
  },
];

function essayLink(note: { slug: string; title: string; excerpt?: string }) {
  return `- [${note.title}](${SITE_URL}/${note.slug}): ${noteMetaDescription(note)}`;
}

export function buildLlmsTxt(): string {
  const keyEssays = getAllNotes().slice(0, 7).map(essayLink);

  return [
    "# Yaw Antwi Owusu",
    "",
    `> ${BIO}`,
    "",
    "## Pages",
    "",
    `- [About](${SITE_URL}/about): Bio, background, and current work.`,
    `- [Notes](${SITE_URL}/notes): Essays on product, entrepreneurship, and building in Ghana.`,
    "",
    "## Key essays",
    "",
    ...keyEssays,
    "",
    "## Links",
    "",
    "- [Printmote](https://www.printmote.com): Growth infrastructure for Africa's print economy.",
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const essays = getAllNotes().map((note) => {
    return [
      `### ${note.title}`,
      "",
      `- URL: ${SITE_URL}/${note.slug}`,
      `- Published: ${note.datePublished}`,
      `- Category: ${note.category}`,
      `- Summary: ${noteMetaDescription(note)}`,
      "",
    ].join("\n");
  });

  return [
    "# Yaw Antwi Owusu",
    "",
    `> ${BIO}`,
    "",
    "## Bio",
    "",
    ...ABOUT_BIO.flatMap((paragraph) => [paragraph, ""]),
    "## Building",
    "",
    ...BUILDING.flatMap((item) => {
      const link = item.href ? ` (${item.href})` : "";
      return [`- ${item.name} (${item.period})${link}: ${item.line}`];
    }),
    "",
    "## Notes",
    "",
    `All published essays: ${SITE_URL}/notes`,
    "",
    ...essays,
    "## Links",
    "",
    `- [About](${SITE_URL}/about)`,
    `- [Notes](${SITE_URL}/notes)`,
    "- [Printmote](https://www.printmote.com)",
    "- [X](https://twitter.com/yawantwiowusu)",
    "- [LinkedIn](https://www.linkedin.com/in/yawantwiowusu/)",
    "- [YouTube](https://www.youtube.com/@yawonthemove)",
    "",
  ].join("\n");
}
