import type { LoadContext, PageProps } from "vessel-react";
import { desc } from "drizzle-orm";
import { requireDb, winners } from "@/lib/firstdomain/db";
import { ContentManager } from "@/components/firstdomain/admin/ContentManager";
import SeoTags from "@/components/SeoTags";
import { requireAdminPage } from "@/lib/firstdomain/auth/admin";
import { serializeForClient } from "@/lib/serialize";

export async function load({ request }: LoadContext) {
  await requireAdminPage(request);
  const db = requireDb();
  const allWinners = await db
    .select()
    .from(winners)
    .orderBy(desc(winners.createdAt));

  return { winners: serializeForClient(allWinners) };
}

export default function AdminContentPage({ data }: PageProps<typeof load>) {
  return (
    <>
      <SeoTags title="Content Management | First Domain" />
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Content Management</h1>
        <p className="mt-1 text-slate-600">
          Manage winner stories, announcements, and progress updates
        </p>
        <div className="mt-6">
          <ContentManager winners={data.winners} />
        </div>
      </div>
    </>
  );
}
