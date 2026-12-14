import type { Metadata } from "next";
import Image from "next/image";
import Header from "./components/Header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://helptech-six.vercel.app"),
  title:
    "HelpTech — Assistência Técnica e Soluções Digitais em Piedade, Jaboatão dos Guararapes",
  description:
    "Assistência técnica em Piedade, Jaboatão dos Guararapes: informática, redes, eletroeletrônicos, eletrodomésticos, equipamentos comerciais e de academias. E soluções digitais: aplicativos, sistemas, sites, tráfego, marketing digital, automação e agentes de IA. Chame no WhatsApp: (81) 8666-9219.",
  keywords: [
    "assistência técnica",
    "HelpTech",
    "Piedade",
    "Jaboatão dos Guararapes",
    "manutenção de notebook",
    "manutenção de PC",
    "redes Wi-Fi",
    "conserto de micro-ondas",
    "conserto de eletrodomésticos",
    "desenvolvimento de sites",
    "automação WhatsApp",
    "agentes de IA",
  ],
  authors: [{ name: "HelpTech" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://helptech-six.vercel.app",
    siteName: "HelpTech",
    title: "HelpTech — Assistência Técnica e Soluções Digitais",
    description:
      "Informática, redes, eletroeletrônicos e eletrodomésticos — e soluções digitais para o seu negócio. Piedade, Jaboatão dos Guararapes. WhatsApp: (81) 8666-9219.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "HelpTech — assistência técnica e soluções digitais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HelpTech — Assistência Técnica e Soluções Digitais",
    description:
      "Informática, redes, eletroeletrônicos e eletrodomésticos — e soluções digitais para o seu negócio. Piedade, Jaboatão dos Guararapes.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

const WHATSAPP_URL =
  "https://wa.me/558186669219?text=Ol%C3%A1!%20Quero%20solicitar%20um%20diagn%C3%B3stico%20da%20HelpTech.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "HelpTech",
  description:
    "Assistência técnica e soluções digitais em Piedade, Jaboatão dos Guararapes, PE.",
  url: "https://helptech-six.vercel.app",
  telephone: "+55-81-8666-9219",
  email: "helptech.pe@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaboatão dos Guararapes",
    addressRegion: "PE",
    addressNeighborhood: "Piedade",
    addressCountry: "BR",
  },
  areaServed: [
    "Piedade",
    "Candeias",
    "Barra de Jangada",
    "Prazeres",
    "Massangana",
    "Jaboatão dos Guararapes",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "12:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body id="topo">
        <Header />
        <main>{children}</main>

        <footer className="site-footer">
          <div className="container">
            <div className="footer__grid">
              <div>
                <Image
                  src="/logo.png"
                  alt="HelpTech"
                  width={835}
                  height={370}
                />
                <p>
                  Assistência técnica e soluções digitais em Piedade,
                  Jaboatão dos Guararapes, PE. Atendimento para residências
                  e empresas.
                </p>
              </div>
              <nav aria-label="Links do rodapé">
                <h3>Navegação</h3>
                <ul>
                  <li>
                    <a href="#servicos">Serviços de manutenção</a>
                  </li>
                  <li>
                    <a href="#digital">Soluções digitais</a>
                  </li>
                  <li>
                    <a href="#por-que">Por que a HelpTech</a>
                  </li>
                  <li>
                    <a href="#area">Área de atendimento</a>
                  </li>
                  <li>
                    <a href="#horarios">Horários</a>
                  </li>
                </ul>
              </nav>
              <div>
                <h3>Contato</h3>
                <ul>
                  <li>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp: (81) 8666-9219
                    </a>
                  </li>
                  <li>
                    <a href="mailto:helptech.pe@gmail.com">
                      helptech.pe@gmail.com
                    </a>
                  </li>
                  <li>Piedade, Jaboatão dos Guararapes — PE</li>
                </ul>
              </div>
            </div>
            <p className="footer__bottom">
              © 2026 HelpTech — Assistência técnica e soluções digitais.
              Piedade, Jaboatão dos Guararapes, PE.
            </p>
          </div>
        </footer>

        <a
          className="wa-float"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chamar a HelpTech no WhatsApp"
        >
          <span aria-hidden="true">💬</span> WhatsApp
        </a>
      </body>
    </html>
  );
}
