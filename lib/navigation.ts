import { useEffect, useState } from "react";

function currentPathname() {
  return typeof window === "undefined" ? "/" : window.location.pathname;
}

function currentSearch() {
  return typeof window === "undefined" ? "" : window.location.search;
}

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("vessel:navigate", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("vessel:navigate", onChange);
  };
}

if (typeof window !== "undefined") {
  const notify = () => window.dispatchEvent(new Event("vessel:navigate"));
  const wrap = (method: "pushState" | "replaceState") => {
    const original = history[method].bind(history);
    history[method] = (...args: Parameters<History["pushState"]>) => {
      const result = original(...args);
      notify();
      return result;
    };
  };
  wrap("pushState");
  wrap("replaceState");
}

export function usePathname() {
  const [pathname, setPathname] = useState(currentPathname);

  useEffect(() => subscribeToLocation(() => setPathname(currentPathname())), []);

  return pathname;
}

export function useSearchParams() {
  const [search, setSearch] = useState(currentSearch);

  useEffect(() => subscribeToLocation(() => setSearch(currentSearch())), []);

  return new URLSearchParams(search);
}

export function useRouter() {
  return {
    push(href: string) {
      window.location.assign(href);
    },
    replace(href: string) {
      window.location.replace(href);
    },
    refresh() {
      window.location.reload();
    },
  };
}
