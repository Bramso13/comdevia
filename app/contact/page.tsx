"use client";

import { useState } from "react";

const EMAIL_PRO = "contact@comdevia.com";
const TEL_PRO = "+1 (307) 777-7311";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
      <h1
        className="text-3xl font-semibold text-[var(--foreground)] md:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Contact
      </h1>
      <p className="mt-4 text-[var(--muted)]">
        Utilisez le formulaire ci-dessous ou contactez-nous directement par
        courriel ou téléphone.
      </p>

      {/* <div className="mt-8 flex flex-wrap gap-6 text-sm">
        <a
          href={`mailto:${EMAIL_PRO}`}
          className="text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
        >
          {EMAIL_PRO}
        </a>
        <a
          href={`tel:${TEL_PRO.replace(/\s/g, "")}`}
          className="text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
        >
          {TEL_PRO}
        </a>
      </div> */}

      {sent ? (
        <div className="mt-12 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 p-8 text-center">
          <p className="font-medium text-[var(--foreground)]">
            Message envoyé.
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Nous vous recontacterons dans les meilleurs délais.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-12 space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Nom ou société
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
              placeholder="Votre nom ou raison sociale"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Adresse e-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
              placeholder="votre@email.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="mt-2 w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
              placeholder="Décrivez brièvement votre projet ou votre demande."
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-soft)] disabled:opacity-60 sm:w-auto"
          >
            {loading ? "Envoi…" : "Envoyer"}
          </button>
        </form>
      )}
    </div>
  );
}
