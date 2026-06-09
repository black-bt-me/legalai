"use client";

import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import {
  Scale, Shield, ArrowRight, Sparkles,
  Eye, Lock, Users, Target, Heart,
  Quote, Code2, Paintbrush, Fingerprint,
} from "lucide-react";
import { usePathname } from "next/navigation";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function AboutPage() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  const principles = [
    { icon: Users,   title: "Human Respect",               desc: "Respecting the role of humans and legal expertise as the foundation of work." },
    { icon: Scale,   title: "Neutrality and Transparency", desc: "Commitment to neutrality, accuracy, and transparency in all processes." },
    { icon: Shield,  title: "Ethical Compliance",          desc: "Strict adherence to regulatory frameworks and ethical standards." },
    { icon: Target,  title: "Accountability",              desc: "Building explainable and accountable technologies." },
  ];

  const team = [
    { role: "Law & Legal Process",    icon: Scale,       desc: "Practicing attorneys and legal researchers who validate every AI output against real-world legal standards." },
    { role: "Software Engineering",   icon: Code2,       desc: "World-class engineers building scalable, secure systems that power AI-driven legal workflows." },
    { role: "Art & Data Processing",  icon: Paintbrush,  desc: "Data scientists and designers crafting intuitive interfaces and robust training pipelines for legal AI models." },
    { role: "Information Security",   icon: Fingerprint, desc: "Security experts ensuring your client data, contracts, and communications remain confidential and compliant." },
  ];

  const values = [
    { icon: Shield,    title: "Uncompromising Privacy",      desc: "Your data is yours. We never train on client documents and maintain strict zero-knowledge principles." },
    { icon: Target,    title: "Relentless Precision",        desc: "Legal work leaves no room for error. We rigorously validate every output against authoritative legal sources." },
    { icon: Users,     title: "Human-Centred Design",        desc: "Technology should amplify lawyers, not replace them. Every feature is built to enhance professional judgment." },
    { icon: Heart,     title: "Access to Justice",           desc: "We believe advanced legal tools should be accessible to solo practitioners, students, and communities alike." },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <Header />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-amber-900/10 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              About LegalAI
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              About <span className="gradient-text">Us</span>
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto">
              LegalAI was founded to meet the growing need for smart tools that help deal with the complexities of modern legal work. We strive to enhance legal work efficiency and improve the quality of analysis and understanding, without compromising the essential role of human legal expertise or professional decision-making independence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Transform your work ── */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div {...fadeUp(0)}>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                Transform your work with <span className="gradient-text">AI</span> based on trusted content
              </h2>
              <p className="text-gray-400 leading-relaxed mb-5">
                Maintained by experts focused on reducing inaccuracy and algorithmic bias. The platform was developed by a multidisciplinary team of experts in law, digital technologies, and artificial intelligence, ensuring alignment of technical solutions with legal logic, professional ethics, and regulatory compliance requirements.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Work with confidence knowing that your sensitive data is secure, private, and not used to train AI models.
              </p>
              <a
                href={`/${locale}/services`}
                className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300 transition-colors"
              >
                Explore our services <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.1)}>
              <div className="glass-dark border border-white/10 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <Quote className="w-8 h-8 text-amber-400 mb-4" />
                <blockquote className="text-lg text-white font-medium leading-relaxed mb-6">
                  "We work at the intersection of law and technology, where deep legal understanding meets advanced technical expertise, aiming to contribute to developing a more efficient, clear, and sustainable digital legal environment."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                    <Scale className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">LegalAI Team</p>
                    <p className="text-xs text-gray-500">Mission Statement</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Methodology ── */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Our Methodology</h2>
            <div className="w-16 h-1 bg-linear-to-r from-blue-500 to-sky-500 rounded-full mx-auto mb-5" />
            <p className="text-gray-400 max-w-2xl mx-auto">
              LegalAI's work is based on a responsible approach built on solid principles
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp(0.05 + i * 0.05)}
                className="bg-[#0d1117]/60 border border-white/[0.06] rounded-2xl p-6 hover:border-blue-500/20 transition-all group"
              >
                <p.icon className="w-6 h-6 text-blue-400 mb-5" strokeWidth={1.5} />
                <h3 className="text-[15px] font-bold text-white mb-2.5">{p.title}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Bottom belief pill */}
          <motion.div {...fadeUp(0.25)} className="flex justify-center mt-10">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">
              We believe that technology should serve legal understanding, not replace it.
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Our Vision ── */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div {...fadeUp(0)}>
              <Eye className="w-10 h-10 text-blue-500 mb-5" strokeWidth={1.5} />
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                Our Vision
              </h2>
              <p className="text-gray-400 leading-relaxed mb-5">
                We strive to contribute to building a modern digital legal system, where AI is a support and analysis tool, not a replacement for lawyers or judicial bodies.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our vision focuses on empowering legal professionals to work in a safe, clear, digital environment that complies with European and international standards.
              </p>
            </motion.div>

            <motion.div {...fadeUp(0.1)} className="relative">
              <div className="absolute -inset-3 bg-blue-500/10 rounded-[28px] blur-2xl pointer-events-none" />
              <div className="relative rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl shadow-black/40">
                <Image
                  src="/vision.jpg"
                  alt="Our Vision — AI and Legal Technology"
                  width={1200}
                  height={672}
                  className="w-full h-auto object-cover"
                  priority
                />
                {/* Bottom gradient fade for depth */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#030712]/80 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Team ── */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-amber-900/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Our Team</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A multidisciplinary team combining decades of legal practice with world-class engineering and design.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.role}
                {...fadeUp(0.05 + i * 0.05)}
                className="bg-[#0d1117]/60 border border-white/[0.06] rounded-2xl p-6 hover:border-white/10 transition-all group"
              >
                <member.icon className="w-6 h-6 text-blue-400 mb-5" strokeWidth={1.5} />
                <h3 className="text-[15px] font-bold text-white mb-2.5">{member.role}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Values ── */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Our Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The principles that guide every decision we make as a company and as individuals.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(0.05 + i * 0.05)}
                className="bg-[#0d1117]/60 border border-white/[0.06] rounded-2xl p-6 flex items-start gap-4 hover:border-white/10 transition-all"
              >
                <v.icon className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h3 className="text-[15px] font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Commitment ── */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            {...fadeUp(0)}
            className="glass-dark border border-white/10 rounded-3xl overflow-hidden"
          >
            {/* Top image / visual */}
            <div className="relative h-64 sm:h-80 bg-linear-to-br from-slate-800 via-slate-900 to-[#030712] overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[100px]" />
                <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-violet-500/10 blur-[80px]" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-6">
                  <Lock className="w-10 h-10 text-amber-400 mx-auto mb-4" />
                  <p className="text-sm font-semibold text-gray-300 mb-1">Security & Trust</p>
                  <p className="text-xs text-gray-600">Our infrastructure is built on zero-trust principles</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 sm:p-12 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">Our Commitment</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                We are committed to building AI that legal professionals can rely on — not just for speed, 
                but for accuracy, security, and ethical soundness. Every feature we ship undergoes review 
                by licensed attorneys and rigorous security auditing.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Our promise is simple: your data stays yours, your work stays accurate, and your clients 
                stay protected. We believe the future of legal practice is human expertise amplified by 
                responsible artificial intelligence. We are here to build that future, one case at a time.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`/${locale}/contact`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-bold text-sm rounded-xl transition-all shadow-lg shadow-amber-900/30"
                >
                  Get in Touch <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={`/${locale}/services`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm rounded-xl transition-all"
                >
                  View Services
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
