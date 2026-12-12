import { getTasks } from "@/app/actions/task";
import { AddTaskForm } from "@/components/AddTaskForm";
import Table from "@/components/tasks/Table";
import { AlertTriangle, CheckCircle2, CircleDot, Sparkles } from "lucide-react";

const Page = async () => {
  const [tasks, completedTasks] = await Promise.all([
    getTasks(false),
    getTasks(true),
  ]);

  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const today = formatter.format(new Date());
  const overdueTasks = tasks.filter(
    (task) => formatter.format(task.deadline) < today,
  );
  const upcomingTasks = tasks.filter(
    (task) => formatter.format(task.deadline) >= today,
  );
  const completionRate =
    tasks.length + completedTasks.length > 0
      ? Math.round(
          (completedTasks.length / (tasks.length + completedTasks.length)) *
            100,
        )
      : 0;

  const stats = [
    {
      label: "Aktywne",
      value: tasks.length,
      helper: "wszystkie w toku",
      icon: CircleDot,
      valueClassName: "text-indigo-600",
      iconClassName: "bg-indigo-50 text-indigo-600 ring-indigo-100",
    },
    {
      label: "Ukończone",
      value: completedTasks.length,
      helper: `${completionRate}% wszystkich`,
      icon: CheckCircle2,
      valueClassName: "text-emerald-600",
      iconClassName: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    },
    {
      label: "Po terminie",
      value: overdueTasks.length,
      helper: overdueTasks.length > 0 ? "wymagają uwagi" : "wszystko na czas",
      icon: AlertTriangle,
      valueClassName:
        overdueTasks.length > 0 ? "text-rose-600" : "text-slate-700",
      iconClassName:
        overdueTasks.length > 0
          ? "bg-rose-50 text-rose-600 ring-rose-100"
          : "bg-slate-50 text-slate-500 ring-slate-100",
    },
  ];

  return (
    <main className="relative flex min-h-0 min-w-0 flex-1 flex-col gap-4 pb-4 sm:gap-6">
      <header className="relative isolate overflow-hidden rounded-2xl bg-slate-950 px-5 py-6 text-white shadow-xl shadow-slate-300/40 sm:rounded-[2rem] sm:px-8 sm:py-9 sm:shadow-2xl">
        <div className="absolute -right-20 -top-32 -z-10 size-80 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 -z-10 size-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 -z-10 size-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-7">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur">
              <Sparkles className="size-3.5 text-cyan-300" />
              Task workspace
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Twoje zadania
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Jeden przejrzysty widok do planowania pracy, kontroli terminów i
              śledzenia postępu.
            </p>
          </div>
          <AddTaskForm />
        </div>
      </header>

      <section className="space-y-6" aria-label="Listy zadań">
        <Table
          tasks={upcomingTasks}
          title="Do zrobienia"
          description="Zadania z dzisiejszym lub przyszłym terminem."
          emptyTitle="Wszystko zrobione"
          emptyDescription="Nie masz obecnie żadnych zadań do wykonania."
          variant="active"
        />
        <Table
          tasks={overdueTasks}
          title="Po terminie"
          description="Zaległe zadania wymagające Twojej uwagi."
          emptyTitle="Wszystko na czas"
          emptyDescription="Nie masz żadnych zaległych zadań. Tak trzymaj!"
          variant="overdue"
        />
        <Table
          tasks={completedTasks}
          title="Ukończone"
          description="Ostatnio wykonane zadania."
          emptyTitle="Brak ukończonych zadań"
          emptyDescription="Ukończone zadania pojawią się w tym miejscu."
          variant="completed"
          limit={10}
        />
      </section>
    </main>
  );
};

export default Page;
