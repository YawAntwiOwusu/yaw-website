import type { PageProps } from "vessel-react";
import { desc, eq } from "drizzle-orm";
import { HeroSection } from "@/components/firstdomain/HeroSection";
import { WhyFirstDomain } from "@/components/firstdomain/WhyFirstDomain";
import { ProgramOverview } from "@/components/firstdomain/ProgramOverview";
import { WhoShouldApply } from "@/components/firstdomain/WhoShouldApply";
import { HowItWorks } from "@/components/firstdomain/HowItWorks";
import { SelectionCriteria } from "@/components/firstdomain/SelectionCriteria";
import { WinnersTeaser } from "@/components/firstdomain/WinnersTeaser";
import { FAQ } from "@/components/firstdomain/FAQ";
import { PersonalNote } from "@/components/firstdomain/PersonalNote";
import { ApplyCTA } from "@/components/firstdomain/ApplyCTA";
import SeoTags from "@/components/SeoTags";
import { getDb, winners } from "@/lib/firstdomain/db";

export async function load() {
  let recentWinners: Array<{
    slug: string;
    projectName: string;
    founderName: string;
    domain: string;
  }> = [];

  const db = getDb();
  if (db) {
    try {
      recentWinners = await db
        .select({
          slug: winners.slug,
          projectName: winners.projectName,
          founderName: winners.founderName,
          domain: winners.domain,
        })
        .from(winners)
        .where(eq(winners.published, true))
        .orderBy(desc(winners.createdAt))
        .limit(3);
    } catch {
      // DB not available yet
    }
  }

  return { recentWinners };
}

export default function FirstDomainPage({ data }: PageProps<typeof load>) {
  return (
    <>
      <SeoTags
        title="First Domain: Founder Discovery Platform"
        description="First Domain helps founders identify, support, and showcase the next generation of builders, starting with a domain for your startup."
      />
      <HeroSection />
      <WhyFirstDomain />
      <ProgramOverview />
      <WhoShouldApply />
      <HowItWorks />
      <SelectionCriteria />
      <WinnersTeaser recentWinners={data.recentWinners} />
      <FAQ />
      <PersonalNote />
      <ApplyCTA />
    </>
  );
}
