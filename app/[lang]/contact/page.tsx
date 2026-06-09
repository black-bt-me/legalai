"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin, Send, ArrowRight
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

export default function ContactPage() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  return (
    <main className="min-h-screen bg-[#030712]">
      <Header />

      {/* ── Hero ── */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(245,158,11,0.08),transparent)]" />
        <div className="container mx-auto px-4 relative text-center">
          <motion.div {...fadeUp(0)}>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
              We&apos;re here to answer your questions and help transform your legal work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact Content ── */}
      <section className="pb-28">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Left: Contact Info */}
            <motion.div {...fadeUp(0)} className="space-y-5">
              <h2 className="text-2xl font-extrabold text-white mb-6">
                Contact Information
              </h2>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 rounded-2xl border border-white/8 bg-[#0a0e17]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">Email</p>
                  <a href="mailto:lail-info@proton.me" className="text-sm text-amber-400 hover:text-amber-300 transition-colors">
                    lail-info@proton.me
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 rounded-2xl border border-white/8 bg-[#0a0e17]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">Phone</p>
                  <a href="tel:+213549031698" className="text-sm text-amber-400 hover:text-amber-300 transition-colors">
                    +213 549 031 698
                  </a>
                </div>
              </div>

              {/* Offices */}
              <div className="flex items-start gap-4 p-5 rounded-2xl border border-white/8 bg-[#0a0e17]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">Offices</p>
                  <p className="text-sm text-gray-400">Setif, Algeria</p>
                  <p className="text-xs text-gray-500 mt-0.5">Setif, Algeria</p>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="relative rounded-2xl border border-white/8 overflow-hidden bg-[#0b0f19] aspect-[4/3] mt-6">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white,transparent)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-amber-400/40 mx-auto mb-2" />
                    <p className="text-xs text-gray-500">Map placeholder</p>
                    <p className="text-xs text-gray-600">Setif, Algeria</p>
                  </div>
                </div>
                <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a1f2e]/90 border border-white/10 text-xs text-gray-300">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  Setif
                </div>
                <div className="absolute bottom-0 inset-x-0 h-16 bg-linear-to-t from-[#030712]/90 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div {...fadeUp(0.1)}>
              <h2 className="text-2xl font-extrabold text-white mb-6">
                Send us a message
              </h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0e17] border border-white/10 text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0e17] border border-white/10 text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Phone Number <span className="text-gray-600 font-normal">(optional)</span></label>
                  <input
                    type="tel"
                    placeholder="+213 XXX XXX XXX"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0e17] border border-white/10 text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="Message subject"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0e17] border border-white/10 text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0e17] border border-white/10 text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-amber-500/40 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(255,255,255,0.15),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <motion.div {...fadeUp(0)} className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Ready to Start?
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Let us help you transform your legal work with the power of AI.
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-amber-600 rounded-xl font-bold transition-all hover:bg-white/90 hover:scale-[1.03]"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
