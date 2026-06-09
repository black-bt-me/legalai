"use client";

import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { FileText, ArrowRight, Bot, Sparkles, TrendingUp, Crown, Search, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

const fadeUpProps = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

// SVG line chart helper – generates a smooth path from values
function buildPath(values: number[], width: number, height: number, max: number) {
  if (values.length === 0) return '';
  const stepX = width / (values.length - 1);
  return values
    .map((v, i) => {
      const x = i * stepX;
      const y = height - (v / max) * height;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function DashboardPage() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const { user } = useAuth();

  const displayName = user?.email?.split('@')[0] ?? 'there';

  // Top stats (3 metrics + 1 CTA tile)
  const stats = [
    { label: 'Documents Made', value: '127', trend: '+12%', icon: FileText, accent: 'from-blue-500 to-cyan-500' },
    { label: 'Cases Analyzed', value: '48', trend: '+8%', icon: Scale, accent: 'from-violet-500 to-purple-500' },
    { label: 'AI Chats', value: '312', trend: '+24%', icon: Sparkles, accent: 'from-emerald-500 to-teal-500' },
  ];

  // Chart data – simulated 30-day series
  const chartData = {
    documents: [3, 5, 4, 7, 6, 9, 8, 11, 10, 13, 12, 15, 14, 17, 16, 19, 18, 21, 20, 23, 22, 25, 24, 27, 26, 29, 28, 31, 30, 33],
    chats:     [8, 12, 10, 15, 18, 14, 20, 17, 22, 19, 25, 21, 28, 24, 30, 27, 33, 29, 36, 32, 39, 35, 42, 38, 45, 41, 48, 44, 51, 47],
    cases:     [2, 3, 2, 4, 5, 3, 6, 4, 7, 5, 8, 6, 9, 7, 10, 8, 11, 9, 12, 10, 13, 11, 14, 12, 15, 13, 16, 14, 17, 15],
  };
  const chartMax = 55;
  const series = [
    { key: 'chats',     label: 'Chats',     color: '#f59e0b', data: chartData.chats     },
    { key: 'documents', label: 'Documents', color: '#3b82f6', data: chartData.documents },
    { key: 'cases',     label: 'Cases',     color: '#a855f7', data: chartData.cases     },
  ];

  // Subscription
  const planUsed = 7491;
  const planTotal = 200000;
  const planPct = Math.min(100, (planUsed / planTotal) * 100);
  // SVG circle perimeter for progress ring (r=42)
  const circ = 2 * Math.PI * 42;

  // Feature shortcuts
  const features = [
    {
      eyebrow: 'DOCUMENT DRAFTER',
      title: 'Generate any legal document in seconds',
      cta: 'Draft now',
      href: `/${locale}/dashboard/documents`,
      icon: FileText,
      gradient: 'from-blue-600 via-indigo-600 to-violet-700',
    },
    {
      eyebrow: 'LEGAL RESEARCH',
      title: 'Find precedents and case law instantly',
      cta: 'Start research',
      href: `/${locale}/dashboard/ai-chat`,
      icon: Search,
      gradient: 'from-amber-500 via-orange-500 to-rose-600',
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 space-y-6 min-h-screen bg-[#0a0a0f]">

        {/* ── Welcome hero ── */}
        <motion.div
          {...fadeUpProps(0)}
          className="relative overflow-hidden rounded-3xl glass-dark border border-white/8 p-6 sm:p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_120%_at_85%_50%,rgba(245,158,11,0.18),transparent)] pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-1/2 dot-grid opacity-20 pointer-events-none" />

          <div className="relative flex items-center justify-between gap-6">
            <div className="flex-1 min-w-0">
              <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">
                Welcome back, {displayName}
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight mb-3">
                Unleash the power of <span className="gradient-text">Legal AI</span>
              </h1>
              <p className="text-gray-400 text-sm max-w-xl">
                Your intelligent legal assistant is ready. Ask questions, draft documents, or analyze cases — all in one place.
              </p>
            </div>

            {/* Bot illustration */}
            <div className="hidden md:flex relative shrink-0">
              <div className="absolute inset-0 bg-amber-500/30 rounded-full blur-2xl" />
              <div className="relative w-28 h-28 rounded-full bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center glow-amber">
                <Bot className="w-14 h-14 text-black" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Top row: 3 stats + Chat CTA ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              {...fadeUpProps(0.05 + i * 0.07)}
              className="relative glass-dark border border-white/8 rounded-2xl p-5 hover:border-amber-500/25 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-5">
                <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${stat.accent} flex items-center justify-center shadow-lg`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                  <TrendingUp className="w-2.5 h-2.5" />
                  {stat.trend}
                </span>
              </div>
              <p className="text-3xl font-extrabold text-white mb-1 tracking-tight">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{stat.label}</p>
            </motion.div>
          ))}

          {/* Chat with AI CTA tile */}
          <motion.div {...fadeUpProps(0.05 + 3 * 0.07)}>
            <Link
              href={`/${locale}/dashboard/ai-chat`}
              className="relative h-full flex flex-col justify-between rounded-2xl p-5 bg-linear-to-br from-amber-500 to-orange-600 text-black overflow-hidden group glow-amber-sm hover:glow-amber transition-all duration-300"
            >
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-500" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/60 mb-2">Let&apos;s talk</p>
                <p className="font-extrabold text-lg leading-tight">Chat with AI</p>
              </div>
              <div className="relative flex items-center justify-between mt-4">
                <Bot className="w-7 h-7" strokeWidth={2} />
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* ── Middle row: chart (left) + subscription/profile (right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Usage chart */}
          <motion.div
            {...fadeUpProps(0.3)}
            className="lg:col-span-2 glass-dark border border-white/8 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <h2 className="text-lg font-bold text-white">Usage Statistics</h2>
                <p className="text-xs text-gray-500 mt-0.5">Last 30 days</p>
              </div>
              <div className="flex items-center gap-3">
                {series.map((s) => (
                  <div key={s.key} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                    <span className="text-xs text-gray-400">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart */}
            <div className="relative w-full">
              <svg
                viewBox="0 0 600 220"
                preserveAspectRatio="none"
                className="w-full h-56"
              >
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map((g) => (
                  <line
                    key={g}
                    x1="0"
                    x2="600"
                    y1={g * 55}
                    y2={g * 55}
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="2 4"
                  />
                ))}

                {/* Series */}
                {series.map((s) => {
                  const path = buildPath(s.data, 600, 220, chartMax);
                  return (
                    <g key={s.key}>
                      {/* Area fill */}
                      <defs>
                        <linearGradient id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={s.color} stopOpacity="0.25" />
                          <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`${path} L 600 220 L 0 220 Z`}
                        fill={`url(#grad-${s.key})`}
                      />
                      <path
                        d={path}
                        fill="none"
                        stroke={s.color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  );
                })}
              </svg>
              {/* X-axis labels */}
              <div className="flex justify-between text-[10px] text-gray-600 mt-2 px-1">
                {[1, 5, 10, 15, 20, 25, 30].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right column: subscription + profile */}
          <div className="space-y-4">

            {/* Subscription card */}
            <motion.div
              {...fadeUpProps(0.35)}
              className="relative glass-dark border border-white/8 rounded-2xl p-6 overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,rgba(245,158,11,0.15),transparent)] pointer-events-none" />

              <div className="relative flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Subscription</p>
                  <p className="text-amber-400 font-extrabold text-xl flex items-center gap-1.5">
                    <Crown className="w-4 h-4" />
                    Platinum Plan
                  </p>
                </div>

                {/* Progress ring */}
                <div className="relative w-24 h-24">
                  <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                    <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      stroke="url(#ring-grad)"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={circ}
                      strokeDashoffset={circ - (planPct / 100) * circ}
                      style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                    />
                    <defs>
                      <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-white font-extrabold text-sm leading-none">{planUsed.toLocaleString()}</span>
                    <span className="text-[9px] text-gray-500 mt-0.5">/ {planTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <p className="relative text-xs text-gray-400 leading-relaxed mb-4">
                Your next payment is <span className="text-white font-semibold">$129</span>. Renews automatically each month.
              </p>

              <Link
                href={`/${locale}/dashboard/billing`}
                className="relative inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold hover:gap-2.5 transition-all"
              >
                See details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            {/* Profile card */}
            <motion.div {...fadeUpProps(0.42)}>
              <Link
                href={`/${locale}/dashboard/profile`}
                className="relative flex items-center gap-3 rounded-2xl p-5 bg-linear-to-br from-violet-600 via-purple-600 to-indigo-700 group overflow-hidden hover:scale-[1.01] transition-transform duration-300 shadow-lg"
              >
                <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-white/10 group-hover:scale-110 transition-transform" />
                <div className="relative w-12 h-12 rounded-full bg-white/15 backdrop-blur flex items-center justify-center font-extrabold text-white text-lg uppercase border border-white/20">
                  {displayName.charAt(0)}
                </div>
                <div className="relative flex-1 min-w-0">
                  <p className="text-xs text-white/70 uppercase tracking-wider font-semibold">Profile</p>
                  <p className="text-white font-bold truncate">{displayName}</p>
                </div>
                <ArrowRight className="relative w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ── Feature shortcuts ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <motion.div key={f.title} {...fadeUpProps(0.5 + i * 0.08)}>
              <Link
                href={f.href}
                className={`relative h-full block rounded-2xl p-7 bg-linear-to-br ${f.gradient} overflow-hidden group hover:scale-[1.01] transition-all duration-300 shadow-xl`}
              >
                {/* Decorative shapes */}
                <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute right-12 top-8 w-20 h-20 rounded-full bg-white/5 group-hover:scale-125 transition-transform duration-700" />
                <div className="absolute right-6 bottom-16">
                  <f.icon className="w-24 h-24 text-white/15 group-hover:text-white/25 group-hover:rotate-12 transition-all duration-500" strokeWidth={1.5} />
                </div>

                <div className="relative max-w-[70%]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 mb-3">{f.eyebrow}</p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-6">
                    {f.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-white text-sm font-bold group-hover:gap-3 transition-all">
                    {f.cta} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}