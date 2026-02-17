import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Image
              src="/logo-comdevia.png"
              alt="Comdevia"
              width={120}
              height={30}
              className="h-8 w-auto"
            />
            <p className="mt-1 text-sm text-[var(--muted)]">
              Création de logiciels SaaS et services informatiques
            </p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm">
            <Link href="/" className="text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              Accueil
            </Link>
            <Link href="/a-propos" className="text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              À propos
            </Link>
            <Link href="/services" className="text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              Services
            </Link>
            <Link href="/contact" className="text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              Contact
            </Link>
            <Link href="/mentions-legales" className="text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              Mentions légales
            </Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-[var(--border)] pt-8 text-center text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} Comdevia LLC. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
