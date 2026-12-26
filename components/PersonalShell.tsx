import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import Footer from "./Footer";

interface PersonalShellProps {
  children: ReactNode;
}

export default function PersonalShell({ children }: PersonalShellProps) {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <div className="flex-1 page-padding pb-6">{children}</div>
      <Footer />
    </main>
  );
}
