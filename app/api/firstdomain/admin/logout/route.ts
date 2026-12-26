import { clearSessionCookieHeader } from "@/lib/firstdomain/auth/session";
import { json } from "@/lib/http";

export async function POST(request: Request) {
  const response = json({ success: true });
  response.headers.append("Set-Cookie", clearSessionCookieHeader(request));
  return response;
}
