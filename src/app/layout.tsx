import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono, Unbounded } from "next/font/google";
import { SITE_URL, contato } from "@/data/perfil";
import "./globals.css";

const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["500", "700", "900"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });

const titulo = "diego lopes · Sites e web apps sob medida";
const descricao =
  "Você traz a necessidade, o problema ou a ideia; eu crio a solução completa: site, web app ou sistema, do desenho ao ar, de ponta a ponta.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: titulo,
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: titulo,
    description: descricao,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: titulo }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descricao, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0D0C0A", colorScheme: "dark", viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Lopes",
  jobTitle: "Desenvolvedor de sites e web apps",
  url: SITE_URL,
  email: `mailto:${contato.email}`,
  telephone: contato.telefone,
  knowsAbout: ["Sites institucionais", "Web apps", "Sistemas e plataformas", "Lojas virtuais", "UI/UX Design", "Next.js", "React", "TypeScript"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${unbounded.variable} ${hanken.variable} ${plexMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
