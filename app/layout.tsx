import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Comdevia — Création de logiciels SaaS et services informatiques",
  description:
    "Conception et développement de logiciels en tant que service (SaaS) et prestations informatiques. Conformité, transparence et professionnalisme.",
  icons: { icon: "/logo-comdevia.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
