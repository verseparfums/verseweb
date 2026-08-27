import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F1E9DD] p-4 md:p-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 md:flex-row">
        <AdminNav />
        <main className="flex-1 rounded-2xl border border-[#C8AD83]/40 bg-[#F7F0E7] p-5">{children}</main>
      </div>
    </div>
  );
}
