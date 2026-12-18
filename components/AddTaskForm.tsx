"use client";

import { useRef, useState } from "react";
import { addTask } from "@/app/actions/task";
import { DatePicker } from "@/components/DatePicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarDays, Flag, ListTodo, Plus, Tag, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Category, Priority } from "@/lib/generated/prisma/enums";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

const priority: Record<
  Priority,
  {
    label: string;
    value: Priority;
    className: string;
  }
> = {
  LOW: {
    label: "Niski",
    value: Priority.LOW,
    className: "text-green-700",
  },
  MEDIUM: {
    label: "Średni",
    value: Priority.MEDIUM,
    className: "text-yellow-700",
  },
  HIGH: {
    label: "Wysoki",
    value: Priority.HIGH,
    className: "text-red-700",
  },
};

const priorityOptions = Object.values(priority).map(({ label, value }) => ({
  label,
  value,
}));

const categoryOptions = [
  { label: "Dom", value: Category.HOME },
  { label: "Praca", value: Category.WORK },
  { label: "Projekt", value: Category.PROJECT },
  { label: "Studia", value: Category.UNIVERSITY },
  { label: "Inne", value: Category.VARIOUS },
];

export function AddTaskForm() {
  const [date, setDate] = useState<Date>(new Date());
  const [isOpen, setIsOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (formData: FormData) => {
    await addTask(formData);
    formRef.current?.reset();
    setDate(new Date());
    setIsOpen(false);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen} swipeDirection="right">
      <DrawerTrigger className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-indigo-500/25 active:bg-indigo-800 sm:px-4 h-8">
        <Plus className="size-4" aria-hidden="true" />
        Dodaj zadanie
      </DrawerTrigger>

      <DrawerContent className="max-w-full [--drawer-content-width:100vw] sm:[--drawer-content-width:30rem]">
        <DrawerHeader className="relative gap-3 border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-5 pr-14 text-left sm:p-6 sm:pr-16">
          <div className="grid size-11 place-items-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <ListTodo className="size-5" />
          </div>
          <div className="space-y-1">
            <DrawerTitle className="text-xl font-semibold tracking-tight text-slate-950">
              Dodaj nowe zadanie
            </DrawerTitle>
            <DrawerDescription className="text-sm leading-6 text-slate-500">
              Uzupełnij szczegóły, aby łatwiej zaplanować pracę.
            </DrawerDescription>
          </div>
          <DrawerClose
            aria-label="Zamknij panel"
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-xl border border-slate-200 bg-white/80 text-slate-500 shadow-sm transition hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-indigo-500/30 sm:right-5 sm:top-5 sm:size-9"
          >
            <X className="size-4" />
          </DrawerClose>
        </DrawerHeader>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <form
            ref={formRef}
            action={handleSubmit}
            className="flex min-h-full flex-col p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6"
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <label
                  className="text-sm font-medium text-slate-700"
                  htmlFor="task-title"
                >
                  Tytuł zadania
                </label>
                <Input
                  id="task-title"
                  name="title"
                  placeholder="Np. przygotować prezentację..."
                  className="h-11 rounded-xl border-slate-200 bg-white px-3.5 shadow-sm focus-visible:ring-indigo-500/30"
                  autoComplete="off"
                  maxLength={120}
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="task-priority"
                    className="flex items-center gap-2 text-sm font-medium text-slate-700"
                  >
                    <Flag className="size-4 text-slate-400" />
                    Priorytet
                  </label>
                  <Select
                    defaultValue={Priority.LOW}
                    items={priorityOptions}
                    name="priority"
                  >
                    <SelectTrigger
                      id="task-priority"
                      className="h-11 w-full rounded-xl border-slate-200 bg-white shadow-sm"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {priorityOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="task-category"
                    className="flex items-center gap-2 text-sm font-medium text-slate-700"
                  >
                    <Tag className="size-4 text-slate-400" />
                    Kategoria
                  </label>
                  <Select
                    defaultValue={Category.VARIOUS}
                    items={categoryOptions}
                    name="category"
                  >
                    <SelectTrigger
                      id="task-category"
                      className="h-11 w-full rounded-xl border-slate-200 bg-white shadow-sm"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {categoryOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <input
                type="hidden"
                name="deadline"
                value={date.toISOString().split("T")[0]}
              />

              <div className="space-y-2">
                <label
                  htmlFor="task-deadline"
                  className="flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <CalendarDays className="size-4 text-slate-400" />
                  Termin wykonania
                </label>
                <Popover>
                  <PopoverTrigger
                    id="task-deadline"
                    type="button"
                    className="flex h-11 w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 text-left text-sm text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-indigo-500/30"
                  >
                    <span className={date ? "" : "text-slate-400"}>
                      {date
                        ? date.toLocaleDateString("pl-PL", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                          })
                        : "Wybierz datę"}
                    </span>
                    <CalendarDays className="size-4 text-slate-400" />
                  </PopoverTrigger>

                  <PopoverContent
                    align="start"
                    className="max-w-[calc(100vw-2rem)] overflow-x-auto p-2 sm:w-auto"
                  >
                    <DatePicker
                      date={date}
                      onDateChange={(nextDate) => {
                        if (nextDate) setDate(nextDate);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="mt-6 grid gap-3 border-t border-slate-200 pt-5 sm:mt-auto sm:grid-cols-[1fr_1.5fr]">
              <DrawerClose
                type="button"
                className="h-11 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-indigo-500/30"
              >
                Anuluj
              </DrawerClose>
              <Button
                type="submit"
                disabled={!date}
                className="h-11 rounded-xl bg-indigo-600 px-5 font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700"
              >
                <Plus className="size-4" />
                Dodaj zadanie
              </Button>
            </div>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
