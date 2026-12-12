import Sidebar from "@/components/Sidebar";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<main>Sprawdzanie sesji...</main>}>
      <AuthenticatedDashboardLayout>{children}</AuthenticatedDashboardLayout>
    </Suspense>
  );
}

async function AuthenticatedDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return redirect("/signIn");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      role: true,
    },
  });

  return (
    <SidebarProvider>
      <Sidebar role={user?.role ?? "USER"} />

      <SidebarInset className="min-w-0 overflow-x-hidden">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center border-b border-slate-200/70 bg-white/90 px-3 backdrop-blur sm:px-4 md:static md:border-0 md:bg-transparent">
          <SidebarTrigger />
          <div className="flex justify-center items-center ml-auto size-8 rounded-full bg-red-400">
            <span className="text-white text-sm">
              {session.user.name.charAt(0).toUpperCase()}
              {session.user.name.charAt(1).toUpperCase()}
            </span>
          </div>
        </header>

        <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 pt-2 sm:p-5 md:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
