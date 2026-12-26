import { Link, type ErrorPageProps } from "vessel-react";
import PersonalShell from "@/components/PersonalShell";

export default function NotFound({ data }: ErrorPageProps) {
  return (
    <>
      <title>{data.title || "Page not found"}</title>
      <PersonalShell>
        <div className="page-container">
          <h1 className="mb-3 text-lg font-semibold text-foreground">
            Page not found
          </h1>
          <p className="mb-6 text-sm leading-[1.6] text-muted">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="text-sm text-foreground underline underline-offset-[3px] hover:opacity-80"
          >
            Back home
          </Link>
        </div>
      </PersonalShell>
    </>
  );
}
