import { redirect } from "@/lib/http";

export function load() {
  redirect("/firstdomain#search");
}

export default function CheckDomainPage() {
  return null;
}
