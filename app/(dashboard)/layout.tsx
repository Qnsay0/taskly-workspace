import Sidebar from "@/components/Sidebar";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { AddTaskForm } from "@/components/AddTaskForm";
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
        <header className="z-30 flex h-14 shrink-0 items-center gap-3 border-b border-slate-200/70 bg-white/90 px-3 backdrop-blur sm:h-16 sm:px-5 md:static md:border-0 md:bg-transparent md:px-6">
          <SidebarTrigger />
          <div className="ml-auto">
            <AddTaskForm />
          </div>
        </header>

        <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 pt-2 sm:p-5 md:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
