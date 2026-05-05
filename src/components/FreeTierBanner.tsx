/**
 * Rappel : synchro multi-appareils = Supabase **plan Free** (usage perso, sans budget).
 * Politiques éditoriales Supabase : voir https://supabase.com/pricing
 */
export function FreeTierBanner() {
  return (
    <aside className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/35 to-slate-950/60 px-4 py-4 sm:px-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300/95">
        Gratuit pour ton usage
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        Tu n’as pas besoin de payer pour garder le design et les fonctions actuelles :{" "}
        <strong className="font-medium text-white">
          mode tout local (0&nbsp;€)
        </strong>
        , ou{" "}
        <strong className="font-medium text-white">
          synchro avec Supabase — plan Free
        </strong>{" "}
        (compte gratuit : auth + base + temps réel dans les quotas « hobby », larges pour une roadmap perso).
      </p>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        Hébergement du site statique : souvent gratuit aussi (Cloudflare Pages, Netlify,
        Vercel, GitHub Pages…). L’app ne déclenche aucun abonnement payant de son côté.
      </p>
      <a
        href="https://supabase.com/pricing"
        target="_blank"
        rel="noreferrer noopener"
        className="mt-3 inline-flex text-xs font-medium text-emerald-400/95 underline decoration-emerald-500/40 underline-offset-2 hover:text-emerald-300"
      >
        Voir les limites du plan Free Supabase (site officiel)
      </a>
    </aside>
  );
}
