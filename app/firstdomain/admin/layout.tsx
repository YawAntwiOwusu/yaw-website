import type { ReactNode } from "react";
import { AdminNav } from "@/components/firstdomain/admin/AdminNav";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <meta name="robots" content="noindex, nofollow" />
      <div className="min-h-screen bg-slate-50">
        <AdminNav />
        <div className="mx-auto max-w-7xl px-6 py-8">{children}</div>
      </div>
    </>
  );
}
