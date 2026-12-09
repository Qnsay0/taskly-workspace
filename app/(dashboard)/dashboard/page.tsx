import { getTasks } from "@/app/actions/task";
import { AddTaskForm } from "@/components/AddTaskForm";
import { auth } from "@/lib/auth";
import { CheckCircle2, ClipboardList, ListTodo } from "lucide-react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import DataTabel from "@/components/DataTabel";

const Page = () => {
  return (
    <Suspense fallback={<h1>Loading..</h1>}>
      <DashboardContent />
    </Suspense>
  );
};

const DashboardContent = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const tasks = await getTasks(false);

  if (!session) {
    redirect("/signIn");
  }

  const completedTasks = await getTasks(true);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
          Cześć, {session.user.name}
        </h1>

        <p className="mt-2 text-slate-500">
          Oto podsumowanie Twoich zadań do zrobienia.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-white via-white to-indigo-50/70 shadow-sm">
        <div className="flex items-start gap-3 border-b border-indigo-100/80 px-5 py-4 sm:px-6">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
            <ListTodo className="size-5" />
          </span>

          <div>
            <h2 className="font-semibold text-slate-950">Dodaj nowe zadanie</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Co chcesz dzisiaj zrobić?
            </p>
          </div>
          <div className="ml-auto">
            <AddTaskForm />
          </div>
        </div>
      </section>

      <section className="flex min-h-72 w-full flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-semibold text-slate-950">Twoje zadania</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Wszystko, co masz obecnie do zrobienia.
            </p>
          </div>

          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            {tasks.length} {tasks.length === 1 ? "zadanie" : "zadań"}
          </span>
        </div>

        {tasks.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <DataTabel tasks={tasks.slice(0, 10)} />
          </div>
        ) : (
          <div className="grid flex-1 place-items-center px-6 py-12 text-center">
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
                <ClipboardList className="size-7" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-800">
                Wszystko zrobione
              </h3>
              <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-slate-500">
                Nie masz jeszcze żadnych zadań. Dodaj pierwsze za pomocą
                formularza powyżej.
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="flex min-h-72 w-full flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-slate-950">Zrobione zadania</h2>
              <p className="mt-0.5 text-sm text-slate-500">
                Zadania, które udało Ci się ukończyć.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            {completedTasks.length}{" "}
            {completedTasks.length === 1 ? "zadanie" : "zadań"}
          </span>
        </div>

        {completedTasks.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <DataTabel tasks={completedTasks.slice(0, 10)} />
          </div>
        ) : (
          <div className="grid flex-1 place-items-center px-6 py-12 text-center">
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-500">
                <CheckCircle2 className="size-7" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-800">
                Brak ukończonych zadań
              </h3>
              <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-slate-500">
                Gdy oznaczysz zadanie jako ukończone, pojawi się ono w tym
                miejscu.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Page;
