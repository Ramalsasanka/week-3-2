import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Launch readiness snapshot</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This placeholder screen captures the high-level status for the first release milestone.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Active initiatives", value: "12" },
          { title: "Completed tasks", value: "84%" },
          { title: "Risk alerts", value: "2" },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm">
            <p className="text-sm text-slate-300">{item.title}</p>
            <p className="mt-2 text-3xl font-semibold">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6">
        <Link href="/health" className="text-sm font-semibold text-sky-700">
          View health check →
        </Link>
      </div>
    </main>
  );
}
