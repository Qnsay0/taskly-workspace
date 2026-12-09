import { Check, Layers3 } from "lucide-react";

const benefits = [
  "Zadania zawsze pod ręką",
  "Prosty i przejrzysty plan dnia",
  "Więcej skupienia, mniej chaosu",
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-dvh bg-slate-50 p-3 sm:p-5">
      <div className="mx-auto grid min-h-[calc(100dvh-24px)] max-w-[1440px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_80px_-32px_rgba(15,23,42,0.22)] sm:min-h-[calc(100dvh-40px)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
          <div className="absolute -left-24 top-1/3 size-80 rounded-full bg-indigo-600/25 blur-3xl" />
          <div className="absolute -right-32 -top-20 size-96 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative flex items-center gap-3 text-xl font-semibold tracking-tight">
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-950">
              <Layers3 className="size-5" />
            </span>
            Taskly
          </div>

          <div className="relative max-w-xl">
            <h2 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] xl:text-6xl">
              Mniej chaosu.
              <br />
              Więcej zrobione.
            </h2>

            <ul className="mt-10 space-y-4">
              {benefits.map((benefit) => (
                <li
                  className="flex items-center gap-3 text-sm text-slate-200"
                  key={benefit}
                >
                  <span className="grid size-6 place-items-center rounded-full bg-indigo-500/20 text-indigo-300">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <p className="relative text-xs text-slate-500">© 2026 Taskly</p>
        </section>

        <section className="flex min-h-[calc(100dvh-24px)] flex-col px-6 py-7 sm:min-h-[calc(100dvh-40px)] sm:px-12 sm:py-10 lg:px-16 xl:px-24">
          <div className="mb-12 flex items-center gap-2.5 text-lg font-semibold text-slate-950 lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white">
              <Layers3 className="size-[18px]" />
            </span>
            Taskly
          </div>
          <div className="flex flex-1 items-center justify-center py-6">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
