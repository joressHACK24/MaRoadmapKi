import { useMemo, useState } from "react";
import { ROADMAP_CROSS, ROADMAP_YEARS } from "./data/roadmap";
import { useRoadmapProgress } from "./hooks/useRoadmapProgress";
import { shiftPeriodLabel } from "./lib/yearShift";
import type { TaskStatus } from "./types";
import { AuthPanel } from "./components/AuthPanel";
import { Dashboard } from "./components/Dashboard";
import { FreeTierBanner } from "./components/FreeTierBanner";
import {
  PROGRESS_STORAGE_KEY,
  exportProgressJson,
  importProgressJson,
} from "./lib/progressStorage";

function statusLabel(s: TaskStatus): string {
  switch (s) {
    case "pending":
      return "À faire";
    case "in_progress":
      return "En cours";
    case "done":
      return "Fait";
    case "skipped":
      return "Ignoré";
    default:
      return s;
  }
}

function statusClasses(s: TaskStatus): string {
  switch (s) {
    case "pending":
      return "border-slate-600 bg-slate-900/40 text-slate-300";
    case "in_progress":
      return "border-sky-500/60 bg-sky-950/50 text-sky-100";
    case "done":
      return "border-emerald-500/50 bg-emerald-950/40 text-emerald-100";
    case "skipped":
      return "border-zinc-600 bg-zinc-900/30 text-zinc-400 line-through";
    default:
      return "";
  }
}

export function App() {
  const {
    progress,
    cycleTaskStatus,
    session,
    supabaseReady,
    client,
    syncing,
    syncError,
    stats,
    realtimeConnected,
    pullRemote,
    flushRemote,
  } = useRoadmapProgress();

  const [mainView, setMainView] = useState<"dashboard" | "roadmap">(
    "dashboard",
  );
  const [openYear, setOpenYear] = useState<number>(1);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const crossOpen = useMemo(() => openYear === 0, [openYear]);

  return (
    <div className="mx-auto min-h-screen max-w-4xl px-4 pb-20 pt-8 sm:px-6">
      <header className="mb-8 border-b border-slate-800 pb-6">
        <p className="text-xs font-medium uppercase tracking-widest text-sky-400/90">
          Roadmap personnelle
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          AI / ML Engineer — 5 ans
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
          Basée sur ton PDF Hochschule Ansbach. Les{" "}
          <strong className="font-medium text-slate-200">dates du document</strong>{" "}
          sont affichées avec{" "}
          <strong className="font-medium text-slate-200">+1 an</strong> pour
          refléter ton calendrier réel (ex. 2025 dans le PDF → 2026 pour toi).
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span>
            Progression globale :{" "}
            <strong className="text-slate-200">{stats.pct}%</strong> (
            {stats.done}/{stats.total} tâches terminées)
          </span>
          {stats.inProgress > 0 ? (
            <span className="rounded-full border border-sky-500/40 bg-sky-950/30 px-2 py-0.5 text-sky-200">
              {stats.inProgress} en cours
            </span>
          ) : null}
          {syncing ? (
            <span className="text-sky-300/90">Synchronisation…</span>
          ) : null}
        </div>
        {syncError ? (
          <p className="mt-2 text-xs text-red-300/90">{syncError}</p>
        ) : null}
        <div className="mt-5">
          <FreeTierBanner />
        </div>
      </header>

      <nav className="mb-8 flex flex-wrap gap-2 border-b border-slate-800 pb-4">
        <button
          type="button"
          onClick={() => setMainView("dashboard")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            mainView === "dashboard"
              ? "bg-sky-600 text-white shadow-lg shadow-sky-900/30"
              : "border border-slate-700 bg-slate-900/40 text-slate-300 hover:border-slate-500"
          }`}
        >
          Tableau de bord
        </button>
        <button
          type="button"
          onClick={() => setMainView("roadmap")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            mainView === "roadmap"
              ? "bg-sky-600 text-white shadow-lg shadow-sky-900/30"
              : "border border-slate-700 bg-slate-900/40 text-slate-300 hover:border-slate-500"
          }`}
        >
          Parcours & tâches
        </button>
      </nav>

      <section className="mb-8 space-y-4">
        {supabaseReady && client ? (
          <>
            <AuthPanel client={client} session={session} />
            {session ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => session && void pullRemote(session)}
                  className="rounded-lg border border-slate-600 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800/80"
                >
                  Télécharger depuis le cloud
                </button>
                <button
                  type="button"
                  onClick={() => void flushRemote(progress)}
                  className="rounded-lg border border-slate-600 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800/80"
                >
                  Envoyer tout vers le cloud
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-sm text-amber-100/90">
            <p className="font-medium">Mode local uniquement</p>
            <p className="mt-1 text-xs text-amber-200/70">
              Ajoute{" "}
              <code className="rounded bg-black/30 px-1">VITE_SUPABASE_URL</code>{" "}
              et{" "}
              <code className="rounded bg-black/30 px-1">
                VITE_SUPABASE_ANON_KEY
              </code>{" "}
              dans un fichier <code className="rounded bg-black/30 px-1">.env</code>{" "}
              pour activer la synchro entre appareils (voir README).
            </p>
          </div>
        )}

        <div className="rounded-xl border border-slate-700/80 bg-ink-900/40 p-4 text-xs text-slate-400">
          <p className="font-medium text-slate-300">Sauvegarde locale</p>
          <p className="mt-1">
            Tes coches sont enregistrées dans ce navigateur. Tu peux exporter /
            importer un fichier JSON.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-600 px-3 py-1.5 text-slate-200 hover:bg-slate-800/80"
              onClick={() => {
                const blob = new Blob([exportProgressJson(progress)], {
                  type: "application/json",
                });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = "roadmap-progress.json";
                a.click();
                URL.revokeObjectURL(a.href);
              }}
            >
              Exporter JSON
            </button>
            <label className="cursor-pointer rounded-lg border border-slate-600 px-3 py-1.5 text-slate-200 hover:bg-slate-800/80">
              Importer JSON
              <input
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    try {
                      const text = String(reader.result ?? "");
                      const parsed = importProgressJson(text);
                      localStorage.setItem(
                        PROGRESS_STORAGE_KEY,
                        JSON.stringify(parsed),
                      );
                      setImportMsg("Import réussi — recharge la page.");
                      window.location.reload();
                    } catch {
                      setImportMsg("Fichier JSON invalide.");
                    }
                  };
                  reader.readAsText(file);
                }}
              />
            </label>
          </div>
          {importMsg ? (
            <p className="mt-2 text-emerald-300/90">{importMsg}</p>
          ) : null}
        </div>
      </section>

      {mainView === "dashboard" ? (
        <Dashboard
          progress={progress}
          globalPct={stats.pct}
          globalDone={stats.done}
          globalTotal={stats.total}
          cloudSyncActive={Boolean(session && supabaseReady)}
          realtimeConnected={Boolean(session && realtimeConnected)}
        />
      ) : null}

      {mainView === "roadmap" ? (
        <>
      <nav className="mb-6 flex flex-wrap gap-2">
        {ROADMAP_YEARS.map((y) => (
          <button
            key={y.yearIndex}
            type="button"
            onClick={() => setOpenYear(y.yearIndex)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              openYear === y.yearIndex
                ? "bg-sky-600 text-white shadow shadow-sky-900/40"
                : "border border-slate-700 bg-slate-900/40 text-slate-300 hover:border-slate-500"
            }`}
          >
            Année {y.yearIndex}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOpenYear(0)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
            crossOpen
              ? "bg-sky-600 text-white shadow shadow-sky-900/40"
              : "border border-slate-700 bg-slate-900/40 text-slate-300 hover:border-slate-500"
          }`}
        >
          Transversal
        </button>
      </nav>

      {crossOpen ? (
        <section className="space-y-6">
          <h2 className="text-lg font-semibold text-white">
            {ROADMAP_CROSS.title}
          </h2>
          {ROADMAP_CROSS.sections.map((sec) => (
            <div
              key={sec.id}
              className="rounded-2xl border border-slate-800 bg-ink-900/35 p-4 sm:p-5"
            >
              <h3 className="text-sm font-semibold text-sky-200/95">
                {sec.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {sec.tasks.map((task) => {
                  const st = progress[task.id] ?? "pending";
                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        onClick={() => cycleTaskStatus(task.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition hover:brightness-110 ${statusClasses(st)}`}
                      >
                        <span className="mt-0.5 min-w-[5.5rem] text-[10px] uppercase tracking-wide opacity-90">
                          {statusLabel(st)}
                        </span>
                        <span>
                          {task.title}
                          {task.detail ? (
                            <span className="mt-1 block text-xs opacity-75">
                              {task.detail}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>
      ) : (
        ROADMAP_YEARS.filter((y) => y.yearIndex === openYear).map((y) => (
          <section key={y.yearIndex} className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-white">{y.title}</h2>
              <p className="mt-1 text-sm text-slate-400">{y.subtitle}</p>
            </div>
            {y.semesters.map((sem) => (
              <article
                key={sem.id}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-ink-900/80 to-ink-950/90 shadow-xl shadow-black/20"
              >
                <div className="border-b border-slate-800/80 bg-slate-900/40 px-4 py-4 sm:px-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {sem.label}{" "}
                      <span className="text-slate-500">
                        · S{sem.globalIndex}
                      </span>
                    </h3>
                    <p className="text-xs text-sky-300/90">
                      {shiftPeriodLabel(sem.docPeriodLabel)}
                    </p>
                  </div>
                  {sem.prerequisite ? (
                    <p className="mt-2 text-xs text-slate-500">
                      Prérequis : {sem.prerequisite}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-5 px-4 py-5 sm:px-6">
                  {sem.sections.map((sec) => (
                    <div key={sec.id}>
                      <h4 className="text-sm font-semibold text-sky-200/90">
                        {sec.title}
                      </h4>
                      <ul className="mt-2 space-y-2">
                        {sec.tasks.map((task) => {
                          const st = progress[task.id] ?? "pending";
                          return (
                            <li key={task.id}>
                              <button
                                type="button"
                                onClick={() => cycleTaskStatus(task.id)}
                                className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition hover:brightness-110 ${statusClasses(st)}`}
                              >
                                <span className="mt-0.5 min-w-[5.5rem] text-[10px] uppercase tracking-wide opacity-90">
                                  {statusLabel(st)}
                                </span>
                                <span>
                                  {task.title}
                                  {task.detail ? (
                                    <span className="mt-1 block text-xs opacity-75">
                                      {task.detail}
                                    </span>
                                  ) : null}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </section>
        ))
      )}
        </>
      ) : null}

      <footer className="mt-16 border-t border-slate-800 pt-6 text-center text-xs text-slate-600">
        Roadmap AIML — données locales + Supabase optionnel · Cliquer une tâche
        fait défiler : À faire → En cours → Fait → Ignoré
      </footer>
    </div>
  );
}
