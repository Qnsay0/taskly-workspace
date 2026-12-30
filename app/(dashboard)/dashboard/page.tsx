import { getTasks } from "@/app/actions/task";
import DataTabel from "@/components/DataTabel";
import { auth } from "@/lib/auth";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck2,
  CircleDot,
  ListTodo,
  Sparkles,
} from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const Page = () => {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
};

const DashboardContent = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signIn");
  }

  const [tasks, completedTasks] = await Promise.all([
    getTasks(false),
    getTasks(true),
  ]);

  const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const todayKey = dateKeyFormatter.format(new Date());
  const todayTasks = tasks
    .filter((task) => dateKeyFormatter.format(task.deadline) === todayKey)
    .sort((a, b) => a.deadline.getTime() - b.deadline.getTime());
  const overdueTasksCount = tasks.filter(
    (task) => dateKeyFormatter.format(task.deadline) < todayKey,
  ).length;
  const allTasksCount = tasks.length + completedTasks.length;
  const completionRate =
    allTasksCount > 0
      ? Math.round((completedTasks.length / allTasksCount) * 100)
      : 0;
  const currentDate = new Intl.DateTimeFormat("pl-PL", {
    timeZone: "Europe/Warsaw",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  const stats = [
    {
      label: "Aktywne",
      value: tasks.length,
      helper: "zadania w toku",
      icon: CircleDot,
      accent: "text-indigo-600",
      iconClassName: "bg-indigo-50 text-indigo-600 ring-indigo-100",
    },
    {
      label: "Na dziś",
      value: todayTasks.length,
      helper: "dzisiejszy plan",
      icon: CalendarCheck2,
      accent: "text-cyan-600",
      iconClassName: "bg-cyan-50 text-cyan-600 ring-cyan-100",
    },
    {
      label: "Po terminie",
      value: overdueTasksCount,
      helper: overdueTasksCount > 0 ? "wymagają uwagi" : "wszystko na czas",
      icon: AlertTriangle,
      accent: overdueTasksCount > 0 ? "text-rose-600" : "text-slate-600",
      iconClassName:
        overdueTasksCount > 0
          ? "bg-rose-50 text-rose-600 ring-rose-100"
          : "bg-slate-50 text-slate-500 ring-slate-100",
    },
  ];

  return (
    <main className="relative flex min-h-0 min-w-0 flex-1 flex-col gap-4 pb-4 sm:gap-6">
      <section className="relative isolate overflow-hidden rounded-2xl bg-slate-950 px-5 py-6 text-white shadow-xl shadow-slate-300/40 sm:rounded-[2rem] sm:px-8 sm:py-9 sm:shadow-2xl lg:px-10">
        <div className="absolute -bottom-40 left-1/3 -z-10 size-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 -z-10 size-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -bottom-20 left-2/3 -z-10 size-100 rounded-full bg-cyan-400/15 blur-2xl" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
              <Sparkles className="size-3.5 text-cyan-200" />
              {currentDate}
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Dzień dobry, {session.user.name.split(" ")[0]}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Masz dziś {todayTasks.length}{" "}
              {todayTasks.length === 1 ? "zadanie" : "zadań"}. Skup się na tym,
              co najważniejsze — resztę uporządkujemy za Ciebie.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Statystyki"
        className="grid gap-3 min-[480px]:grid-cols-3 sm:gap-4"
      >
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60 sm:p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <p
                  className={`mt-2 text-3xl font-semibold tracking-tight ${stat.accent}`}
                >
                  {stat.value.toString().padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.helper}</p>
              </div>
              <span
                className={`grid size-11 place-items-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105 ${stat.iconClassName}`}
              >
                <stat.icon className="size-5" />
              </span>
            </div>
          </article>
        ))}
      </section>

      <section>
        <article className="flex min-h-80 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:gap-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                <ListTodo className="size-5" />
              </span>
              <div>
                <h2 className="font-semibold text-slate-950">Plan na dziś</h2>
                <p className="mt-0.5 hidden text-sm text-slate-500 min-[400px]:block">
                  Zadania z dzisiejszym terminem.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <span className="hidden rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 min-[440px]:inline-flex">
                {todayTasks.length}
              </span>
              <Link
                href="/dashboard/tasks"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-indigo-500/20 h-8"
              >
                <span className="hidden sm:inline">
                  Zobacz wszystkie zadania
                </span>
                <span className="sm:hidden">Wszystkie</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {todayTasks.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <DataTabel tasks={todayTasks} />
            </div>
          ) : (
            <div className="grid flex-1 place-items-center px-6 py-12 text-center">
              <div>
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-500">
                  <CalendarCheck2 className="size-7" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-800">
                  Czysty kalendarz
                </h3>
                <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-slate-500">
                  Brak zadań na dziś. Możesz zaplanować coś nowego albo złapać
                  oddech.
                </p>
              </div>
            </div>
          )}
        </article>
      </section>
    </main>
  );
};

const DashboardSkeleton = () => (
  <div className="animate-pulse space-y-6">
    <div className="h-64 rounded-[2rem] bg-slate-200" />
    <div className="grid gap-4 md:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="h-32 rounded-2xl bg-slate-100" />
      ))}
    </div>
    <div className="h-80 rounded-2xl bg-slate-100" />
  </div>
);

export default Page;
