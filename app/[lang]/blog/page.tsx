"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import { motion } from "framer-motion";
import {
  ArrowLeft, Send, Calendar, User
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay },
});

const articles = [
  {
    id: "future-of-ai-legal",
    title: "The Future of AI in the Legal Field",
    excerpt: "How artificial intelligence is changing the way lawyers and legal professionals work, and what opportunities and challenges lie ahead in this fast-paced digital age.",
    date: "January 1, 2025",
    author: "LegalAI Team",
    tag: "AI & Law",
  },
  {
    id: "data-protection-legal",
    title: "The Importance of Data Protection in Legal Work",
    excerpt: "A comprehensive guide to protecting sensitive legal data in the age of cyber attacks, and how to ensure your office complies with international standards.",
    date: "December 28, 2024",
    author: "Information Security",
    tag: "Security",
  },
  {
    id: "improve-legal-research",
    title: "How to Improve Legal Research Efficiency",
    excerpt: "Tips and techniques to speed up legal research and analysis using modern tools, reducing effort and increasing result accuracy.",
    date: "December 15, 2024",
    author: "Sara Mahmoud",
    tag: "Research",
  },
];

function ArticleCard({ article, index }: { article: typeof articles[0]; index: number }) {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] || "en";

  return (
    <motion.div {...fadeUp(0.05 + index * 0.1)} className="group">
      <Link href={`/${locale}/blog/${article.id}`} className="block">
        {/* Image placeholder */}
        <div className="relative rounded-2xl border border-white/8 overflow-hidden bg-[#0b0f19] aspect-[16/10] mb-5">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white,transparent)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-gray-500">Image placeholder</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-16 bg-linear-to-t from-[#030712]/90 to-transparent pointer-events-none" />
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {article.date}
          </span>
          <span className="w-0.5 h-0.5 rounded-full bg-gray-600" />
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {article.author}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors leading-snug">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3">
          {article.excerpt}
        </p>

        {/* Read More */}
        <span className="inline-flex items-center gap-1 text-sm text-amber-400 font-medium group-hover:gap-2 transition-all">
          Read More
          <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
        </span>
      </Link>
    </motion.div>
  );
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#030712]">
      <Header />

      {/* ── Hero ── */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(245,158,11,0.08),transparent)]" />
        <div className="container mx-auto px-4 relative text-center">
          <motion.div {...fadeUp(0)}>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-5">
              Blog
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
              Latest articles and insights on legal technology and AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Articles ── */}
      <section className="pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <ArticleCard key={article.id} article={article} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Coming Soon ── */}
      <section className="pb-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            {...fadeUp(0)}
            className="rounded-2xl border border-white/8 bg-[#0a0e17] p-10 text-center"
          >
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Coming Soon
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-lg mx-auto">
              We are working on creating valuable content and adding specialized articles in the field of legal technology and artificial intelligence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(255,255,255,0.15),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <motion.div {...fadeUp(0)} className="max-w-lg mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Subscribe to Newsletter
            </h2>
            <p className="text-white/80 leading-relaxed mb-8">
              Get the latest updates and articles directly in your email.
            </p>
            <form className="flex items-center gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-xl bg-black/30 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-white/40 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#1a1f2e] text-white font-bold text-sm hover:bg-[#252b3d] transition-colors flex items-center gap-2"
              >
                Subscribe
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
