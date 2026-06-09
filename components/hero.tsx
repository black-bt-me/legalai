"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Building2, Globe, GraduationCap, Scale, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const t = useTranslations('HomePage');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';
  const words = t.raw('heroWords') as string[];


  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % words.length;
      const fullText = words[i];
      setText(isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );
      setTypingSpeed(isDeleting ? 30 : 150);
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, words]);

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex items-center bg-[#030712]">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://media.githubusercontent.com/media/Mehdy-AB/legalia/b96e330c50dc2bb7eb5129f3a656e8ae6068f86f/public/images/home.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Dark overlay to keep text readable */}
      <div className="absolute inset-0 bg-[#030712]/70" />

      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-20" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(245,158,11,0.18),transparent)]" />

      {/* Glowing orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none animate-glow-pulse" />

      {/* Content */}
      <div className="relative z-10 w-full py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-500/30 text-amber-400 text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              AI-Powered Legal Intelligence
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 leading-[1.05] tracking-tight"
            >
              {t('heroTitle')}
              <br className="hidden md:block" />
              <span className="gradient-text text-glow-amber inline-block min-h-[1.1em]">
                {text}
                <span className="animate-pulse opacity-80">|</span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl"
            >
              {t('heroDescription')}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-20"
            >
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black rounded-xl font-bold transition-all duration-300 glow-amber hover:scale-[1.03] text-lg group"
              >
                {t('startNow')}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center justify-center px-8 py-4 glass border border-white/10 hover:border-amber-500/40 text-white rounded-xl font-bold hover:bg-white/5 transition-all duration-300 text-lg"
              >
                Explore Services
              </Link>
            </motion.div>

            {/* Trusted By */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="border-t border-white/10 pt-10"
            >
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-6">
                {t('trustedBy')}
              </p>
              <div className="flex flex-wrap items-center gap-8 sm:gap-12">
                {[
                  { icon: Globe, name: 'GlobalLaw' },
                  { icon: Scale, name: 'JusticeNet' },
                  { icon: Building2, name: 'CorpLegis' },
                  { icon: GraduationCap, name: 'EduLegal' },
                ].map(({ icon: Icon, name }) => (
                  <div key={name} className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors font-bold text-sm sm:text-base">
                    <Icon className="w-5 h-5" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />
    </section>
  );
}