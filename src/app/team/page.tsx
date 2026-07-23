export default function TeamPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">Team</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Cross-functional delivery crew</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          A placeholder for the team roster, ownership map, and collaboration notes.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { name: "Mina", role: "Product" },
          { name: "Jon", role: "Design" },
          { name: "Ava", role: "Engineering" },
        ].map((member) => (
          <div key={member.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{member.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{member.role}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
