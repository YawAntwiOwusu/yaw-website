import Logo from "./Logo";
import Navigation from "./Navigation";

export default function SiteHeader() {
  return (
    <header className="w-full page-padding pt-8 pb-8 md:pt-10 md:pb-10">
      <div className="page-container flex flex-wrap items-center justify-between gap-4">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}
