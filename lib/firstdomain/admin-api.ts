async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

export function updateApplicationReview(
  applicationId: string,
  data: Record<string, unknown>
) {
  return postJson("/api/firstdomain/admin/review", { applicationId, ...data });
}

export function registerDomainForApplication(applicationId: string) {
  return postJson("/api/firstdomain/admin/register-domain", { applicationId });
}

export function updateCycleStatus(cycleId: string, status: string) {
  return postJson("/api/firstdomain/admin/cycle", { cycleId, status });
}

export function publishWinner(winnerId: string, story: string) {
  return postJson("/api/firstdomain/admin/publish-winner", { winnerId, story });
}

export function addWinnerUpdate(winnerId: string, title: string, body: string) {
  return postJson("/api/firstdomain/admin/winner-update", {
    winnerId,
    title,
    body,
  });
}

export async function exportFoundersCsv() {
  const response = await fetch("/api/firstdomain/admin/founders-csv");
  if (!response.ok) {
    throw new Error("Could not export founders");
  }
  return response.text();
}

export async function logoutAdmin() {
  await fetch("/api/firstdomain/admin/logout", { method: "POST" });
  window.location.assign("/firstdomain/admin/sign-in");
}
