import AboutPolaroidRow from "@/components/AboutPolaroidRow";

const ABOUT_PARAGRAPHS = [
  "I'm a product and commercial operator based in Accra.",
  "The short version of what I do: I take ideas and turn them into products that actually work in-market and make money. Not just slides, not just interfaces. Execution.",
  "Right now, I'm building Printmote, growth infrastructure for Africa's print economy, starting with commercial print, merch, and event check-in in Ghana. I founded it in 2025 and grew revenue past GHS 100k in year one while building out our own production and delivery operations so businesses get their print done right and delivered when promised.",
  "Alongside Printmote, I work in product at Daakye Digital, and I serve as a Build Ambassador, part of the SpaceXSI Community, running hackathons, workshops, and build sessions to help developers and builders in Ghana ship faster with AI tools.",
  "Before this, I worked at Dexwin on MTN Ghana's digital products, contributing to MyMTN and MTN Pulse. I led the redesign of mtnhoods.com, improving the airtime and data purchase flow for over 1 million daily users and adding new revenue through in-app advertising.",
  "I also co-founded Ubadi, a fintech product for families, where I led product strategy and development. Building in African fintech gave me a real education in product-market fit, distribution, and what customers actually pay for.",
  "Earlier in my career, I worked in media and digital content, producing work that reached millions. I've moved well past that lane, but it still shapes how I think about storytelling, distribution, and growth.",
  "Today my focus is simple: build real products, drive revenue, and own systems that compound.",
] as const;

export default function AboutSection() {
  return (
    <div className="page-container flex flex-col gap-10">
      <section className="flex flex-col gap-2.5" aria-labelledby="about-heading">
        <h1
          id="about-heading"
          className="text-lg font-semibold text-foreground"
        >
          About Yaw Antwi Owusu
        </h1>
        <AboutPolaroidRow />
        {ABOUT_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-[1.6] text-muted">
            {paragraph}
          </p>
        ))}
      </section>
    </div>
  );
}
