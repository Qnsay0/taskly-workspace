"use client";
import {
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Circle,
  CheckCheck,
} from "lucide-react";
import { Button } from "./ui/button";
import { deleteTask, taskCompleted } from "@/app/actions/task";
import type { getTasks } from "@/app/actions/task";
import { Badge } from "./ui/badge";
import { Category, Priority, TaskStatus } from "@/lib/generated/prisma/enums";

import { useState } from "react";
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

const statusBadges: Record<
  TaskStatus,
  {
    label: string;
    className: string;
  }
> = {
  TODO: {
    label: "Do zrobienia",
    className: "bg-amber-50 text-amber-700",
  },
  COMPLETED: {
    label: "Ukończone",
    className: "bg-emerald-50 text-emerald-700",
  },
  OVERDUE: {
    label: "Po terminie",
    className: "bg-red-50 text-red-700",
  },
};
const DataTabel = ({ tasks }: { tasks: Tasks }) => {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const today = formatter.format(new Date());

  const formatDate = (date: Date) =>
    date.toLocaleDateString("pl-PL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "Europe/Warsaw",
    });

  const getDisplayStatus = (task: Tasks[number]) => {
    if (task.taskStatus === TaskStatus.COMPLETED) {
      return TaskStatus.COMPLETED;
    }

    if (
      task.taskStatus === TaskStatus.OVERDUE ||
      formatter.format(task.deadline) < today
    ) {
      return TaskStatus.OVERDUE;
    }

    return TaskStatus.TODO;
  };

  const statusIcon = (status: TaskStatus) => {
    if (status === TaskStatus.COMPLETED) {
      return <CheckCircle2 className="size-3.5" />;
    }

    if (status === TaskStatus.OVERDUE) {
      return <AlertTriangle className="size-3.5" />;
    }

    return <Circle className="size-3.5" />;
  };

  const taskBadges = (task: Tasks[number]) => (
    <div className="flex flex-wrap gap-1.5">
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
  );

  const taskActions = (task: Tasks[number], mobile = false) => (
    <div className={`flex items-center ${mobile ? "w-full gap-2" : ""}`}>
      <form action={taskCompleted} className={mobile ? "flex-1" : undefined}>
        <input
          type="hidden"
          name="taskStatus"
          value={
            task.taskStatus === TaskStatus.COMPLETED
              ? TaskStatus.TODO
              : TaskStatus.COMPLETED
          }
        />
        <Button
          type="submit"
          name="taskId"
          value={task.id}
          variant={mobile ? "outline" : "ghost"}
          size={mobile ? "default" : "icon"}
          className={`${
            task.taskStatus === TaskStatus.COMPLETED
              ? "text-emerald-600 hover:bg-amber-50 hover:text-amber-600"
              : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
          } ${mobile ? "h-11 w-full rounded-xl" : ""}`}
          aria-label={
            task.taskStatus === TaskStatus.COMPLETED
              ? `Oznacz jako do zrobienia: ${task.title}`
              : `Oznacz jako ukończone: ${task.title}`
          }
          title={
            task.taskStatus === TaskStatus.COMPLETED
              ? "Oznacz jako do zrobienia"
              : "Oznacz jako ukończone"
          }
        >
          {task.taskStatus === TaskStatus.COMPLETED ? (
            <CheckCircle2 className="size-4" />
          ) : (
            <CheckCheck className="size-4" />
          )}
          {mobile &&
            (task.taskStatus === TaskStatus.COMPLETED ? "Przywróć" : "Ukończ")}
        </Button>
      </form>
      <form action={deleteTask}>
        <Button
          type="submit"
          name="taskId"
          value={task.id}
          variant={mobile ? "outline" : "ghost"}
          size="icon"
          className={`${mobile ? "size-11 rounded-xl" : ""} text-slate-400 hover:bg-red-50 hover:text-red-600`}
          aria-label={`Usuń zadanie: ${task.title}`}
          title="Usuń zadanie"
        >
          <Trash2 className="size-4" />
        </Button>
      </form>
    </div>
  );

  return (
    <>
      <div className="divide-y divide-slate-100 md:hidden">
        {tasks.map((task) => {
          const displayStatus = getDisplayStatus(task);
          const status = statusBadges[displayStatus];
          const isCompleted = displayStatus === TaskStatus.COMPLETED;
          const isOverdue = displayStatus === TaskStatus.OVERDUE;

          return (
            <article className="space-y-4 p-4" key={task.id}>
              <div className="flex items-start justify-between gap-3">
                <h3
                  className={`min-w-0 break-words text-[15px] font-semibold leading-6 ${
                    isCompleted
                      ? "text-slate-400 line-through"
                      : "text-slate-800"
                  }`}
                >
                  {task.title}
                </h3>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                >
                  {statusIcon(displayStatus)}
                  {status.label}
                </span>
              </div>

              <dl className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Termin</dt>
                  <dd
                    className={`mt-1 font-medium ${isOverdue ? "text-red-600" : "text-slate-700"}`}
                  >
                    {formatDate(task.deadline)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Utworzono</dt>
                  <dd className="mt-1 font-medium text-slate-700">
                    {formatDate(task.createdAt)}
                  </dd>
                </div>
              </dl>

              {taskBadges(task)}
              {taskActions(task, true)}
            </article>
          );
        })}
      </div>

      <div className="hidden w-full overflow-x-auto md:block">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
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
            {tasks.map((task) => {
              const displayStatus = getDisplayStatus(task);
              const status = statusBadges[displayStatus];
              const isCompleted = displayStatus === TaskStatus.COMPLETED;
              const isOverdue = displayStatus === TaskStatus.OVERDUE;

              return (
                <tr
                  className="group transition-colors hover:bg-slate-50/80"
                  key={task.id}
                >
                  <td className="whitespace-nowrap px-5 py-3.5 sm:px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                    >
                      {statusIcon(displayStatus)}
                      {status.label}
                    </span>
                  </td>

                  <td
                    className={`max-w-80 px-5 py-3.5 font-medium sm:px-6 ${
                      isCompleted
                        ? "text-slate-400 line-through"
                        : "text-slate-700"
                    }`}
                  >
                    <span className="block truncate" title={task.title}>
                      {task.title}
                    </span>
                  </td>

                  <td
                    className={`whitespace-nowrap px-5 py-3.5 sm:px-6 ${
                      isOverdue ? "text-red-600" : "text-slate-600"
                    }`}
                  >
                    {formatDate(task.deadline)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-500 sm:px-6">
                    {formatDate(task.createdAt)}
                  </td>

                  <td className="px-5 py-3.5  sm:px-6">{taskBadges(task)}</td>

                  <td className="whitespace-nowrap px-5 py-3.5 sm:px-6">
                    {taskActions(task)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default DataTabel;
