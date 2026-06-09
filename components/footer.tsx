"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale } from "lucide-react";

export default function Footer() {
  const t = useTranslations('Header');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  return (
    <footer className="relative bg-[#030712] text-white overflow-hidden">
      {/* Gradient top border */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-amber-500/50 to-transparent" />

      {/* Subtle dot grid */}
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href={`/${locale}`} className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="w-8 h-8 bg-linear-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center glow-amber-sm">
                <Scale className="w-4 h-4 text-black" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Legal<span className="text-amber-400">AI</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              An intelligent legal platform combining advanced AI analysis, precise drafting, and visual fact representation.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[
                { label: t('home'), href: `/${locale}` },
                { label: t('about'), href: `/${locale}/about` },
                { label: t('services'), href: `/${locale}/services` },
                { label: t('contact'), href: `/${locale}/contact` },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">Services</h4>
            <ul className="space-y-3">
              {[
                { label: 'AI Chat', href: `/${locale}/services/ai-chat` },
                { label: 'Legal Model', href: `/${locale}/services/legal-model` },
                { label: 'Document Analysis', href: `/${locale}/services/document-analysis` },
                { label: 'Visual Facts', href: `/${locale}/services/visual-facts` },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-5">Legal</h4>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', href: `/${locale}/privacy` },
                { label: 'Terms of Service', href: `/${locale}/terms` },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} LegalAI. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-gray-600 text-xs">System operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}