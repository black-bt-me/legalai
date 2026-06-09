"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, User, Scale } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations('Header');
  const tAuth = useTranslations('Auth');
  const pathname = usePathname();
  const { user, logout, isAuthenticated } = useAuth();
  const locale = pathname.split('/')[1] || 'en';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t('home'), href: `/${locale}` },
    { label: t('about'), href: `/${locale}/about` },
    { label: t('services'), href: `/${locale}/services` },
    { label: t('blog'), href: `/${locale}/blog` },
    { label: t('contact'), href: `/${locale}/contact` },
    ...(isAuthenticated ? [{ label: t('dashboard'), href: `/${locale}/dashboard` }] : []),
  ];

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center glow-amber-sm group-hover:scale-105 transition-transform">
              <Scale className="w-4 h-4 text-black" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">
              Legal<span className="text-amber-400">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'text-amber-400'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-amber-400 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-sm text-gray-300">
                  <div className="w-5 h-5 bg-amber-500/20 rounded-full flex items-center justify-center">
                    <User className="w-3 h-3 text-amber-400" />
                  </div>
                  <span className="max-w-[120px] truncate">{user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  {tAuth('logout')}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href={`/${locale}/login`}
                  className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors font-medium"
                >
                  {tAuth('signIn')}
                </Link>
                <Link
                  href={`/${locale}/register`}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black rounded-lg font-bold text-sm transition-all duration-200 glow-amber-sm hover:scale-[1.02]"
                >
                  {tAuth('signUp')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 text-gray-400 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-amber-500/10 text-amber-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-3 mt-2">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-2 text-sm text-gray-400 px-4 py-2">
                      <User className="w-4 h-4" />
                      <span>{user?.email}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-3 rounded-lg transition-colors w-full text-left text-sm"
                    >
                      <LogOut className="w-4 h-4" />
                      {tAuth('logout')}
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 px-4">
                    <Link
                      href={`/${locale}/login`}
                      className="py-3 text-gray-400 hover:text-white text-sm font-medium transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {tAuth('signIn')}
                    </Link>
                    <Link
                      href={`/${locale}/register`}
                      className="py-3 bg-amber-500 hover:bg-amber-400 text-black rounded-lg font-bold text-sm text-center transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {tAuth('signUp')}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}