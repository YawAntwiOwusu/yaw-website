"use client";

import { Link } from "vessel-react";
import { usePathname } from "@/lib/navigation";
import { getNoteBySlug } from "@/lib/notes";

const items = [
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
] as const;

interface NavigationProps {
  className?: string;
}

export default function Navigation({ className = "" }: NavigationProps) {
  const pathname = usePathname();
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  const onArticlePage = Boolean(
    firstSegment && getNoteBySlug(firstSegment)
  );

  return (
    <nav
      className={`flex flex-wrap items-center gap-4 text-[13px] ${className}`}
      aria-label="Main navigation"
    >
      {items.map((item) => {
        const isActive =
          item.href === "/notes"
            ? pathname === "/notes" || onArticlePage
            : pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              isActive
                ? "font-medium text-foreground"
                : "text-muted hover:text-foreground transition-colors"
            }
            aria-current={isActive ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
      <a
        href="https://twitter.com/yawantwiowusu"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-subtle hover:text-foreground transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 fill-current"
        >
          <path d="M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578 9.3 9.3 0 0 1-2.958 1.13 4.66 4.66 0 0 0-7.938 4.25 13.229 13.229 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.647 4.647 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568 4.692 4.692 0 0 1-2.104.08 4.661 4.661 0 0 0 4.352 3.234 9.348 9.348 0 0 1-5.786 1.995 9.5 9.5 0 0 1-1.112-.065 13.175 13.175 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602a9.47 9.47 0 0 0 2.323-2.41z" />
        </svg>
        @yawantwiowusu
      </a>
    </nav>
  );
}
