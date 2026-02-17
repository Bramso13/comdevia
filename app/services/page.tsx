export const metadata = {
  title: "Services — Comdevia",
  description:
    "Prestations en création de logiciels SaaS et services informatiques : conception, développement, hébergement, intégration, maintenance.",
};

const services = [
  {
    title: "Conception et développement de logiciels SaaS",
    description:
      "Conception, développement et déploiement de solutions logicielles en tant que service, adaptées à vos processus métier et à vos contraintes techniques et réglementaires.",
  },
  {
    title: "Développement d’applications sur mesure",
    description:
      "Réalisation d’applications web ou mobiles sur mesure, de la spécification à la mise en production, avec des technologies adaptées à la durée de vie et à l’évolution du projet.",
  },
  {
    title: "Intégration et APIs",
    description:
      "Conception et mise en œuvre d’intégrations entre systèmes (APIs, connecteurs, flux de données) pour harmoniser vos outils et automatiser vos processus.",
  },
  {
    title: "Infrastructure et hébergement",
    description:
      "Conseil et mise en place d’environnements d’hébergement (cloud ou dédiés), sécurisés et dimensionnés, avec suivi et procédures de sauvegarde et de reprise.",
  },
  {
    title: "Maintenance et évolution",
    description:
      "Maintenance corrective et évolutive de vos applications et infrastructures : correctifs, mises à jour, évolutions fonctionnelles et techniques dans le respect des bonnes pratiques.",
  },
  {
    title: "Conseil et accompagnement technique",
    description:
      "Accompagnement technique et organisationnel : audit, choix d’outils, définition d’architectures et de processus, formation des équipes.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <h1
          className="text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Services
        </h1>
        <p className="mt-4 text-[var(--muted)] leading-relaxed">
          Nous proposons des prestations liées à la création de logiciels SaaS et aux services informatiques, décrites de manière factuelle et crédible.
        </p>
      </div>

      <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <li
            key={service.title}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all hover:border-[var(--accent)]/30 hover:shadow-lg"
          >
            <span className="text-sm font-medium text-[var(--accent)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2
              className="mt-2 text-lg font-semibold text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {service.title}
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
