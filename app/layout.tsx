import type { ReactNode } from "react";
import Analytics from "@/components/Analytics";
import "./globals.compiled.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
      <link rel="icon" href="/favicon.png?v=2" type="image/png" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
      {children}
      <Analytics />
    </>
  );
}
