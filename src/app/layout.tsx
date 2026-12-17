import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono, Source_Serif_4, Bricolage_Grotesque, Aref_Ruqaa } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/layout/navigation";
import { getAllPosts } from "@/lib/blog";
import { Footer } from "@/components/layout/footer";
import { PersonJsonLd } from "@/components/structured-data";
import { BackToTop } from "@/components/back-to-top";
import { ScrollProgress } from "@/components/scroll-progress";
import { KonamiConfetti } from "@/components/interactive/konami-confetti";
import { ScrollReveal } from "@/components/scroll-reveal";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["800"],
});

const arabic = Aref_Ruqaa({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "Mohamed Moustafa Dawoud | PhD Student at UC Santa Cruz",
    template: "%s | Mohamed Moustafa Dawoud",
  },
  description:
    "PhD student at UC Santa Cruz and Research Technologist at the California Privacy Protection Agency, researching AI safety, privacy, and governance and building tools to audit privacy law in practice.",
  keywords: [
    "Mohamed Moustafa Dawoud",
    "Mohamed Dawoud",
    "Security Research",
    "Privacy",
    "PhD Student",
    "UC Santa Cruz",
    "Cybersecurity",
    "Computer Science",
    "Human-Centered Security",
    "AI Governance",
    "AI Safety",
    "CCPA",
    "Privacy Auditing",
    "Internet Measurement",
    "Deepfakes",
    "California Privacy Protection Agency",
  ],
  authors: [{ name: "Mohamed Moustafa Dawoud" }],
  creator: "Mohamed Moustafa Dawoud",
  metadataBase: new URL("https://momodawoud.github.io"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://momodawoud.github.io",
    title: "Mohamed Moustafa Dawoud | PhD Student at UC Santa Cruz",
    description:
      "PhD student at UC Santa Cruz and Research Technologist at the California Privacy Protection Agency, researching AI safety, privacy, and governance and building tools to audit privacy law in practice.",
    siteName: "Mohamed Moustafa Dawoud",
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "Mohamed Moustafa Dawoud - PhD Student at UC Santa Cruz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Moustafa Dawoud | PhD Student at UC Santa Cruz",
    description:
      "PhD student at UC Santa Cruz and Research Technologist at the California Privacy Protection Agency, researching AI safety, privacy, and governance and building tools to audit privacy law in practice.",
    creator: "@mohameddawoud",
    images: ["/og-card.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${geistMono.variable} ${sourceSerif.variable} ${display.variable} ${arabic.variable} font-sans antialiased`}
      >
        <PersonJsonLd />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground focus:rounded-md focus:text-sm focus:font-medium"
          >
            Skip to main content
          </a>
          <ScrollProgress />
          <KonamiConfetti />
          <ScrollReveal />
          <div className="relative min-h-screen flex flex-col">
            <Navigation posts={getAllPosts().map(({ slug, title, description }) => ({ slug, title, description }))} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
