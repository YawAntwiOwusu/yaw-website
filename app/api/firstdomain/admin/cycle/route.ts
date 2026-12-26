import { updateCycleStatus } from "@/lib/firstdomain/actions/admin-actions";
import { handleAdminJson } from "@/lib/firstdomain/admin-route";
import type { CycleStatus } from "@/lib/firstdomain/types";

export async function POST(request: Request) {
  return handleAdminJson(request, async () => {
    const { cycleId, status } = (await request.json()) as {
      cycleId: string;
      status: CycleStatus;
    };
    return updateCycleStatus(request, cycleId, status);
  });
}
