import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ApplicationProvider } from "@/components/interactive/ApplicationDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.interactup.in"),
  title: "InteractUp Nexus | India's National Youth Leadership & Immersion Ecosystem",
  description:
    "Registered national-level NGO empowering 5,000+ students across 45+ colleges through public speaking cohorts, 2–7 day New Delhi University Immersions, Mind Nutrients, SIGNAL, and the International Youth Summit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F5] text-slate-900 antialiased transition-colors duration-300 selection:bg-blue-600 selection:text-white dark:bg-[#060913] dark:text-slate-100">
        <ThemeProvider>
          <ApplicationProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </ApplicationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
