import { requireAdmin } from "@/lib/firstdomain/auth/admin";
import { json } from "@/lib/http";

export async function handleAdminJson(
  request: Request,
  run: () => Promise<unknown>
) {
  try {
    await requireAdmin(request);
    const result = await run();
    return json(result ?? { success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    const status = message === "Unauthorized" ? 401 : 500;
    return json({ error: message }, status);
  }
}
