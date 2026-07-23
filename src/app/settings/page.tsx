export default function SettingsPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Settings</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Workspace preferences</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This placeholder screen will host notifications, integrations, and account controls.
        </p>
      </section>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm text-slate-600">Theme: System default</p>
        <p className="mt-2 text-sm text-slate-600">Notifications: Enabled</p>
      </div>
    </main>
  );
}
