"use client";

import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { motion } from "framer-motion";
import {
  Mail, Lock, Shield, Smartphone, Eye, RefreshCw,
  CheckCircle2, Inbox, Send, Star,
  AlertCircle, Zap, Globe,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

const features = [
  { icon: Shield,      color: "text-emerald-400", bg: "bg-emerald-500/10", label: "End-to-End Encrypted",     desc: "All messages encrypted before leaving your device" },
  { icon: Globe,       color: "text-sky-400",     bg: "bg-sky-500/10",     label: "Secure Gmail Integration", desc: "OAuth 2.0 — we never store your password" },
  { icon: Smartphone,  color: "text-violet-400",  bg: "bg-violet-500/10",  label: "Cross-Device Access",      desc: "Seamlessly synced across all your devices" },
  { icon: Eye,         color: "text-amber-400",   bg: "bg-amber-500/10",   label: "Zero-Knowledge Privacy",   desc: "Your emails stay private — always" },
  { icon: Zap,         color: "text-rose-400",    bg: "bg-rose-500/10",    label: "Lightning Fast",           desc: "Optimized for speed with instant search" },
  { icon: RefreshCw,   color: "text-teal-400",    bg: "bg-teal-500/10",    label: "Auto-Sync",                desc: "Real-time inbox updates without refreshing" },
];

const steps = [
  { n: 1, title: "Connect Gmail",         desc: "Sign in with your Google account using secure OAuth 2.0. No passwords stored." },
  { n: 2, title: "Key Exchange",          desc: "Your device generates a unique encryption key pair. The private key never leaves your device." },
  { n: 3, title: "Send & Receive Securely", desc: "Compose and read emails fully encrypted — readable only by you and intended recipients." },
];

const previewMails = [
  { from: "Court Clerk",    subject: "Case #2024-1183 — Hearing Schedule", time: "10:41 AM", unread: true },
  { from: "Ahmad Benali",   subject: "Re: NDA Draft v3 — Your review needed", time: "Yesterday", unread: true },
  { from: "Legal Archive",  subject: "Document upload confirmation", time: "Mon", unread: false },
];

export default function EncryptedEmailPage() {
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => { setConnecting(false); setConnected(true); }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 min-h-screen bg-[#0a0a0f]">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-900/30">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">Encrypted Email</h1>
              <p className="text-sm text-gray-500">Privacy-first legal communication — end-to-end encrypted Gmail client</p>
            </div>
          </div>
        </motion.div>

        {!connected ? (
          /* ── Not connected ── */
          <div className="grid lg:grid-cols-2 gap-6 items-start">

            {/* Sign-in card */}
            <motion.div {...fadeUp(0.05)}>
              <div className="glass-dark border border-white/8 rounded-2xl overflow-hidden">

                {/* Card top glow strip */}
                <div className="h-1 w-full bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500" />

                <div className="p-8 flex flex-col items-center text-center">
                  {/* Logo */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl shadow-emerald-900/40">
                      <Mail className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#0d0d14] border-2 border-emerald-500 flex items-center justify-center">
                      <Lock className="w-3 h-3 text-emerald-400" />
                    </div>
                  </div>

                  <h2 className="text-xl font-extrabold text-white mb-1">Your Secure Email Client</h2>
                  <p className="text-sm text-gray-500 mb-8 max-w-xs">
                    Connect your Gmail account to send and receive end-to-end encrypted legal communications.
                  </p>

                  {/* Google sign-in button */}
                  <button
                    onClick={handleConnect}
                    disabled={connecting}
                    className="w-full max-w-sm flex items-center justify-center gap-3 py-3.5 px-6 bg-white hover:bg-gray-50 text-gray-800 font-semibold text-sm rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {connecting ? (
                      <RefreshCw className="w-4 h-4 animate-spin text-gray-500" />
                    ) : (
                      /* Google G logo */
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    )}
                    {connecting ? "Connecting…" : "Sign in with Google"}
                  </button>

                  <p className="text-[11px] text-gray-600 mt-4 max-w-xs leading-relaxed">
                    Click to authenticate with your Gmail account and access your emails securely.
                    We use OAuth 2.0 — your password is never shared.
                  </p>
                </div>

                {/* Feature pills */}
                <div className="grid grid-cols-2 gap-3 px-6 pb-6">
                  {[
                    { icon: CheckCircle2, color: "text-emerald-400", label: "Modern, responsive design" },
                    { icon: Shield,       color: "text-sky-400",     label: "Secure Gmail integration" },
                    { icon: Smartphone,   color: "text-violet-400",  label: "Mobile-optimised interface" },
                    { icon: Eye,          color: "text-amber-400",   label: "Dark mode support" },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center gap-2 p-2.5 bg-white/3 border border-white/6 rounded-xl">
                      <f.icon className={`w-3.5 h-3.5 shrink-0 ${f.color}`} />
                      <span className="text-[11px] text-gray-400 font-medium">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Features + how it works */}
            <div className="space-y-5">

              {/* How it works */}
              <motion.div {...fadeUp(0.1)} className="glass-dark border border-white/8 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  How It Works
                </h3>
                <div className="space-y-5">
                  {steps.map((s, i) => (
                    <div key={s.n} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-7 h-7 rounded-full bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 text-[11px] font-extrabold text-white">
                          {s.n}
                        </div>
                        {i < steps.length - 1 && <div className="w-px flex-1 bg-white/8 mt-2" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-sm font-semibold text-white mb-0.5">{s.title}</p>
                        <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Feature grid */}
              <motion.div {...fadeUp(0.15)} className="glass-dark border border-white/8 rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-5">Everything You Need</h3>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((f) => (
                    <div key={f.label} className="flex items-start gap-3 p-3 bg-white/3 border border-white/6 rounded-xl hover:border-white/10 transition-all">
                      <div className={`w-7 h-7 rounded-lg ${f.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                        <f.icon className={`w-3.5 h-3.5 ${f.color}`} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white leading-tight">{f.label}</p>
                        <p className="text-[10px] text-gray-600 mt-0.5 leading-tight">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

        ) : (
          /* ── Connected inbox preview ── */
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="glass-dark border border-white/8 rounded-2xl overflow-hidden">

              {/* Toolbar */}
              <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/8 bg-white/2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs text-gray-400 font-medium">Connected · Gmail</span>
                </div>
                <div className="flex-1" />
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/15 transition-all">
                  <Send className="w-3.5 h-3.5" />
                  Compose
                </button>
                <button className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Sidebar + mail list layout */}
              <div className="flex">
                {/* Mini sidebar */}
                <div className="hidden sm:flex flex-col w-40 border-r border-white/8 p-3 gap-1">
                  {[
                    { icon: Inbox, label: "Inbox",  count: 2 },
                    { icon: Send,  label: "Sent",   count: 0 },
                    { icon: Star,  label: "Starred", count: 1 },
                  ].map((item, i) => (
                    <button
                      key={item.label}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        i === 0 ? "bg-emerald-500/10 text-emerald-400" : "text-gray-500 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <item.icon className="w-3.5 h-3.5" />
                        {item.label}
                      </span>
                      {item.count > 0 && (
                        <span className="text-[10px] bg-emerald-500 text-black font-bold px-1.5 rounded-full">{item.count}</span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Mail list */}
                <div className="flex-1 divide-y divide-white/5">
                  {previewMails.map((mail) => (
                    <div
                      key={mail.subject}
                      className={`flex items-start gap-4 px-5 py-4 hover:bg-white/3 transition-all cursor-pointer group ${mail.unread ? "bg-white/2" : ""}`}
                    >
                      <div className="w-8 h-8 rounded-full bg-linear-to-br from-emerald-600 to-teal-700 flex items-center justify-center shrink-0 text-xs font-bold text-white mt-0.5">
                        {mail.from.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-sm font-${mail.unread ? "bold" : "medium"} ${mail.unread ? "text-white" : "text-gray-400"} truncate`}>
                            {mail.from}
                          </span>
                          <Lock className="w-3 h-3 text-emerald-500 shrink-0" aria-label="Encrypted" />
                        </div>
                        <p className={`text-xs truncate ${mail.unread ? "text-gray-300" : "text-gray-500"}`}>{mail.subject}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-[10px] text-gray-600">{mail.time}</span>
                        {mail.unread && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
                      </div>
                    </div>
                  ))}

                  <div className="flex items-center gap-2 px-5 py-4 text-gray-600">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span className="text-xs">Connect your real Gmail account to see your actual inbox</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reconnect / disconnect */}
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => setConnected(false)}
                className="text-xs text-gray-600 hover:text-rose-400 transition-colors"
              >
                Disconnect account
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </DashboardLayout>
  );
}
