import { registerDomainForApplication } from "@/lib/firstdomain/actions/admin-actions";
import { handleAdminJson } from "@/lib/firstdomain/admin-route";

export async function POST(request: Request) {
  return handleAdminJson(request, async () => {
    const { applicationId } = await request.json();
    return registerDomainForApplication(request, applicationId);
  });
}
