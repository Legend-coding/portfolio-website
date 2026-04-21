import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dilip Pal — Full Stack Developer & Cybersecurity Specialist",
  description:
    "Portfolio of Dilip Pal — Full Stack Developer and Cybersecurity Specialist. Building secure, scalable web applications with expertise in penetration testing, cloud architecture, and modern web technologies.",
  keywords: [
    "Dilip Pal",
    "Full Stack Developer",
    "Cybersecurity",
    "Penetration Testing",
    "Web Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Security Researcher",
    "AWS",
    "Azure",
  ],
  authors: [{ name: "Dilip Pal" }],
  creator: "Dilip Pal",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dilip Pal — Full Stack Developer & Cybersecurity Specialist",
    description:
      "Building secure, scalable web applications. Full Stack Developer with expertise in cybersecurity, cloud architecture, and modern web technologies.",
    siteName: "Dilip Pal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dilip Pal — Full Stack Developer & Cybersecurity Specialist",
    description:
      "Building secure, scalable web applications. Full Stack Developer with expertise in cybersecurity, cloud architecture, and modern web technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#030712" />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          {/* Noise overlay for premium texture */}
          <div className="noise-overlay" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
