import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundProvider } from "@/components/sound-provider";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteHeader } from "@/components/site-header";
import { VectorField } from "kyn-ui";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kyn UI — Interactive Open-Source Components",
  description:
    "Open-source interactive UI component library built with React, TypeScript, Tailwind CSS, and Motion.",
  icons: {
    icon: "/kyn-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <ThemeProvider>
          <LocaleProvider>
            <SoundProvider>
              <div className="relative min-h-screen overflow-x-hidden bg-[var(--kyn-bg)] text-[var(--kyn-text)]">
                <VectorField className="!fixed inset-0 z-0 pointer-events-none" />
                <div className="relative z-10">
                  <SiteHeader />
                  <main className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
                    {children}
                  </main>
                </div>
              </div>
            </SoundProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
