"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { QuickAssistButton } from "./QuickAssistButton";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/tnadmin");

  if (isAdmin) {
    return <main className="flex-1 min-w-0">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 min-w-0">{children}</main>
      <Footer />
      <QuickAssistButton />
    </>
  );
}
