import { getUsers } from "@/app/actions/user";

const Page = async () => {
  const users = await getUsers();

  return (
    <main className="min-w-0 space-y-4 pb-4 sm:space-y-6">
      <header className="rounded-2xl bg-slate-950 px-5 py-6 text-white sm:rounded-[2rem] sm:px-8 sm:py-9">
        <p className="text-sm font-medium text-indigo-300">Administracja</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Użytkownicy
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
          Konta zarejestrowane w aplikacji: {users.length}.
        </p>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" aria-label="Lista użytkowników">
        {users.map((user) => (
          <article
            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            key={user.id}
          >
            <p className="truncate font-semibold text-slate-900" title={user.email}>
              {user.email}
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500">Identyfikator</dt>
                <dd className="mt-1 break-all text-slate-700">{user.id}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Data utworzenia</dt>
                <dd className="mt-1 text-slate-700">
                  {user.createdAt.toLocaleDateString("pl-PL", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Page;
