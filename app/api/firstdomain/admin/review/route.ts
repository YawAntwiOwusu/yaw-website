import { updateApplicationReview } from "@/lib/firstdomain/actions/admin-actions";
import { handleAdminJson } from "@/lib/firstdomain/admin-route";
import type { ApplicationStatus } from "@/lib/firstdomain/types";

export async function POST(request: Request) {
  return handleAdminJson(request, async () => {
    const body = await request.json();
    const { applicationId, ...data } = body as {
      applicationId: string;
      status: ApplicationStatus;
      scoreProductReadiness?: number | null;
      scoreImpact?: number | null;
      scoreVision?: number | null;
      scoreExecution?: number | null;
      scoreLaunchReadiness?: number | null;
      internalNotes?: string;
      builderWallPublic?: boolean;
    };
    return updateApplicationReview(request, applicationId, data);
  });
}
