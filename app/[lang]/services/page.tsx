"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import {
  Brain, FileText, ScanEye, Video, Shield,
  ArrowRight, MessageSquare, FileCheck, Layers,
  Lock, Mail, Cloud, Wifi, Check
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

const services = [
  {
    id: "ai-chat",
    icon: MessageSquare,
    title: "Multi-Model AI Chat",
    desc: "An advanced legal chat system powered by a proprietary inter-modality model that offers multiple AI models and automatically selects the most suitable one.",
    bullets: ["Smart Model Routing", "Answer Quality Enhancement", "Sensitive Data Filtering"],
    imageSide: "left" as const,
  },
  {
    id: "legal-model",
    icon: FileCheck,
    title: "Legal AI Model",
    desc: "A proprietary legal AI model designed specifically for legal writing, drafting, and document creation.",
    bullets: ["Legal Text Analysis", "Document Drafting", "Extensive Knowledge Base"],
    imageSide: "right" as const,
  },
  {
    id: "document-analysis",
    icon: ScanEye,
    title: "Document and Image Analysis",
    desc: "Direct chat with legal documents and visual materials for quick and accurate understanding of complex files.",
    bullets: ["PDF and Word Analysis", "Image Processing", "Document Comparison"],
    imageSide: "left" as const,
  },
  {
    id: "visual-facts",
    icon: Video,
    title: "Visual Fact Reconstruction",
    desc: "Generate multimedia data and materials for law enforcement and civil procedures that reconstruct the sequence of events.",
    bullets: ["Event Simulation", "Scenario Testing", "Visual Evidence Presentation"],
    imageSide: "right" as const,
  },
  {
    id: "security",
    icon: Lock,
    title: "Digital Security and Privacy",
    desc: "LegalAI places utmost importance on data protection and information confidentiality, providing secure digital services including:",
    bullets: ["Encrypted Email", "VPN for Identity Protection and Tracking Prevention", "Encrypted Cloud Storage for Client and Sensitive Files"],
    imageSide: "left" as const,
  },
];

function ImagePlaceholder({ icon: Icon }: { icon: typeof Brain }) {
  return (
    <div className="relative rounded-2xl border border-white/[0.08] overflow-hidden bg-[#0b0f19] aspect-[16/10] flex items-center justify-center">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,white,transparent)]" />
      <div className="relative text-center px-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-3">
          <Icon className="w-8 h-8 text-amber-400/60" />
        </div>
        <p className="text-xs text-gray-500">Image placeholder</p>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-20 bg-linear-to-t from-[#030712]/80 to-transparent pointer-events-none" />
    </div>
  );
}

export default function ServicesPage() {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  return (
    <main className="min-h-screen bg-[#030712]">
      <Header />

      {/* ── Hero ── */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(245,158,11,0.08),transparent)]" />
        <div className="container mx-auto px-4 relative text-center">
          <motion.div {...fadeUp(0)}>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
              Discover a comprehensive range of AI-powered legal services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Services List ── */}
      <section className="pb-28">
        <div className="container mx-auto px-4 max-w-6xl space-y-28">
          {services.map((service, i) => {
            const isLeft = service.imageSide === "left";
            return (
              <div key={service.id} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                {/* Image */}
                <motion.div {...fadeUp(0.05)} className={isLeft ? "lg:order-1" : "lg:order-2"}>
                  <div className="relative">
                    <div className="absolute -inset-3 bg-amber-500/5 rounded-3xl blur-2xl pointer-events-none" />
                    <ImagePlaceholder icon={service.icon} />
                  </div>
                </motion.div>

                {/* Text */}
                <motion.div {...fadeUp(0.1)} className={isLeft ? "lg:order-2" : "lg:order-1"}>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-5">
                    <service.icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-3 text-sm text-gray-400">
                        <Check className="w-4 h-4 text-amber-500 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/${locale}/services/${service.id}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-colors group"
                  >
                    Discover More
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(255,255,255,0.15),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <motion.div {...fadeUp(0)} className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Ready to Start?
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Contact us today and discover how our services can transform your legal work.
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 rounded-xl font-bold transition-all hover:bg-white/90 hover:scale-[1.03]"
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
