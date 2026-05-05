import { useState } from "react";
import type { SupabaseClient, Session } from "@supabase/supabase-js";

type Props = {
  client: SupabaseClient;
  session: Session | null;
};

export function AuthPanel({ client, session }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (session) {
    return (
      <div className="flex flex-col gap-2 rounded-xl border border-slate-700/80 bg-ink-900/60 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-slate-300">
          Connecté :{" "}
          <span className="font-medium text-slate-100">
            {session.user.email}
          </span>
        </p>
        <button
          type="button"
          onClick={async () => {
            setBusy(true);
            await client.auth.signOut();
            setBusy(false);
          }}
          disabled={busy}
          className="rounded-lg border border-slate-600 px-3 py-1.5 text-slate-200 transition hover:border-slate-500 hover:bg-slate-800/80 disabled:opacity-50"
        >
          Se déconnecter
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-700/80 bg-ink-900/60 p-4">
      <h2 className="text-sm font-semibold text-slate-200">
        Compte Supabase (synchro multi-appareils)
      </h2>
      <p className="mt-1 text-xs text-slate-400">
        Crée un compte ou connecte-toi : ta progression sera sauvegardée sur le
        serveur (en plus du stockage local du navigateur). Pour une roadmap
        personnelle, le{" "}
        <span className="text-slate-300">plan Free Supabase</span> suffit — pas
        de paiement côté cette app.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <label className="block text-xs text-slate-400">
          E-mail
          <input
            className="mt-1 w-full rounded-lg border border-slate-700 bg-ink-950 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/40 focus:ring-2"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="block text-xs text-slate-400">
          Mot de passe
          <input
            className="mt-1 w-full rounded-lg border border-slate-700 bg-ink-950 px-3 py-2 text-sm text-slate-100 outline-none ring-sky-500/40 focus:ring-2"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
      </div>
      {msg ? (
        <p className="mt-2 text-xs text-amber-300/90">{msg}</p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setMsg(null);
            const { error } = await client.auth.signInWithPassword({
              email,
              password,
            });
            setBusy(false);
            if (error) setMsg(error.message);
          }}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white shadow shadow-sky-900/30 transition hover:bg-sky-500 disabled:opacity-50"
        >
          Connexion
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setMsg(null);
            const { error } = await client.auth.signUp({ email, password });
            setBusy(false);
            if (error) setMsg(error.message);
            else
              setMsg(
                "Vérifie ta boîte mail si la confirmation est activée sur Supabase.",
              );
          }}
          className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800/80 disabled:opacity-50"
        >
          Créer un compte
        </button>
      </div>
    </div>
  );
}
