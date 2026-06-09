import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/contexts/AuthContext";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const locales = ['en', 'ar', 'fr', 'es', 'de', 'pt', 'ru', 'zh', 'nl', 'pl', 'sv', 'et'];

export const metadata: Metadata = {
  title: "LegalAI - Smart Legal Platform",
  description: "An intelligent legal platform combining advanced legal analysis, precise drafting, and visual representation of facts",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  // Validate locale
  if (!locales.includes(lang)) {
    notFound();
  }

  // Get messages for the current locale
  const messages = await getMessages();

  const isRTL = lang === 'ar';

  return (
    <NextIntlClientProvider messages={messages}>
      <AuthProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div
            dir={isRTL ? 'rtl' : 'ltr'}
            lang={lang}
            className={`${inter.variable} min-h-full flex flex-col antialiased`}
          >
            {children}
          </div>
        </ThemeProvider>
      </AuthProvider>
    </NextIntlClientProvider>
  );
}
