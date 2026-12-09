import { CheckCircle2, Trash2, Circle, CheckCheck } from "lucide-react";
import { Button } from "./ui/button";
import { deleteTask, taskCompleted } from "@/app/actions/task";
import type { getTasks } from "@/app/actions/task";
import { Badge } from "./ui/badge";
import { Category, Priority } from "@/lib/generated/prisma/enums";

type Tasks = Awaited<ReturnType<typeof getTasks>>;

const priorityBadges: Record<Priority, { label: string; className: string }> = {
  LOW: {
    label: "Niski",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  MEDIUM: {
    label: "Średni",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  HIGH: {
    label: "Wysoki",
    className: "border-red-200 bg-red-50 text-red-700",
  },
};

const categoryBadges: Record<Category, { label: string; className: string }> = {
  HOME: {
    label: "Dom",
    className: "border-sky-200 bg-sky-50 text-sky-700",
  },
  WORK: {
    label: "Praca",
    className: "border-violet-200 bg-violet-50 text-violet-700",
  },
  PROJECT: {
    label: "Projekt",
    className: "border-indigo-200 bg-indigo-50 text-indigo-700",
  },
  UNIVERSITY: {
    label: "Studia",
    className: "border-cyan-200 bg-cyan-50 text-cyan-700",
  },
  VARIOUS: {
    label: "Inne",
    className: "border-slate-200 bg-slate-50 text-slate-700",
  },
};

const DataTabel = ({ tasks }: { tasks: Tasks }) => {
  return (
    <table className="w-full min-w-170 border-collapse text-left text-sm">
      <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <tr>
          <th className="px-5 py-3 sm:px-6 " scope="col">
            Status
          </th>
          <th className="px-5 py-3 sm:px-6 " scope="col">
            Zadanie
          </th>
          <th className="px-5 py-3 sm:px-6 " scope="col">
            Termin
          </th>
          <th className="px-5 py-3 sm:px-6 " scope="col">
            Utworzono
          </th>
          <th className="px-5 py-3  sm:px-6 " scope="col">
            Oznaczenia
          </th>
          <th className="px-5 py-3  sm:px-6 " scope="col">
            Akcje
          </th>
        </tr>
      </thead>

      <tbody className="divide-y divide-slate-100">
        {tasks.map((task) => (
          <tr
            className="group transition-colors hover:bg-slate-50/80"
            key={task.id}
          >
            <td className="whitespace-nowrap px-5 py-3.5 sm:px-6">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                  task.completed
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {task.completed ? (
                  <CheckCircle2 className="size-3.5" />
                ) : (
                  <Circle className="size-3.5" />
                )}
                {task.completed ? "Ukończone" : "Do zrobienia"}
              </span>
            </td>

            <td
              className={`max-w-80 px-5 py-3.5 font-medium sm:px-6 ${
                task.completed
                  ? "text-slate-400 line-through"
                  : "text-slate-700"
              }`}
            >
              <span className="block truncate" title={task.title}>
                {task.title}
              </span>
            </td>

            <td className="whitespace-nowrap px-5 py-3.5 text-slate-600 sm:px-6">
              {task.deadline.toLocaleDateString("pl-PL", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </td>

            <td className="whitespace-nowrap px-5 py-3.5 text-slate-500 sm:px-6">
              {task.createdAt.toLocaleDateString("pl-PL", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </td>

            <td className="px-5 py-3.5  sm:px-6">
              <div className="flex flex-wrap  gap-1.5">
                <Badge
                  variant="outline"
                  className={priorityBadges[task.priority].className}
                >
                  {priorityBadges[task.priority].label}
                </Badge>

                {task.category && (
                  <Badge
                    variant="outline"
                    className={categoryBadges[task.category].className}
                  >
                    {categoryBadges[task.category].label}
                  </Badge>
                )}

                {task.labels.map((label) => (
                  <Badge key={label.id} variant="secondary">
                    {label.name}
                  </Badge>
                ))}
              </div>
            </td>

            <td className="whitespace-nowrap flex flex-col sm:flex-row px-5 py-3.5  sm:px-6">
              <form action={taskCompleted}>
                <input
                  type="hidden"
                  name="completed"
                  value={String(!task.completed)}
                />
                <Button
                  type="submit"
                  name="taskId"
                  value={task.id}
                  variant="ghost"
                  size="icon"
                  className={
                    task.completed
                      ? "text-emerald-500 hover:bg-amber-50 hover:text-amber-600"
                      : "text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
                  }
                  aria-label={
                    task.completed
                      ? `Oznacz jako do zrobienia: ${task.title}`
                      : `Oznacz jako ukończone: ${task.title}`
                  }
                  title={
                    task.completed
                      ? "Oznacz jako do zrobienia"
                      : "Oznacz jako ukończone"
                  }
                >
                  {task.completed ? (
                    <CheckCircle2 className="size-4" />
                  ) : (
                    <CheckCheck className="size-4" />
                  )}
                </Button>
              </form>
              <form action={deleteTask}>
                <Button
                  type="submit"
                  name="taskId"
                  value={task.id}
                  variant="ghost"
                  size="icon"
                  className="text-slate-400 hover:bg-red-50 hover:text-red-600"
                  aria-label={`Usuń zadanie: ${task.title}`}
                  title="Usuń zadanie"
                >
                  <Trash2 className="size-4" />
                </Button>
              </form>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTabel;
