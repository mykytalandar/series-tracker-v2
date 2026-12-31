import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "../../components/ThemeProvider/ThemeProvider";
import type { ReactNode } from "react";
import { I18nProvider } from "next-i18next/client";
import { getT, generateI18nStaticParams } from "@/i18n.server";

type LayoutProps = {
  children: ReactNode;
};

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext", "cyrillic-ext"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic-ext"],
  variable: "--font-jet-brains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Series Tracker",
  description: "All your series in one place",
};

export async function generateStaticParams() {
  return generateI18nStaticParams();
}

export default async function RootLayout({ children }: LayoutProps) {
  const { lng } = await getT();
  return (
    <html
      lang={lng}
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen bg-background">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
