"use client";

import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";

type ActionResult = { ok: boolean; error: string } | undefined;
type FormState = { error: string } | null;

interface FormProps {
  mode: "signIn" | "signUp";
  onAction: (formData: FormData) => Promise<ActionResult>;
}

const inputClassName =
  "h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-[15px] text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const Form = ({ mode, onAction }: FormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isSignUp = mode === "signUp";
  const [state, formAction, isPending] = useActionState(
    async (
      _previousState: FormState,
      formData: FormData,
    ): Promise<FormState> => {
      const result = await onAction(formData);
      return result?.error ? { error: result.error } : null;
    },
    null,
  );

  return (
    <div className="w-full max-w-110 animate-in fade-in slide-in-from-bottom-3 duration-500">
      <div className="mb-7 sm:mb-8">
        <p className="mb-3 text-sm font-semibold tracking-wide text-indigo-600">
          {isSignUp ? "ZAŁÓŻ KONTO" : "WITAJ PONOWNIE"}
        </p>
        <h1 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl">
          {isSignUp ? "Zacznij działać z Taskly" : "Zaloguj się do Taskly"}
        </h1>
        <p className="mt-3 text-[15px] leading-6 text-slate-500">
          {isSignUp
            ? "Utwórz konto i uporządkuj swoje zadania w jednym miejscu."
            : "Wpisz swoje dane, aby wrócić do swoich zadań."}
        </p>
      </div>

      <form action={formAction} className="space-y-4 sm:space-y-5">
        {isSignUp && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Imię
            </span>
            <span className="relative block">
              <UserRound className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400" />
              <input
                className={inputClassName}
                name="name"
                placeholder="Jak mamy się do Ciebie zwracać?"
                required
                type="text"
              />
            </span>
          </label>
        )}

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Adres e-mail
          </span>
          <span className="relative block">
            <Mail
              aria-hidden="true"
              className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
            />
            <input
              autoComplete="email"
              className={inputClassName}
              inputMode="email"
              name="email"
              placeholder="ty@przyklad.pl"
              required
              type="email"
            />
          </span>
        </label>

        <label className="block">
          <span className="mb-2 flex items-center justify-between text-sm font-medium text-slate-700">
            Hasło
            {!isSignUp && (
              <span className="font-normal text-slate-400">Min. 8 znaków</span>
            )}
          </span>
          <span className="relative block">
            <LockKeyhole
              aria-hidden="true"
              className="absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
            />
            <input
              autoComplete={isSignUp ? "new-password" : "current-password"}
              className={`${inputClassName} pr-12`}
              minLength={8}
              name="password"
              placeholder="••••••••"
              required
              type={showPassword ? "text" : "password"}
            />
            <button
              aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
              className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-500"
              onClick={() => setShowPassword((value) => !value)}
              type="button"
            >
              {showPassword ? (
                <EyeOff className="size-[18px]" />
              ) : (
                <Eye className="size-[18px]" />
              )}
            </button>
          </span>
        </label>

        {state?.error && (
          <div
            className="flex gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
            <p>{state.error}</p>
          </div>
        )}

        <Button
          className="h-12 w-full rounded-xl bg-indigo-600 text-[15px] font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700"
          disabled={isPending}
          type="submit"
        >
          {isPending
            ? "Proszę czekać..."
            : isSignUp
              ? "Utwórz konto"
              : "Zaloguj się"}
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        {isSignUp ? "Masz już konto?" : "Nie masz jeszcze konta?"}{" "}
        <Link
          className="font-semibold text-indigo-600 underline-offset-4 hover:underline"
          href={isSignUp ? "/signIn" : "/signUp"}
        >
          {isSignUp ? "Zaloguj się" : "Zarejestruj się"}
        </Link>
      </p>
    </div>
  );
};

export default Form;
