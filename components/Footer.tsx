interface FooterProps {
  className?: string;
}

const links = [
  { label: "X", href: "https://twitter.com/yawantwiowusu" },
  { label: "YouTube", href: "https://www.youtube.com/@yawonthemove" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yawantwiowusu/" },
  { label: "Printmote", href: "https://printmote.com" },
] as const;

export default function Footer({ className = "" }: FooterProps) {
  return (
    <footer className={`page-padding py-10 md:py-12 ${className}`}>
      <div className="page-container flex flex-wrap items-center justify-between gap-3 text-[13px] text-subtle">
        <a
          href="mailto:me@yawantwiowusu.com"
          className="hover:text-foreground transition-colors"
        >
          me@yawantwiowusu.com
        </a>
        <div className="flex flex-wrap gap-3.5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
