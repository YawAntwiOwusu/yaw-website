import { addWinnerUpdate } from "@/lib/firstdomain/actions/admin-actions";
import { handleAdminJson } from "@/lib/firstdomain/admin-route";

export async function POST(request: Request) {
  return handleAdminJson(request, async () => {
    const { winnerId, title, body } = await request.json();
    return addWinnerUpdate(request, winnerId, title, body);
  });
}
