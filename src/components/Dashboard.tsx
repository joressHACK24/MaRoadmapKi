import type { ProgressMap } from "../types";
import {
  collectCrossStats,
  collectSemesterStats,
  collectStatusBreakdown,
  collectYearStats,
} from "../lib/roadmapStats";

type Props = {
  progress: ProgressMap;
  globalPct: number;
  globalDone: number;
  globalTotal: number;
  /** Connecté Supabase : synchro multi-appareils active */
  cloudSyncActive: boolean;
  realtimeConnected: boolean;
};

function Ring({
  pct,
  size = 160,
  stroke = 10,
}: {
  pct: number;
  size?: number;
  stroke?: number;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <svg
      width={size}
      height={size}
      className="shrink-0 -rotate-90"
      aria-hidden
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        className="stroke-slate-800"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        className="stroke-sky-500 transition-[stroke-dashoffset] duration-500 ease-out"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
    </svg>
  );
}

function MiniBar({ pct }: { pct: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
      <div
        className="h-full rounded-full bg-gradient-to-r from-sky-600 to-emerald-500 transition-all duration-500"
        style={{ width: `${Math.min(100, pct)}%` }}
      />
    </div>
  );
}

export function Dashboard({
  progress,
  globalPct,
  globalDone,
  globalTotal,
  cloudSyncActive,
  realtimeConnected,
}: Props) {
  const years = collectYearStats(progress);
  const semesters = collectSemesterStats(progress);
  const cross = collectCrossStats(progress);
  const breakdown = collectStatusBreakdown(progress);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-ink-900/90 to-slate-950/90 p-6 shadow-xl shadow-black/25">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="relative flex flex-col items-center">
            <Ring pct={globalPct} size={176} stroke={12} />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1">
              <span className="text-4xl font-semibold tabular-nums text-white">
                {globalPct}%
              </span>
              <span className="text-xs text-slate-400">
                {globalDone} / {globalTotal} faites
              </span>
            </div>
          </div>
          <div className="w-full max-w-md flex-1 space-y-4">
            <h2 className="text-lg font-semibold text-white">Vue d’ensemble</h2>
            <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <div className="rounded-xl border border-slate-700/80 bg-slate-900/50 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wide text-slate-500">
                  À faire
                </p>
                <p className="text-xl font-semibold text-slate-200">
                  {breakdown.pending}
                </p>
              </div>
              <div className="rounded-xl border border-sky-500/30 bg-sky-950/30 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wide text-sky-400/80">
                  En cours
                </p>
                <p className="text-xl font-semibold text-sky-100">
                  {breakdown.inProgress}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wide text-emerald-400/80">
                  Fait
                </p>
                <p className="text-xl font-semibold text-emerald-100">
                  {breakdown.done}
                </p>
              </div>
              <div className="rounded-xl border border-zinc-600/50 bg-zinc-900/40 px-3 py-2">
                <p className="text-[10px] uppercase tracking-wide text-zinc-500">
                  Ignoré
                </p>
                <p className="text-xl font-semibold text-zinc-400">
                  {breakdown.skipped}
                </p>
              </div>
            </div>

            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                cloudSyncActive
                  ? realtimeConnected
                    ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-100/90"
                    : "border-sky-500/40 bg-sky-950/25 text-sky-100/90"
                  : "border-amber-500/35 bg-amber-950/15 text-amber-100/85"
              }`}
            >
              {cloudSyncActive ? (
                <>
                  <p className="font-medium text-white">
                    Synchro cloud active (plan Free)
                  </p>
                  <p className="mt-1 text-xs opacity-90">
                    {realtimeConnected
                      ? "Temps réel : quand tu coches « Fait » sur un appareil, les autres reçoivent la mise à jour automatiquement (quelques secondes max)."
                      : "Tes changements sont envoyés au serveur ; les autres appareils se mettent à jour au retour sur l’app ou via le bouton « Télécharger »."}
                  </p>
                  <p className="mt-2 text-[11px] opacity-75">
                    Usage personnel : le projet Supabase gratuit suffit — aucune dépense
                    prévue pour cette app dans les quotas habituels.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium text-amber-50">
                    Synchro entre appareils désactivée
                  </p>
                  <p className="mt-1 text-xs text-amber-100/75">
                    Ajoute un projet Supabase{" "}
                    <strong className="text-amber-50/95">gratuit</strong> (plan
                    Free), puis le même compte sur chaque appareil — ou reste en
                    mode local + export JSON (toujours 0&nbsp;€).
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-base font-semibold text-white">
          Progression par année
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {years.map((y) => (
            <div
              key={y.yearIndex}
              className="rounded-xl border border-slate-800 bg-ink-900/50 p-4"
            >
              <p className="text-xs font-medium text-sky-300/90">
                Année {y.yearIndex}
              </p>
              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-500">
                {y.title.replace(/^Année \d+ — /, "")}
              </p>
              <p className="mt-3 text-2xl font-semibold tabular-nums text-white">
                {y.pct}%
              </p>
              <p className="text-[11px] text-slate-500">
                {y.done}/{y.total} tâches
              </p>
              <div className="mt-2">
                <MiniBar pct={y.pct} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-base font-semibold text-white">
          Par semestre
        </h2>
        <div className="space-y-2">
          {semesters.map((s) => (
            <div
              key={s.id}
              className="flex flex-col gap-2 rounded-xl border border-slate-800/90 bg-slate-900/30 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-100">
                  S{s.globalIndex}{" "}
                  <span className="font-normal text-slate-500">
                    · Année {s.yearIndex}
                  </span>
                </p>
                <p className="truncate text-xs text-slate-500">{s.label}</p>
              </div>
              <div className="flex items-center gap-3 sm:w-64">
                <MiniBar pct={s.pct} />
                <span className="w-14 text-right text-xs tabular-nums text-slate-400">
                  {s.done}/{s.total}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-base font-semibold text-white">
          Éléments transversaux
        </h2>
        <div className="rounded-xl border border-slate-800 bg-ink-900/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-300">
              Portfolio, réseau, entretiens, veille…
            </p>
            <span className="text-sm tabular-nums text-slate-400">
              {cross.done}/{cross.total} · {cross.pct}%
            </span>
          </div>
          <div className="mt-3">
            <MiniBar pct={cross.pct} />
          </div>
        </div>
      </section>
    </div>
  );
}
