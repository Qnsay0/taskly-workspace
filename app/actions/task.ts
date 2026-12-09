"use server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Category, Priority } from "@/lib/generated/prisma/enums";
export async function getTasks(completed?: boolean) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signIn");
  }

  return prisma.task.findMany({
    where: {
      createdById: session.user.id,
      ...(completed !== undefined && { completed }),
    },
    include: {
      labels: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}
export async function addTask(formData: FormData) {
  const title = formData.get("title");
  const priorityValue = formData.get("priority");
  const categoryValue = formData.get("category");
  const deadlineValue = formData.get("deadline");

  if (typeof title !== "string" || !title.trim()) {
    throw new Error("Tytuł zadania jest wymagany");
  }

  if (typeof deadlineValue !== "string" || !deadlineValue) {
    throw new Error("Termin zadania jest wymagany");
  }

  if (
    typeof priorityValue !== "string" ||
    !Object.values(Priority).includes(priorityValue as Priority)
  ) {
    throw new Error("Nieprawidłowy priorytet");
  }

  if (
    typeof categoryValue !== "string" ||
    !Object.values(Category).includes(categoryValue as Category)
  ) {
    throw new Error("Nieprawidłowa kategoria");
  }

  const deadline = new Date(deadlineValue);

  if (Number.isNaN(deadline.getTime())) {
    throw new Error("Nieprawidłowy termin zadania");
  }

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signIn");
  }

  await prisma.task.create({
    data: {
      title: title.trim(),
      deadline,
      priority: priorityValue as Priority,
      category: categoryValue as Category,
      createdById: session.user.id,
    },
  });
  revalidatePath("/dashboard");
}

export async function deleteTask(formData: FormData) {
  const taskId = formData.get("taskId");

  if (typeof taskId !== "string") {
    throw new Error("Nieprawidłowe ID");
  }

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return redirect("/signIn");
  }

  await prisma.task.deleteMany({
    where: {
      id: taskId,
      createdById: session.user.id,
    },
  });

  revalidatePath("/dashboard");
}

export async function taskCompleted(formData: FormData) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/signIn");
  }

  const taskId = formData.get("taskId");
  const completed = formData.get("completed");

  if (typeof taskId !== "string") {
    throw new Error("Nieprawidłowe ID");
  }

  if (completed !== "true" && completed !== "false") {
    throw new Error("Nieprawidłowy status zadania");
  }

  await prisma.task.updateMany({
    where: {
      id: taskId,
      createdById: session.user.id,
    },
    data: {
      completed: completed === "true",
    },
  });

  revalidatePath("/dashboard");
}

export async function getLabels() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return redirect("/signIn");
  }

  return prisma.task.findMany({
    where: {
      createdById: session.user.id,
    },
    include: {
      labels: true,
    },
  });
}
