"use client";

import { useState } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';

type UsageMetric =
  | { name: string; used: number; limit: number }
  | { name: string; resolution: string };

interface PricingPlan {
  id: string;
  name: string;
  price: number;
  cycle: string;
  isCurrent: boolean;
  features: string[];
  allFeatures: string[];
  button: { label: string; action: string };
}

const usageMetrics: UsageMetric[] = [
  { name: 'Word', used: 7491, limit: 200000 },
  { name: 'Image', used: 0, limit: 1000 },
  { name: 'Minute', used: 0, limit: 0 },
  { name: 'Character', used: 0, limit: 500000 },
  { name: 'Max Image Resolution', resolution: '1024x1024' },
  { name: 'Video', used: 0, limit: 30 },
  { name: 'Page', used: 0, limit: 30 },
  { name: 'Chatbot', used: 0, limit: 30 },
  { name: 'Voice Clone', used: 0, limit: 30 },
];

const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    price: 19.99,
    cycle: '/Monthly',
    isCurrent: false,
    features: [
      'Word limit: 50000',
      'Image limit: 200',
      'Minute limit: 1000',
      'Character limit: 200000',
      'Max Image Resolution: 256x256',
    ],
    allFeatures: [
      'Word limit: 50000',
      'Image limit: 200',
      'Minute limit: 1000',
      'Character limit: 200000',
      'Max Image Resolution: 256x256',
      'Email support',
      'Basic templates',
    ],
    button: { label: 'Downgrade', action: 'downgrade' },
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: 49.99,
    cycle: '/Monthly',
    isCurrent: false,
    features: [
      'Word limit: 100000',
      'Image limit: 500',
      'Minute limit: 5000',
      'Character limit: 400000',
      'Max Image Resolution: 512x512',
    ],
    allFeatures: [
      'Word limit: 100000',
      'Image limit: 500',
      'Minute limit: 5000',
      'Character limit: 400000',
      'Max Image Resolution: 512x512',
      'Priority email support',
      'Advanced templates',
      'Custom integrations',
    ],
    button: { label: 'Downgrade', action: 'downgrade' },
  },
  {
    id: 'platinum',
    name: 'Platinum Plan',
    price: 129,
    cycle: '/Monthly',
    isCurrent: true,
    features: [
      'Word limit: 200000',
      'Image limit: 1000',
      'Minute limit: 10000',
      'Character limit: 500000',
      'Max Image Resolution: 1024x1024',
    ],
    allFeatures: [
      'Word limit: 200000',
      'Image limit: 1000',
      'Max Image Resolution: 1024x1024',
      'Legalia Bot (ChatGPT-like chatbot)',
      '100+ AI Templates',
      '25+ Languages',
      'Landing Page Generator',
      '1-Click WordPress Export',
      'Zapier Integration',
    ],
    button: { label: 'Renew', action: 'renew' },
  },
];

const cardSurface = 'glass-dark border border-white/8 rounded-2xl';

const ctaPrimary =
  'bg-amber-500 text-black font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors';

const ctaSecondary =
  'bg-white/5 border border-white/15 text-gray-200 font-semibold text-sm rounded-lg hover:bg-white/10 hover:border-amber-500/30 transition-colors';

function UsageMetricRow({ metric }: { metric: UsageMetric }) {
  if ('resolution' in metric) {
    return (
      <div className="py-2">
        <p className="text-sm font-semibold text-gray-200">{metric.name}</p>
        <p className="text-xs text-gray-500 mt-1.5">
          Max Image Resolution : {metric.resolution}
        </p>
      </div>
    );
  }

  const isMinuteZero = metric.name === 'Minute' && metric.limit === 0;
  const percentage = isMinuteZero
    ? 100
    : metric.limit > 0
      ? Math.round((metric.used / metric.limit) * 100)
      : 0;
  const barWidth = isMinuteZero ? 100 : percentage;
  const usageLabel = metric.name === 'Chatbot' ? 'Chatbot Used' : 'Credit Used';

  return (
    <div className="space-y-1.5 py-2">
      <p className="text-sm font-semibold text-gray-200">{metric.name}</p>
      <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-linear-to-r from-amber-400 to-orange-500 transition-all duration-300"
          style={{ width: `${barWidth}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          {usageLabel}: {metric.used}/{metric.limit}
        </span>
        <span className="font-medium">{percentage}%</span>
      </div>
    </div>
  );
}

function PricingCard({
  plan,
  onViewDetails,
  onRenew,
}: {
  plan: PricingPlan;
  onViewDetails: (plan: PricingPlan) => void;
  onRenew?: (plan: PricingPlan) => void;
}) {
  return (
    <div className={`relative flex flex-col h-full p-6 ${cardSurface}`}>
      {plan.isCurrent && (
        <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-semibold">
          Current Plan
        </span>
      )}

      <h3 className="text-center text-lg font-bold text-white mb-4">{plan.name}</h3>
      <div className="text-center mb-6">
        <span className="text-4xl font-bold text-amber-400">${plan.price}</span>
        <span className="text-sm text-gray-500 ml-1">{plan.cycle}</span>
      </div>

      <ul className="space-y-3 flex-1 mb-4">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
            <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            {feature}
          </li>
        ))}
      </ul>

      {plan.allFeatures.length > plan.features.length && (
        <button
          type="button"
          onClick={() => onViewDetails(plan)}
          className="text-sm text-amber-400/80 underline mb-4 text-left hover:text-amber-400"
        >
          Show All
        </button>
      )}

      <button
        type="button"
        onClick={() => plan.isCurrent && plan.button.action === 'renew' && onRenew?.(plan)}
        className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all ${
          plan.isCurrent
            ? ctaPrimary
            : 'bg-white/10 border border-white/15 text-gray-200 hover:bg-white/15 hover:border-white/25'
        }`}
      >
        {plan.button.label}
      </button>
    </div>
  );
}

function PlanDetailsModal({
  isOpen,
  plan,
  onClose,
}: {
  isOpen: boolean;
  plan: PricingPlan | null;
  onClose: () => void;
}) {
  if (!isOpen || !plan) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="glass-dark border border-white/10 rounded-2xl max-w-lg w-full shadow-2xl flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="plan-details-title"
      >
        <div className="flex items-center justify-between px-6 py-4 shrink-0 border-b border-white/8">
          <h2 id="plan-details-title" className="text-lg font-bold text-white">
            Plan Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pb-6 flex flex-col min-h-0 flex-1">
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-5 shrink-0 mt-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Plan</p>
                <p className="font-bold text-lg text-amber-400">{plan.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Amount</p>
                <p className="font-bold text-lg text-white">
                  ${plan.price} {plan.cycle}
                </p>
              </div>
            </div>
          </div>

          <ul className="space-y-3 mt-5 overflow-y-auto flex-1 pr-1 min-h-0">
            {plan.allFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5 stroke-[3]" />
                {feature}
              </li>
            ))}
          </ul>

          <button type="button" className={`mt-5 self-start px-8 py-2.5 ${ctaPrimary}`}>
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SubscriptionsPageContent() {
  const [currentView, setCurrentView] = useState<'status' | 'plans'>('status');
  const [planDetailsModal, setPlanDetailsModal] = useState<{ isOpen: boolean; plan: PricingPlan | null }>({
    isOpen: false,
    plan: null,
  });

  const currentPlan = pricingPlans.find((p) => p.isCurrent) ?? pricingPlans[2];

  if (currentView === 'plans') {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setCurrentView('status')}
          className="flex items-center gap-2 text-gray-400 hover:text-amber-400 font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Subscription Plans
        </button>

        <div className={`p-6 ${cardSurface}`}>
          <h1 className="text-2xl font-bold text-white">Subscription Plans</h1>
          <p className="text-white font-semibold mt-4">
            Plans that suits your needs and budget.
          </p>
          <p className="text-sm text-gray-400 mt-2 max-w-2xl">
            We have plans for everyone, whether you are a solo marketer or a large agency. 100% secured payment and no hidden fees.
          </p>
          <button
            type="button"
            className="mt-4 px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-sm font-semibold transition-colors"
          >
            Monthly
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              onViewDetails={(p) => setPlanDetailsModal({ isOpen: true, plan: p })}
              onRenew={(p) => setPlanDetailsModal({ isOpen: true, plan: p })}
            />
          ))}
        </div>

        <PlanDetailsModal
          isOpen={planDetailsModal.isOpen}
          plan={planDetailsModal.plan}
          onClose={() => setPlanDetailsModal({ isOpen: false, plan: null })}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Subscription</h1>
        <hr className="mt-4 border-white/8" />
      </div>

      {/* Two-card layout: usage (left) + CTA (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left card — current plan & usage */}
        <div className={`lg:col-span-2 p-6 ${cardSurface}`}>
          <p className="text-sm text-gray-300 mb-5">
            Current Plan:{' '}
            <span className="font-bold text-amber-400">{currentPlan.name}</span>{' '}
            <span className="text-gray-500">(Active)</span>
          </p>
          <div>
            {usageMetrics.map((metric, idx) => (
              <UsageMetricRow key={idx} metric={metric} />
            ))}
          </div>
        </div>

        {/* Right card — upgrade CTA */}
        <div className={`p-6 flex flex-col min-h-[280px] ${cardSurface}`}>
          <h3 className="font-bold text-white text-[15px] leading-snug">
            Running out of credits too soon?
          </h3>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
            Upgrade to our more featured plan for more credits and benefits.
          </p>
          <div className="mt-auto pt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPlanDetailsModal({ isOpen: true, plan: currentPlan })}
              className={`px-5 py-2.5 ${ctaPrimary}`}
            >
              Renew Plan
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('plans')}
              className={`px-5 py-2.5 ${ctaSecondary}`}
            >
              All Plan
            </button>
          </div>
        </div>
      </div>

      {/* Billing and payment */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Billing and Payment</h2>
        <div className={`p-6 ${cardSurface}`}>
          <div className="flex items-start justify-between pb-6 border-b border-white/8">
            <div>
              <h3 className="font-semibold text-white">Blaine Keller</h3>
              <p className="text-sm text-gray-400 mt-1">user@techvill.net</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white font-bold text-sm">
              BK
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            <div>
              <p className="text-xs text-gray-500">Billing Price</p>
              <p className="text-lg font-bold text-white mt-1">${currentPlan.price}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Billing Cycle</p>
              <p className="text-lg font-bold text-white mt-1">Monthly</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Payment Status</p>
              <p className="text-lg font-bold text-emerald-400 mt-1">Paid</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Next Billing Date</p>
              <p className="text-lg font-bold text-white mt-1">19-02-2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* Unsubscribe */}
      <div>
        <h2 className="text-lg font-bold text-white mb-3">Unsubscribe</h2>
        <p className="text-sm text-gray-400 mb-4 max-w-3xl leading-relaxed">
          Cancelling your subscription will not cause you to lose your current existing credits and plan benefits. But you can subscribe again anytime and get to keep all your saved documents and history.
        </p>
        <button
          type="button"
          className="px-6 py-2.5 bg-white/5 border border-white/15 text-gray-200 rounded-xl font-medium hover:bg-white/10 hover:border-white/25 transition-all"
        >
          Cancel Subscription
        </button>
      </div>

      <PlanDetailsModal
        isOpen={planDetailsModal.isOpen}
        plan={planDetailsModal.plan}
        onClose={() => setPlanDetailsModal({ isOpen: false, plan: null })}
      />
    </div>
  );
}
