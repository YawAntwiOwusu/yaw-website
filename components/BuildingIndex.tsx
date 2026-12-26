const items: Array<{
  name: string;
  period: string;
  line: string;
  logo: string;
  logoClassName: string;
  href?: string;
}> = [
  {
    name: "Printmote",
    period: "Now",
    line: "Growth infrastructure for Africa's print economy, starting with commercial print, merch, and event check-in in Ghana. Founded in 2025; crossed GHS 100k in revenue in year one.",
    logo: "/building/printmote.svg",
    logoClassName: "bg-hover p-1.5",
    href: "https://printmote.com",
  },
  {
    name: "SpaceXSI Community",
    period: "Now",
    line: "Build Ambassador, part of the SpaceXSI Community, supporting AI-native developers and builders in Ghana.",
    logo: "/building/grok-build.svg",
    logoClassName: "bg-transparent",
  },
  {
    name: "PubFas",
    period: "2026",
    line: "AI tool for high-CTR YouTube titles, SEO tags, timestamps, and descriptions.",
    logo: "/building/pubfas.svg",
    logoClassName: "bg-hover p-1.5",
    href: "http://pubfas.com",
  },
  {
    name: "Daakye Digital",
    period: "Now",
    line: "Product and commercial growth at Daakye Digital.",
    logo: "/building/daakye.png",
    logoClassName: "bg-hover p-1.5",
    href: "https://daakyedigital.com",
  },
];

export default function BuildingIndex() {
  return (
    <section aria-labelledby="building-heading">
      <h2
        id="building-heading"
        className="border-b border-line pb-2 font-mono text-[11px] uppercase tracking-[0.04em] text-subtle"
      >
        Building
      </h2>
      <ul className="m-0 list-none p-0">
        {items.map((item) => {
          const body = (
            <>
              <img
                src={item.logo}
                alt=""
                width={40}
                height={40}
                className={`h-10 w-10 shrink-0 rounded-xl object-contain ${item.logoClassName}`}
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-subtle">
                    {item.period}
                  </span>
                </span>
                <span className="mt-0.5 block text-[13px] leading-[1.55] text-muted">
                  {item.line}
                </span>
              </span>
            </>
          );

          return (
            <li key={item.name} className="border-b border-line">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 py-3 text-inherit no-underline hover:opacity-80"
                >
                  {body}
                </a>
              ) : (
                <div className="flex items-start gap-3 py-3">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
