"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Hero from "@/components/hero";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Brain, FileText, Shield, Video, ArrowRight, Zap, Target, Users, Building2, GraduationCap, Briefcase, Check, ChevronDown, Scale, BookOpen, Newspaper } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const fadeUpInView = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function LandingPage() {
  const t = useTranslations('HomePage');
  const tServices = useTranslations('Services');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const services = [
    { id: 'ai-chat', key: 'aiChat', icon: Brain, color: 'from-amber-500 to-orange-500' },
    { id: 'legal-model', key: 'legalModel', icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { id: 'document-analysis', key: 'documentAnalysis', icon: Target, color: 'from-violet-500 to-purple-500' },
    { id: 'visual-facts', key: 'visualFacts', icon: Video, color: 'from-emerald-500 to-teal-500' },
    { id: 'security', key: 'security', icon: Shield, color: 'from-rose-500 to-pink-500' },
  ];

  const stats = [
    { value: '150+', label: t('clientsServed'), icon: '⚖️' },
    { value: '98%', label: t('successRate'), icon: '🎯' },
    { value: '10K+', label: 'Documents Processed', icon: '📄' },
    { value: '24/7', label: 'AI Availability', icon: '🤖' },
  ];

  const personas = [
    { icon: Briefcase, title: 'Solo Attorneys', desc: 'Boost your practice with AI research, drafting, and client-ready documents — without a full firm behind you.', color: 'from-amber-500 to-orange-500', border: 'border-amber-500/20' },
    { icon: Building2, title: 'Law Firms', desc: 'Scale your team\'s output, reduce review time, and deliver higher-quality work across every practice area.', color: 'from-blue-500 to-cyan-500', border: 'border-blue-500/20' },
    { icon: Users, title: 'Corporate Counsel', desc: 'Manage contracts, compliance, and risk with AI tools built for in-house legal departments.', color: 'from-violet-500 to-purple-500', border: 'border-violet-500/20' },
    { icon: GraduationCap, title: 'Law Students & Researchers', desc: 'Accelerate your studies with intelligent case analysis, citation tools, and legal writing assistance.', color: 'from-emerald-500 to-teal-500', border: 'border-emerald-500/20' },
  ];

  const plans = [
    {
      name: 'Starter', price: 'Free', period: '', badge: '',
      description: 'Perfect for individuals exploring AI-powered legal tools.',
      features: ['10 AI chat messages / month', '3 document analyses', 'Basic legal templates', 'Community support'],
      cta: 'Get Started Free', href: `/${locale}/register`, highlight: false,
    },
    {
      name: 'Professional', price: '$49', period: '/month', badge: 'Most Popular',
      description: 'For legal professionals who need full AI capabilities daily.',
      features: ['Unlimited AI chat', '100 document analyses / month', 'Visual fact summaries', 'Multi-model access', 'Priority support'],
      cta: 'Start Free Trial', href: `/${locale}/register`, highlight: true,
    },
    {
      name: 'Enterprise', price: 'Custom', period: '', badge: '',
      description: 'Tailored solutions for law firms and corporate legal teams.',
      features: ['Everything in Professional', 'Custom AI model fine-tuning', 'SSO & team management', 'API access', 'Dedicated account manager'],
      cta: 'Contact Sales', href: `/${locale}/contact`, highlight: false,
    },
  ];

  const articles = [
    { icon: Scale, tag: 'AI & Law', title: 'How AI is Reshaping Legal Research in 2025', date: 'May 12, 2025', color: 'from-amber-500 to-orange-500' },
    { icon: BookOpen, tag: 'Contracts', title: 'Automating Contract Review: Benefits and Risks', date: 'Apr 28, 2025', color: 'from-blue-500 to-cyan-500' },
    { icon: Newspaper, tag: 'Industry', title: 'The Future of Visual Evidence in the Courtroom', date: 'Apr 10, 2025', color: 'from-violet-500 to-purple-500' },
  ];

  const faqs = [
    { q: 'What is LegalAI and how does it work?', a: 'LegalAI is an AI-powered legal platform that combines large language models with legal expertise to help you research, draft, and analyze legal documents. Simply type your question or upload a document and our AI responds in seconds.' },
    { q: 'Is my data secure and confidential?', a: 'Absolutely. All data is encrypted end-to-end using AES-256. We are SOC 2 Type II compliant and never use your data to train our models. Your client information stays strictly confidential.' },
    { q: 'Which jurisdictions does LegalAI support?', a: 'LegalAI covers US federal and state law, EU regulations, UK law, and several other major jurisdictions. Our models are continuously updated with new legislation and case law.' },
    { q: 'Can I cancel my subscription at any time?', a: 'Yes. There are no long-term commitments on our Starter or Professional plans. You can cancel at any time from your dashboard and you will retain access until the end of your billing period.' },
    { q: 'Does LegalAI replace a licensed attorney?', a: 'No — LegalAI is a powerful research and drafting assistant, not a substitute for licensed legal counsel. It helps legal professionals work faster and smarter, but final legal advice should always come from a qualified attorney.' },
  ];

  return (
    <main className="min-h-screen bg-[#030712]">
      <Header />
      <Hero />

      {/* ── Stats strip ── */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUpInView(i * 0.1)}
                className="text-center"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-3xl font-extrabold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(245,158,11,0.06),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto">
            <motion.div
              {...fadeUpInView(0)}
              className="text-center mb-16"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-6">
                <Zap className="w-3 h-3" />
                {t('whoWeAre')}
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                {t('acceleratingMastery')}{' '}
                <span className="gradient-text">{t('masteryHighlight')}</span>
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                {t('missionIntro')}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: t('ourMission'), body: t('ourMissionText') },
                { title: t('ourApproach'), body: t('ourApproachText') },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  {...fadeUpInView((i + 1) * 0.1)}
                  className="gradient-border"
                >
                  <div className="gradient-border-inner glass-dark p-8 rounded-[calc(1rem-1px)]">
                    <h3 className="text-lg font-bold text-white mb-3">{card.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{card.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-28 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div
            {...fadeUpInView(0)}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              {t('servicesTitle')}
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              {t('servicesSubtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                {...fadeUpInView(i * 0.1)}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative glass-dark border border-white/8 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-300"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">
                  {tServices(`${service.key}.label`)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {tServices(`${service.key}.description`)}
                </p>
                <Link
                  href={`/${locale}/services/${service.id}`}
                  className="inline-flex items-center gap-1.5 text-amber-400 text-sm font-semibold hover:gap-3 transition-all duration-200"
                >
                  {t('learnMore')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {/* Subtle hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-amber-500/0 group-hover:bg-amber-500/[0.03] transition-colors duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who needs it ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(245,158,11,0.05),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <motion.div {...fadeUpInView(0)} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-6">
              <Users className="w-3 h-3" /> Who Needs This
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              Built for Every <span className="gradient-text">Legal Professional</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              Whether you work solo or lead a team of hundreds, LegalAI adapts to your workflow.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {personas.map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUpInView(i * 0.1)}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`glass-dark border ${p.border} rounded-2xl p-7 hover:border-opacity-60 transition-all duration-300 group`}
              >
                <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${p.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-white mb-3">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-28 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUpInView(0)} className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" /> Pricing
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Flexible Plans for <span className="gradient-text">Everyone</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Choose the plan that suits your needs. Save 20% on yearly billing.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
            {/* Advanced */}
            <motion.div {...fadeUpInView(0.1)} className="relative flex flex-col rounded-2xl glass-dark border border-white/8 hover:border-amber-500/30 transition-all duration-300 p-8">
              <p className="text-sm font-semibold uppercase tracking-widest mb-2 text-gray-500">Advanced</p>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-4xl font-extrabold text-white">9,000</span>
                <span className="text-sm mb-1 text-gray-500"> DZD / month</span>
              </div>
              <p className="text-sm text-gray-400 mb-6">For large firms and organizations</p>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">500 credits / month</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">120 requests / day</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">All Features Unlimited*</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">Document Drafting (50/mo)</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">Visual Facts (25/mo)</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">Methodology Reports</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">24/7 Support</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">Team Training</span></li>
              </ul>
              <Link href={`/${locale}/register`} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl glass border border-white/10 text-white hover:border-amber-500/40 hover:bg-white/5 font-bold text-sm transition-all duration-200">
                Subscribe Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Professional - highlighted */}
            <motion.div {...fadeUpInView(0.15)} className="relative flex flex-col rounded-2xl bg-amber-500 text-black p-8 shadow-[0_0_40px_rgba(245,158,11,0.3)]">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-amber-400 text-xs font-bold rounded-full border border-amber-500/40 whitespace-nowrap">Most Popular</span>
              <p className="text-sm font-semibold uppercase tracking-widest mb-2 text-black/70">Professional</p>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-4xl font-extrabold text-black">4,500</span>
                <span className="text-sm mb-1 text-black/60"> DZD / month</span>
              </div>
              <p className="text-sm text-black/70 mb-6">For lawyers and small firms</p>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">200 credits / month</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">40 requests / day</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">Unlimited Legal Chat</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">Deep Analysis (20/mo)</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">Document Drafting (15/mo)</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">Image & Doc Analysis</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-black" /><span className="text-black/80">24/7 Support</span></li>
              </ul>
              <Link href={`/${locale}/register`} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-black text-amber-400 hover:bg-black/80 font-bold text-sm transition-all duration-200">
                Subscribe Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Starter */}
            <motion.div {...fadeUpInView(0.2)} className="relative flex flex-col rounded-2xl glass-dark border border-white/8 hover:border-amber-500/30 transition-all duration-300 p-8">
              <p className="text-sm font-semibold uppercase tracking-widest mb-2 text-gray-500">Starter</p>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-4xl font-extrabold text-white">1,500</span>
                <span className="text-sm mb-1 text-gray-500"> DZD / month</span>
              </div>
              <p className="text-sm text-gray-400 mb-6">For individuals and beginners</p>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">50 credits / month</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">10 requests / day</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">Legal Chat (Basic)</span></li>
                <li className="flex items-start gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" /><span className="text-gray-400">Standard Support</span></li>
                <li className="flex items-start gap-2.5 text-sm"><svg className="w-4 h-4 mt-0.5 shrink-0 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6L6 18M6 6l12 12"/></svg><span className="text-gray-500">No File Analysis</span></li>
              </ul>
              <Link href={`/${locale}/register`} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl glass border border-white/10 text-white hover:border-amber-500/40 hover:bg-white/5 font-bold text-sm transition-all duration-200">
                Subscribe Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Articles ── */}
      <section className="py-28">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUpInView(0)} className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-4">
                <Newspaper className="w-3 h-3" /> Insights
              </span>
              <h2 className="text-4xl font-extrabold text-white">Latest Articles & Insights</h2>
            </div>
            <Link href={`/${locale}/blog`} className="inline-flex items-center gap-1.5 text-amber-400 text-sm font-semibold hover:gap-3 transition-all shrink-0">
              View all articles <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {articles.map((article, i) => (
              <motion.div
                key={article.title}
                {...fadeUpInView(i * 0.1)}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass-dark border border-white/8 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-300 group cursor-pointer"
              >
                <div className={`h-44 bg-linear-to-br ${article.color} flex items-center justify-center relative overflow-hidden`}>
                  <article.icon className="w-16 h-16 text-white/20" />
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute top-4 left-4 px-3 py-1 glass rounded-full text-white text-xs font-semibold border border-white/20">
                    {article.tag}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-gray-500 text-xs mb-3">{article.date}</p>
                  <h3 className="font-bold text-white leading-snug mb-4 group-hover:text-amber-400 transition-colors">{article.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-amber-400 text-sm font-semibold group-hover:gap-3 transition-all">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-28 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUpInView(0)} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Have Questions? <span className="gradient-text">We Have Answers.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Everything you need to know about LegalAI.</p>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} {...fadeUpInView(i * 0.07)} className="glass-dark border border-white/8 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <span className="font-semibold text-white text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/8 pt-4">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(245,158,11,0.12),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            {...fadeUpInView(0)}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {t('ctaTitle')}
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              {t('ctaSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black rounded-xl font-bold transition-all duration-300 glow-amber hover:scale-[1.03] text-lg group"
              >
                {t('getStarted')}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center justify-center px-8 py-4 glass border border-white/10 hover:border-amber-500/40 text-white rounded-xl font-bold hover:bg-white/5 transition-all duration-300 text-lg"
              >
                {t('exploreServices')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}