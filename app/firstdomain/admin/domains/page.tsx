import type { LoadContext, PageProps } from "vessel-react";
import { desc, eq } from "drizzle-orm";
import {
  requireDb,
  domainRegistrations,
  applications,
} from "@/lib/firstdomain/db";
import { DomainQueue } from "@/components/firstdomain/admin/DomainQueue";
import SeoTags from "@/components/SeoTags";
import { requireAdminPage } from "@/lib/firstdomain/auth/admin";
import { serializeForClient } from "@/lib/serialize";

export async function load({ request }: LoadContext) {
  await requireAdminPage(request);
  const db = requireDb();

  const registrations = await db
    .select({
      registration: domainRegistrations,
      application: {
        fullName: applications.fullName,
        projectName: applications.projectName,
        email: applications.email,
      },
    })
    .from(domainRegistrations)
    .innerJoin(
      applications,
      eq(domainRegistrations.applicationId, applications.id)
    )
    .orderBy(desc(domainRegistrations.createdAt));

  const items = registrations.map((r) => ({
    ...r.registration,
    application: r.application,
  }));

  return { registrations: serializeForClient(items) };
}

export default function AdminDomainsPage({ data }: PageProps<typeof load>) {
  return (
    <>
      <SeoTags title="Domain Management | First Domain" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Domain Management</h1>
        <p className="mt-1 text-slate-600">
          Register domains for winners via Namecheap API
        </p>
        <div className="mt-6">
          <DomainQueue registrations={data.registrations} />
        </div>
      </div>
    </>
  );
}
