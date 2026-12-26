import Image from "@/components/SiteImage";
import { Link } from "vessel-react";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center leading-none text-foreground no-underline hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`}
      aria-label="Yaw, home"
    >
      <Image
        src="/yawlogo.png"
        alt="YAW"
        width={968}
        height={520}
        className="block h-12 w-auto sm:h-14 md:h-16"
        priority
        sizes="(max-width: 640px) 140px, 180px"
      />
    </Link>
  );
}
