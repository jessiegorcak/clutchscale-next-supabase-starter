export default function HomePage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  return (
    <main className="mx-auto max-w-4xl px-6 py-16 space-y-6">
      <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">ClutchScale · Next.js + Supabase + Vercel</span>
      <h1 className="text-4xl font-bold tracking-tight">Postgres + Auth + Storage Starter</h1>
      <p className="text-slate-300">Pre-configured with Supabase Row-Level Security schema, Next.js 15 App Router, Tailwind CSS v4, and Master Brain /api/health telemetry.</p>
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">Supabase status: <strong>{configured ? "Configured" : "Set NEXT_PUBLIC_SUPABASE_URL to connect"}</strong></div>
    </main>
  );
}
