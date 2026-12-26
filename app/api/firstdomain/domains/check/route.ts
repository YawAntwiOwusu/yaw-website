import {
  checkDomainAvailability,
  generateDomainCandidates,
} from "@/lib/firstdomain/namecheap/client";
import { json } from "@/lib/http";

export async function POST(request: Request) {
  try {
    const { projectName } = await request.json();

    if (!projectName || typeof projectName !== "string") {
      return json({ error: "Project name is required" }, 400);
    }

    const domains = generateDomainCandidates(projectName);
    if (domains.length === 0) {
      return json({ error: "Invalid project name" }, 400);
    }

    const results = await checkDomainAvailability(domains);

    return json({ results });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Domain check failed";
    return json({ error: message }, 500);
  }
}
