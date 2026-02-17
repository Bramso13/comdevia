export const metadata = {
  title: "À propos — Comdevia",
  description:
    "Présentation et positionnement professionnel. Valeurs : conformité, transparence, professionnalisme.",
};

export default function AProposPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <h1
        className="text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        À propos
      </h1>

      <div className="mt-10 space-y-8 text-[var(--muted)] leading-relaxed">
        <p>
          Notre entreprise intervient dans le domaine de la création de logiciels en tant que service (SaaS) et des services informatiques. Elle est positionnée sur un positionnement professionnel et institutionnel, au service d’organisations exigeantes en matière de qualité et de conformité.
        </p>

        <div>
          <h2
            className="mb-4 text-xl font-semibold text-[var(--foreground)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Valeurs
          </h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <span className="text-[var(--accent)]">—</span>
              <span><strong className="text-[var(--foreground)]">Conformité</strong> : respect des cadres réglementaires et des bonnes pratiques en vigueur dans nos domaines d’intervention.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[var(--accent)]">—</span>
              <span><strong className="text-[var(--foreground)]">Transparence</strong> : clarté des engagements, des périmètres et des modalités de nos prestations.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-[var(--accent)]">—</span>
              <span><strong className="text-[var(--foreground)]">Professionnalisme</strong> : rigueur technique, respect des délais et des engagements contractuels.</span>
            </li>
          </ul>
        </div>

        <p>
          Notre objectif est de fournir des prestations factuelles, crédibles et alignées avec les attentes de nos clients, dans un cadre strictement professionnel.
        </p>
      </div>
    </div>
  );
}
