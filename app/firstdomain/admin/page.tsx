import { Link, type LoadContext, type PageProps } from "vessel-react";
import { eq, desc, sql } from "drizzle-orm";
import {
  requireDb,
  applications,
  applicationCycles,
  domainRegistrations,
  founders,
} from "@/lib/firstdomain/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CycleControls } from "@/components/firstdomain/admin/CycleControls";
import SeoTags from "@/components/SeoTags";
import { requireAdminPage } from "@/lib/firstdomain/auth/admin";
import { serializeForClient } from "@/lib/serialize";

export async function load({ request }: LoadContext) {
  await requireAdminPage(request);
  const db = requireDb();

  const [currentCycle] = await db
    .select()
    .from(applicationCycles)
    .orderBy(desc(applicationCycles.createdAt))
    .limit(1);

  const [appStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      new: sql<number>`count(*) filter (where ${applications.status} = 'new')::int`,
      underReview: sql<number>`count(*) filter (where ${applications.status} = 'under_review')::int`,
      shortlisted: sql<number>`count(*) filter (where ${applications.status} = 'shortlisted')::int`,
      winners: sql<number>`count(*) filter (where ${applications.status} = 'winner')::int`,
    })
    .from(applications);

  const [founderCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(founders);

  const pendingDomains = await db
    .select()
    .from(domainRegistrations)
    .where(eq(domainRegistrations.status, "pending"));

  return {
    currentCycle: currentCycle ? serializeForClient(currentCycle) : null,
    appStats: appStats ?? { total: 0, new: 0, underReview: 0, shortlisted: 0, winners: 0 },
    founderCount: founderCount?.count ?? 0,
    pendingDomainCount: pendingDomains.length,
  };
}

export default function AdminDashboardPage({ data }: PageProps<typeof load>) {
  return (
    <>
      <SeoTags title="Admin Dashboard | First Domain" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-slate-600">
          First Domain program overview and monthly workflow
        </p>

        {data.currentCycle && (
          <div className="mt-8">
            <CycleControls cycle={data.currentCycle} />
          </div>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">
                Total Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{data.appStats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">
                Under Review
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{data.appStats.underReview}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">
                Founders in CRM
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{data.founderCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">
                Pending Domains
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{data.pendingDomainCount}</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 flex gap-4">
          <Button asChild>
            <Link href="/firstdomain/admin/applications">View Applications</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/firstdomain/admin/domains">Domain Queue</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
