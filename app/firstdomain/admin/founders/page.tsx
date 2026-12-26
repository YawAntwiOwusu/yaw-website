import type { LoadContext, PageProps } from "vessel-react";
import { desc } from "drizzle-orm";
import { requireDb, founders } from "@/lib/firstdomain/db";
import { FoundersTable } from "@/components/firstdomain/admin/FoundersTable";
import SeoTags from "@/components/SeoTags";
import { requireAdminPage } from "@/lib/firstdomain/auth/admin";
import { serializeForClient } from "@/lib/serialize";

export async function load({ request }: LoadContext) {
  await requireAdminPage(request);
  const db = requireDb();
  const allFounders = await db
    .select()
    .from(founders)
    .orderBy(desc(founders.createdAt));

  return { founders: serializeForClient(allFounders) };
}

export default function AdminFoundersPage({ data }: PageProps<typeof load>) {
  return (
    <>
      <SeoTags title="Founder CRM | First Domain" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Founder CRM</h1>
        <p className="mt-1 text-slate-600">
          {data.founders.length} founder{data.founders.length !== 1 ? "s" : ""} in
          database
        </p>
        <div className="mt-6">
          <FoundersTable founders={data.founders} />
        </div>
      </div>
    </>
  );
}
