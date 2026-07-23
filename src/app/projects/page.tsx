export default function ProjectsPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Projects</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Portfolio of active workstreams</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Each project card is a placeholder for the next sprint planning screen.
        </p>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        {[
          { name: "Northstar relaunch", status: "In review" },
          { name: "Mobile onboarding", status: "Design ready" },
        ].map((project) => (
          <div key={project.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{project.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{project.status}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
