"use client";

const cardSurface = 'glass-dark border border-white/8 rounded-2xl';

const ctaPrimary =
  'bg-amber-500 text-black font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors';

export default function CreditPageContent() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Credit</h1>

      <div className={`p-8 sm:p-10 ${cardSurface}`}>
        <h2 className="text-lg font-bold text-white">You do not have any credit</h2>
        <p className="text-sm text-gray-400 mt-2 max-w-xl leading-relaxed">
          You can enhance your experience and gain access to our complete range of services by acquiring credit.
        </p>
        <button type="button" className={`mt-6 px-6 py-2.5 ${ctaPrimary}`}>
          All Credit
        </button>
      </div>
    </div>
  );
}
