import type { ActionContext, PageProps } from "vessel-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SeoTags from "@/components/SeoTags";
import { passwordsMatch } from "@/lib/firstdomain/auth/admin";
import {
  createSessionToken,
  sessionCookieHeader,
} from "@/lib/firstdomain/auth/session";
import { redirect } from "@/lib/http";

export async function action({ formData, headers, request }: ActionContext) {
  const password = formData.get("password");
  const adminPassword = process.env.FIRSTDOMAIN_ADMIN_PASSWORD;

  if (!adminPassword) {
    return { error: "Admin password is not configured" };
  }

  if (typeof password !== "string" || password.length === 0) {
    return { error: "Password is required" };
  }

  if (!passwordsMatch(password, adminPassword)) {
    return { error: "Incorrect password" };
  }

  const token = await createSessionToken();
  headers.append("Set-Cookie", sessionCookieHeader(token, request));
  redirect("/firstdomain/admin");
}

export default function AdminSignInPage({
  actionData,
  pending,
}: PageProps<undefined, typeof action>) {
  return (
    <>
      <SeoTags title="First Domain Admin" />
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>First Domain Admin</CardTitle>
            <CardDescription>
              Enter the admin password to continue.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form method="post" className="space-y-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoFocus
                  autoComplete="current-password"
                />
              </div>
              {actionData?.error && (
                <p className="text-sm text-red-600">{actionData.error}</p>
              )}
              <Button type="submit" className="w-full" disabled={pending}>
                {pending ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
