async function getHealthData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch health data");
  }

  return response.json();
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">Health</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Live health check</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This route fetches remote data to prove the preview deployment can render server-side content.
        </p>
      </section>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-semibold text-slate-900">Fetched status</p>
        <p className="mt-2 text-sm text-slate-600">ID: {data.id}</p>
        <p className="text-sm text-slate-600">Title: {data.title}</p>
        <p className="text-sm text-slate-600">Completed: {data.completed ? "Yes" : "No"}</p>
      </div>
    </main>
  );
}
