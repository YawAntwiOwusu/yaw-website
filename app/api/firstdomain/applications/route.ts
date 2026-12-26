import { submitApplication } from "@/lib/firstdomain/actions/submit-application";
import { json } from "@/lib/http";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await submitApplication(body);

    if (!result.success) {
      return json({ error: result.error }, 400);
    }

    return json({
      success: true,
      applicationId: result.applicationId,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Submission failed";
    return json({ error: message }, 500);
  }
}
