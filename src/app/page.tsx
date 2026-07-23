import Link from "next/link";

const highlights = [
  { title: "Routes ready", description: "Core screens are scaffolded and reachable from navigation." },
  { title: "Deployment ready", description: "The app is prepared for preview builds with a health route." },
  { title: "Responsive layout", description: "Spacing and cards adapt from mobile to large viewports." },
];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-slate-900 p-8 text-white shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">Foundation phase</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
          A polished preview-ready app foundation.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          This starter experience includes navigation, placeholder pages for every planned screen, and a live health check route.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900">
            Open dashboard
          </Link>
          <Link href="/health" className="rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-100">
            See health check
          </Link>
        </div>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
