"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, ArrowRight } from "lucide-react";
import { DashboardPageHeader } from "./DashboardPageHeader";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: "easeOut" as const },
});

type Currency = "USD" | "EUR" | "DZD";
type Billing = "monthly" | "yearly";

const plans = [
  {
    id: "advanced",
    name: "Advanced",
    desc: "For large firms and organizations",
    prices: { USD: 90, EUR: 82, DZD: 9000 },
    features: [
      "500 credits / month",
      "120 requests / day",
      "All Features Unlimited*",
      "Unlimited Legal Chat",
      "Unlimited Document Analysis",
      "Unlimited Visual Facts",
      "Unlimited Encrypted Email",
      "Unlimited VPN",
      "Unlimited AI Detector",
    ],
    securityAddon: { USD: 27, EUR: 25, DZD: 2700 },
    highlight: false,
    ctaClass: "bg-amber-500 hover:bg-amber-400 text-black",
  },
  {
    id: "professional",
    name: "Professional",
    desc: "For lawyers and small firms",
    prices: { USD: 45, EUR: 41, DZD: 4500 },
    features: [
      "200 credits / month",
      "40 requests / day",
      "Unlimited Legal Chat",
      "Unlimited Document Analysis",
      "Unlimited Visual Facts",
      "Unlimited Encrypted Email",
      "Unlimited VPN",
    ],
    securityAddon: { USD: 15, EUR: 14, DZD: 1500 },
    highlight: true,
    badge: "Most Popular",
    ctaClass: "bg-blue-600 hover:bg-blue-500 text-white",
  },
  {
    id: "starter",
    name: "Starter",
    desc: "For individuals and beginners",
    prices: { USD: 15, EUR: 14, DZD: 1500 },
    features: [
      "50 credits / month",
      "10 requests / day",
      "Legal Chat (limited)",
      "Document Analysis (limited)",
      "No File Analysis",
    ],
    securityAddon: null,
    highlight: false,
    muted: true,
    ctaClass: "bg-white/10 hover:bg-white/15 text-gray-300 border border-white/15",
  },
];

const extraCredits = [
  { credits: 50, prices: { USD: 10, EUR: 9, DZD: 1000 } },
  { credits: 100, prices: { USD: 18, EUR: 16, DZD: 1800 } },
  { credits: 300, prices: { USD: 45, EUR: 41, DZD: 4500 } },
];

function formatPrice(amount: number, currency: Currency) {
  if (currency === "DZD") return `${amount.toLocaleString()} د.ج`;
  if (currency === "EUR") return `€${amount}`;
  return `$${amount}`;
}

export default function DashboardPricingContent() {
  const [currency, setCurrency] = useState<Currency>("DZD");
  const [billing, setBilling] = useState<Billing>("monthly");
  const [security, setSecurity] = useState<Record<string, boolean>>({});

  const billingMultiplier = billing === "yearly" ? 0.8 : 1;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <DashboardPageHeader title="Pricing Plans" />

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-8 space-y-8 pb-10">
      <motion.div {...fadeUp(0.05)} className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-4">
          <Zap className="w-3 h-3" /> Pricing Plans
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
          Flexible pricing plans for <span className="gradient-text">everyone</span>
        </h2>
        <p className="text-sm text-gray-400">
          Choose the plan that suits your needs. Save 20% on yearly billing.
        </p>
      </motion.div>

      <motion.div {...fadeUp(0.08)} className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl glass-dark border border-white/10">
          {(["USD", "EUR", "DZD"] as Currency[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currency === c
                  ? "bg-amber-500 text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 glass-dark border border-white/10 rounded-xl px-4 py-2">
          <span className={`text-sm ${billing === "monthly" ? "text-white" : "text-gray-500"}`}>
            Monthly
          </span>
          <button
            type="button"
            onClick={() => setBilling((b) => (b === "monthly" ? "yearly" : "monthly"))}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              billing === "yearly" ? "bg-amber-500" : "bg-white/20"
            }`}
            aria-label="Toggle yearly billing"
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                billing === "yearly" ? "left-6" : "left-1"
              }`}
            />
          </button>
          <span className={`text-sm ${billing === "yearly" ? "text-white" : "text-gray-500"}`}>
            Yearly <span className="text-amber-400">(-20%)</span>
          </span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
        {plans.map((plan, i) => {
          const price = Math.round(plan.prices[currency] * billingMultiplier);
          return (
            <motion.div
              key={plan.id}
              {...fadeUp(0.12 + i * 0.06)}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className={`relative flex flex-col rounded-2xl p-6 sm:p-8 ${
                plan.highlight
                  ? "glass-dark border-2 border-blue-500/60 shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                  : "glass-dark border border-white/8 hover:border-amber-500/25"
              } transition-colors duration-300`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-bold rounded-full whitespace-nowrap">
                  {plan.badge}
                </span>
              )}
              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  {plan.name}
                </p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    {formatPrice(price, currency)}
                  </span>
                  <span className="text-sm text-gray-500 mb-1">/ month</span>
                </div>
                <p className="text-sm text-gray-500">{plan.desc}</p>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        plan.highlight ? "text-blue-400" : plan.muted ? "text-gray-600" : "text-amber-400"
                      }`}
                    />
                    <span className={plan.muted && f.startsWith("No") ? "text-gray-600" : "text-gray-400"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              {plan.securityAddon && (
                <label className="flex items-start gap-3 mb-6 p-3 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:border-amber-500/20 transition-colors">
                  <input
                    type="checkbox"
                    checked={!!security[plan.id]}
                    onChange={(e) =>
                      setSecurity((s) => ({ ...s, [plan.id]: e.target.checked }))
                    }
                    className="mt-1 accent-amber-500"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-200">Add Security Package</p>
                    <p className="text-xs text-gray-500">Encrypted email, VPN, Cloud storage</p>
                    <p className="text-xs text-amber-400 mt-1">
                      +{formatPrice(Math.round(plan.securityAddon[currency] * billingMultiplier), currency)} / month
                    </p>
                  </div>
                </label>
              )}
              <button
                type="button"
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${plan.ctaClass}`}
              >
                Subscribe Now <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        {...fadeUp(0.35)}
        className="glass-dark border border-white/8 rounded-2xl p-6 sm:p-8 max-w-6xl mx-auto"
      >
        <h2 className="text-lg font-bold text-amber-400 mb-6">+ Buy Extra Credits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {extraCredits.map((pack) => (
            <button
              key={pack.credits}
              type="button"
              className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/30 hover:bg-white/8 transition-all text-left group"
            >
              <p className="text-white font-bold text-lg">{pack.credits} credits</p>
              <p className="text-amber-400 font-semibold mt-1 group-hover:text-amber-300">
                {formatPrice(pack.prices[currency], currency)}
              </p>
            </button>
          ))}
        </div>
      </motion.div>
      </div>
    </div>
  );
}
