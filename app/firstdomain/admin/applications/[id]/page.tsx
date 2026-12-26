import { Link, type LoadContext, type PageProps } from "vessel-react";
import { eq } from "drizzle-orm";
import { requireDb, applications } from "@/lib/firstdomain/db";
import { ReviewWorkspace } from "@/components/firstdomain/admin/ReviewWorkspace";
import SeoTags from "@/components/SeoTags";
import { requireAdminPage } from "@/lib/firstdomain/auth/admin";
import { notFound } from "@/lib/http";
import { serializeForClient } from "@/lib/serialize";

export async function load({ request, params }: LoadContext<"id">) {
  await requireAdminPage(request);
  const db = requireDb();

  const [application] = await db
    .select()
    .from(applications)
    .where(eq(applications.id, params.id))
    .limit(1);

  if (!application) notFound();

  return { application: serializeForClient(application) };
}

export default function ApplicationReviewPage({ data }: PageProps<typeof load>) {
  const { application } = data;

  return (
    <>
      <SeoTags title={`Review: ${application.projectName} | First Domain`} />
      <div>
        <Link
          href="/firstdomain/admin/applications"
          className="text-sm text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Applications
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          {application.projectName}
        </h1>
        <p className="text-slate-600">{application.fullName}</p>
        <div className="mt-8">
          <ReviewWorkspace application={application} />
        </div>
      </div>
    </>
  );
}
