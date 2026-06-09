"use client";

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Loader2, Scale, ArrowRight, Lock, Mail, User2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function RegisterForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const t = useTranslations('Auth');
  const pathname = usePathname();
  const router = useRouter();
  const locale = pathname.split('/')[1] || 'en';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) { setError(t('passwordMismatch')); return; }
    if (password.length < 8) { setError(t('passwordTooShort')); return; }
    setIsLoading(true);
    try {
      await register({ firstName, lastName, email, password, role: 'USER' });
      router.push(`/${locale}/dashboard`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = "w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition-all";
  const labelClass = "block text-sm font-medium text-gray-300 mb-2";

  return (
    <div className="min-h-screen bg-[#030712] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-2/5 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(245,158,11,0.15),transparent)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px]" />
        <div className="relative z-10 text-center px-12">
          <div className="w-16 h-16 bg-linear-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 glow-amber">
            <Scale className="w-8 h-8 text-black" />
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-4">Legal<span className="text-amber-400">AI</span></h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xs mx-auto">
            Join thousands of legal professionals using AI to work smarter.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[['150+', 'Clients'], ['98%', 'Success'], ['24/7', 'Support']].map(([val, label]) => (
              <div key={label} className="text-center p-3 glass rounded-xl border border-white/5">
                <div className="text-xl font-extrabold text-amber-400">{val}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 bg-linear-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center glow-amber-sm">
              <Scale className="w-5 h-5 text-black" />
            </div>
            <span className="text-2xl font-extrabold text-white">Legal<span className="text-amber-400">AI</span></span>
          </div>

          <h1 className="text-3xl font-extrabold text-white mb-2">{t('registerTitle')}</h1>
          <p className="text-gray-400 mb-8">{t('registerSubtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className={labelClass}>{t('firstName')}</label>
                <div className="relative">
                  <User2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input id="firstName" name="firstName" type="text" autoComplete="given-name" required value={firstName}
                    onChange={(e) => setFirstName(e.target.value)} className={inputClass} placeholder={t('firstNamePlaceholder')} />
                </div>
              </div>
              <div>
                <label htmlFor="lastName" className={labelClass}>{t('lastName')}</label>
                <div className="relative">
                  <User2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input id="lastName" name="lastName" type="text" autoComplete="family-name" required value={lastName}
                    onChange={(e) => setLastName(e.target.value)} className={inputClass} placeholder={t('lastNamePlaceholder')} />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>{t('email')}</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input id="email" name="email" type="email" autoComplete="email" required value={email}
                  onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder={t('emailPlaceholder')} />
              </div>
            </div>

            <div>
              <label htmlFor="password" className={labelClass}>{t('password')}</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input id="password" name="password" type="password" autoComplete="new-password" required value={password}
                  onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder={t('passwordPlaceholder')} />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className={labelClass}>{t('confirmPassword')}</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} placeholder={t('confirmPasswordPlaceholder')} />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold rounded-xl transition-all duration-200 glow-amber-sm hover:scale-[1.01] group mt-2"
            >
              {isLoading ? (
                <><Loader2 className="w-5 h-5 animate-spin" />{t('creatingAccount')}</>
              ) : (
                <>{t('createAccount')}<ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" /></>
              )}
            </button>

            <p className="text-center text-sm text-gray-500 pt-1">
              {t('haveAccount')}{' '}
              <Link href={`/${locale}/login`} className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
                {t('signIn')}
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}