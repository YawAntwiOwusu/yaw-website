import { Suspense } from "react";
import type { LoadContext, PageProps } from "vessel-react";
import { and, desc, eq, ilike, or } from "drizzle-orm";
import { requireDb, applications } from "@/lib/firstdomain/db";
import { ApplicationsTable } from "@/components/firstdomain/admin/ApplicationsTable";
import SeoTags from "@/components/SeoTags";
import { requireAdminPage } from "@/lib/firstdomain/auth/admin";
import { serializeForClient } from "@/lib/serialize";

export async function load({ request }: LoadContext) {
  await requireAdminPage(request);
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const db = requireDb();

  const conditions = [];

  if (params.status && params.status !== "all") {
    conditions.push(
      eq(
        applications.status,
        params.status as typeof applications.status.enumValues[number]
      )
    );
  }
  if (params.country && params.country !== "all") {
    conditions.push(eq(applications.country, params.country));
  }
  if (params.category && params.category !== "all") {
    conditions.push(eq(applications.category, params.category));
  }
  if (params.launchStage && params.launchStage !== "all") {
    conditions.push(eq(applications.launchStage, params.launchStage));
  }
  if (params.search) {
    conditions.push(
      or(
        ilike(applications.fullName, `%${params.search}%`),
        ilike(applications.projectName, `%${params.search}%`),
        ilike(applications.email, `%${params.search}%`)
      )
    );
  }

  const allApps = await db
    .select()
    .from(applications)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(applications.createdAt));

  const countries = [...new Set(allApps.map((a) => a.country))].sort();
  const categories = [...new Set(allApps.map((a) => a.category))].sort();
  const launchStages = [...new Set(allApps.map((a) => a.launchStage))].sort();

  return {
    applications: serializeForClient(allApps),
    filters: {
      country: params.country ?? "",
      category: params.category ?? "",
      launchStage: params.launchStage ?? "",
      status: params.status ?? "",
      search: params.search ?? "",
    },
    countries,
    categories,
    launchStages,
  };
}

export default function AdminApplicationsPage({ data }: PageProps<typeof load>) {
  return (
    <>
      <SeoTags title="Applications | First Domain" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Applications</h1>
        <p className="mt-1 text-slate-600">
          {data.applications.length} application
          {data.applications.length !== 1 ? "s" : ""}
        </p>
        <div className="mt-6">
          <Suspense fallback={<div>Loading...</div>}>
            <ApplicationsTable
              applications={data.applications}
              filters={data.filters}
              countries={data.countries}
              categories={data.categories}
              launchStages={data.launchStages}
            />
          </Suspense>
        </div>
      </div>
    </>
  );
}
