"use server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signUpAction(form: FormData) {
  const email = form.get("email") as string;
  const password = form.get("password") as string;
  const name = form.get("name") as string;

  try {
    await auth.api.signUpEmail({
      body: { email, password, name },
    });
  } catch {
    return {
      ok: false,
      error: "Nie udało się utworzyć konta. Ten e-mail może być już zajęty.",
    };
  }

  redirect("/dashboard");
}

export async function signInAction(form: FormData) {
  const email = form.get("email") as string;
  const password = form.get("password") as string;

  if (password.length < 8) {
    return { ok: false, error: "Hasło musi mieć co najmniej 8 znaków." };
  }

  try {
    await auth.api.signInEmail({
      body: { email, password },
    });
  } catch {
    return { ok: false, error: "Nieprawidłowy e-mail lub hasło." };
  }

  redirect("/dashboard");
}

export async function SignOut() {
  await auth.api.signOut({
    headers: await headers(),
  });

  redirect("/signIn");
}
