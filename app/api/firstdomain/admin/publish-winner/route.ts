import { publishWinner } from "@/lib/firstdomain/actions/admin-actions";
import { handleAdminJson } from "@/lib/firstdomain/admin-route";

export async function POST(request: Request) {
  return handleAdminJson(request, async () => {
    const { winnerId, story } = await request.json();
    return publishWinner(request, winnerId, story);
  });
}
