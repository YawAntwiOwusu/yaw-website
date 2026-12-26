import { exportFoundersCsv } from "@/lib/firstdomain/actions/admin-actions";
import { requireAdmin } from "@/lib/firstdomain/auth/admin";
import { json } from "@/lib/http";

export async function GET(request: Request) {
  try {
    await requireAdmin(request);
    const csv = await exportFoundersCsv(request);
    return new Response(csv, {
      status: 200,
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": 'attachment; filename="founders.csv"',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    const status = message === "Unauthorized" ? 401 : 500;
    return json({ error: message }, status);
  }
}
