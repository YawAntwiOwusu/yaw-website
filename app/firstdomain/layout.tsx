import type { ReactNode } from "react";
import { FirstDomainHeader } from "@/components/firstdomain/FirstDomainHeader";
import { FirstDomainFooter } from "@/components/firstdomain/FirstDomainFooter";

export default function FirstDomainLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <FirstDomainHeader />
      <main className="flex-1">{children}</main>
      <FirstDomainFooter />
    </div>
  );
}
