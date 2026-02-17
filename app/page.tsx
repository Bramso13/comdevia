import Link from "next/link";

export default function Home() {
  return (
    <div className="relative">
      <section className="hero-blue-bg relative">
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-sm font-medium uppercase tracking-widest text-white/80">
              Expertise technique & conformité
            </p>
            <h1
              className="animate-fade-up mt-4 text-4xl font-semibold leading-tight tracking-tight text-white animate-delay-1 md:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Conception et développement de logiciels SaaS et services informatiques
            </h1>
            <p className="animate-fade-up mt-6 text-lg text-white/90 animate-delay-2 leading-relaxed">
              Nous accompagnons les organisations dans la conception, le déploiement et la maintenance de solutions logicielles en tant que service et dans la mise en œuvre de prestations informatiques adaptées à leurs enjeux.
            </p>
            <div className="animate-fade-up mt-10 animate-delay-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[var(--accent)] transition-all hover:bg-white/95 hover:shadow-lg"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2
            className="text-2xl font-semibold text-[var(--foreground)] md:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Notre activité
          </h2>
          <p className="mt-6 max-w-2xl text-[var(--muted)] leading-relaxed">
            Notre activité couvre la création de logiciels en tant que service (SaaS) et la fourniture de services informatiques. Nous intervenons dans un cadre professionnel, avec une attention portée à la conformité, à la transparence et au professionnalisme.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Solutions sur mesure",
                text: "Conception et déploiement de logiciels adaptés à vos processus et à votre secteur.",
              },
              {
                title: "Services informatiques",
                text: "Prestations d’infrastructure, d’intégration et d’accompagnement technique.",
              },
              {
                title: "Maintenance & évolution",
                text: "Suivi, maintenance et évolution de vos applications et environnements.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all hover:border-[var(--accent)]/20 hover:shadow-lg"
              >
                <h3
                  className="text-lg font-semibold text-[var(--foreground)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent-light)] p-8 md:p-12 text-center">
          <h2
            className="text-xl font-semibold text-[var(--foreground)] md:text-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Un projet ou une question ?
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            N’hésitez pas à nous contacter pour échanger sur vos besoins.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-soft)]"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </div>
  );
}
