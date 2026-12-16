"use client";
import { useState } from "react";
import type { getTasks } from "@/app/actions/task";
import DataTabel from "@/components/DataTabel";
import { TaskStatus } from "@/lib/generated/prisma/enums";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  ListTodo,
} from "lucide-react";

import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "../ui/select";
type Tasks = Awaited<ReturnType<typeof getTasks>>;
type TableVariant = "active" | "completed" | "overdue";

type TableProps = {
  tasks: Tasks;
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
  variant: TableVariant;
  limit?: number;
};

const variants = {
  active: {
    icon: ListTodo,
    border: "border-indigo-200/80",
    header: "border-indigo-100 bg-indigo-50/50",
    iconClassName: "bg-indigo-600 text-white shadow-indigo-200",
    badge: "bg-indigo-100 text-indigo-700",
    emptyIcon: "bg-indigo-50 text-indigo-500",
  },
  overdue: {
    icon: AlertTriangle,
    border: "border-rose-200/80",
    header: "border-rose-100 bg-rose-50/50",
    iconClassName: "bg-rose-500 text-white shadow-rose-200",
    badge: "bg-rose-100 text-rose-700",
    emptyIcon: "bg-rose-50 text-rose-500",
  },
  completed: {
    icon: CheckCircle2,
    border: "border-emerald-200/80",
    header: "border-emerald-100 bg-emerald-50/50",
    iconClassName: "bg-emerald-500 text-white shadow-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    emptyIcon: "bg-emerald-50 text-emerald-500",
  },
};
const statusOptions = [
  { label: "Wszystkie", value: "ALL" },
  { label: "Do zrobienia", value: TaskStatus.TODO },
  { label: "Ukończone", value: TaskStatus.COMPLETED },
  { label: "Po terminie", value: TaskStatus.OVERDUE },
];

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

const Table = ({
  tasks,
  title,
  description,
  emptyTitle,
  emptyDescription,
  variant,
  limit,
}: TableProps) => {
  const styles = variants[variant];
  const Icon = styles.icon;
  const visibleTasks = limit ? tasks.slice(0, limit) : tasks;
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "ALL">("ALL");

  const filtredTasks = tasks.filter((task) => {
    if (statusFilter === "ALL") {
      return true;
    }

    return getDisplayStatus(task) === statusFilter;
  });
  return (
    <section
      className={`flex min-h-72 min-w-0 flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${styles.border}`}
    >
      <div
        className={`flex items-center justify-between gap-3 border-b px-4 py-4 sm:gap-4 sm:px-6 ${styles.header}`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`grid size-10 shrink-0 place-items-center rounded-xl shadow-lg ${styles.iconClassName}`}
          >
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <h2 className="font-semibold text-slate-950">{title}</h2>
            <p className="mt-0.5 hidden text-sm text-slate-500 min-[400px]:block">
              {description}
            </p>
          </div>
        </div>

        <Select
          items={statusOptions}
          value={statusFilter}
          onValueChange={(value) =>
            setStatusFilter(value as TaskStatus | "ALL")
          }
        >
          <SelectTrigger className="h-9 w-40 bg-white text-sm font-normal normal-case">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            {statusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtredTasks.length > 0 ? (
        <div className="w-full min-w-0">
          <DataTabel tasks={filtredTasks} />
        </div>
      ) : (
        <div className="grid flex-1 place-items-center px-6 py-12 text-center">
          <div>
            <span
              className={`mx-auto grid size-14 place-items-center rounded-2xl ${styles.emptyIcon}`}
            >
              <ClipboardList className="size-7" />
            </span>
            <h3 className="mt-4 font-semibold text-slate-800">{emptyTitle}</h3>
            <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-slate-500">
              {emptyDescription}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Table;
