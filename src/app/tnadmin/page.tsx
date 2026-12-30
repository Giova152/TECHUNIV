import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { TnAdminDashboard } from "@/components/TnAdminDashboard";

export const metadata: Metadata = {
  title: "Administration TECHUNIV",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  await connection();
  const authenticated = await isAdminAuthenticated();
  return <TnAdminDashboard initialAuthenticated={authenticated} />;
}

export default function TnAdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-slate-500">
            Chargement de l&apos;espace d&apos;administration...
          </div>
        }
      >
        <AdminGate />
      </Suspense>
    </div>
  );
}
