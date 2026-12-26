import "@/lib/load-env.server";
import { readCookie, redirect } from "@/lib/http";
import {
  ADMIN_SESSION_COOKIE,
  verifySessionToken,
} from "./session";

export async function isAdminAuthenticated(request: Request): Promise<boolean> {
  if (!process.env.FIRSTDOMAIN_ADMIN_PASSWORD) {
    return process.env.NODE_ENV !== "production";
  }
  const token = readCookie(request, ADMIN_SESSION_COOKIE);
  return verifySessionToken(token);
}

export async function requireAdmin(request: Request) {
  const ok = await isAdminAuthenticated(request);
  if (!ok) {
    throw new Error("Unauthorized");
  }
  return { admin: true as const };
}

export async function requireAdminPage(request: Request) {
  const pathname = new URL(request.url).pathname;
  if (pathname.startsWith("/firstdomain/admin/sign-in")) return;

  if (!process.env.FIRSTDOMAIN_ADMIN_PASSWORD) {
    if (process.env.NODE_ENV === "production") {
      throw new Response(JSON.stringify({ error: "Admin auth is not configured" }), {
        status: 503,
        headers: { "content-type": "application/json" },
      });
    }
    return;
  }

  const ok = await isAdminAuthenticated(request);
  if (!ok) redirect("/firstdomain/admin/sign-in");
}

export function passwordsMatch(password: string, expected: string) {
  let mismatch = password.length === expected.length ? 0 : 1;
  for (let i = 0; i < expected.length; i++) {
    mismatch |= password.charCodeAt(i % Math.max(password.length, 1)) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}
