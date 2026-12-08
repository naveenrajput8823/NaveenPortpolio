
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import Footer from "@/components/sections/Footer";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PortfolioAssistant from "@/components/ui/PortfolioAssistant";

const SITE_URL = "https://naveen34.vercel.app";
const SITE_NAME = "Naveen Tanwar";

// Analytics IDs
const GA_MEASUREMENT_ID = "G-GRRD1EQVXS";
const CLARITY_PROJECT_ID = "zpnfnzrxi8";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Naveen Tanwar | Website Developer & Java Full Stack Developer",
    template: "%s | Naveen Tanwar",
  },

  description:
    "Hire Naveen Tanwar for professional website development, business websites, e-commerce solutions and full-stack web applications. Java, Spring Boot, React and Next.js developer serving clients in India and worldwide.",

  applicationName: "Naveen Tanwar Portfolio",

  keywords: [
    "Naveen Tanwar",
    "Naveen Tanwar Developer",
    "Naveen Tanwar Portfolio",
    "Website Developer India",
    "Website Development Services",
    "Hire Web Developer",
    "Freelance Web Developer",
    "Business Website Developer",
    "E-commerce Website Developer",
    "Java Full Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js Developer",
    "Full Stack Web Developer",
  ],

  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,

  openGraph: {
    title:
      "Naveen Tanwar | Website Developer & Java Full Stack Developer",
    description:
      "Professional website development, business websites, e-commerce solutions and full-stack applications. Available for clients in India and worldwide.",
    url: SITE_URL,
    siteName: "Naveen Tanwar Portfolio",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Naveen Tanwar | Website Developer & Java Full Stack Developer",
    description:
      "Explore my web development projects, skills and professional services. Available for clients in India and worldwide.",
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const THEME_SCRIPT = `
  try {
    var theme = localStorage.getItem("theme");

    if (
      theme === "dark" ||
      (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    }
  } catch (error) {}
`;

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Naveen Tanwar",
      url: SITE_URL,
      jobTitle: "Java Full Stack Developer and Web Developer",
      description:
        "Web Developer and Java Full Stack Developer providing website development and full-stack application services to clients in India and worldwide.",
      knowsAbout: [
        "Website Development",
        "Java",
        "Spring Boot",
        "React.js",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "REST API Development",
        "Microservices",
        "PostgreSQL",
        "MySQL",
        "Full Stack Development",
        "E-commerce Development",
      ],
      sameAs: [
        "https://www.linkedin.com/in/naveen-tanwar-422325251/",
        "https://github.com/naveenrajput8823",
        "https://www.instagram.com/_naveen_tanwar__/",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+919518657342",
        contactType: "business inquiries",
        availableLanguage: ["English", "Hindi"],
        areaServed: ["IN", "Worldwide"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Naveen Tanwar Portfolio",
      url: SITE_URL,
      inLanguage: "en-IN",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_SCRIPT}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="flex min-h-full flex-col">
        {/* Google Analytics 4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
          `}
        </Script>

        <ScrollProgress />

        <Navbar />

        {children}

        <Footer />

       <PortfolioAssistant />

        <WhatsAppFloat />
      </body>
    </html>
  );
}
