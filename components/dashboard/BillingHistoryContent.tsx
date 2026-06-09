"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CreditCard, Download, Eye } from 'lucide-react';
import { billingRecords } from './billingData';

const cardSurface = 'glass-dark border border-white/8 rounded-2xl overflow-hidden';

const actionBtnClass =
  'p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-amber-400 hover:border-amber-500/30 hover:bg-white/10 transition-colors';

export default function BillingHistoryContent() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Billing History</h1>

      <div className={cardSurface}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/8">
                {['Plan', 'Amount', 'Start Date', 'Expire Date', 'Status', 'Actions'].map((col) => (
                  <th
                    key={col}
                    className="px-5 py-3.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {billingRecords.map((record) => (
                <tr key={record.id} className="border-b border-white/5 last:border-0">
                  <td className="px-5 py-4 text-sm text-gray-200">{record.plan}</td>
                  <td className="px-5 py-4 text-sm text-gray-200">{record.amount}</td>
                  <td className="px-5 py-4 text-sm text-gray-400">{record.startDate}</td>
                  <td className="px-5 py-4 text-sm text-gray-400">{record.expireDate}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                      {record.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Payment details"
                        title="Payment details"
                        className={actionBtnClass}
                      >
                        <CreditCard className="w-4 h-4" />
                      </button>
                      <Link
                        href={`/${locale}/dashboard/billing/${record.id}`}
                        aria-label="View invoice"
                        title="View invoice"
                        className={actionBtnClass}
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        aria-label="Download invoice"
                        title="Download invoice"
                        className={actionBtnClass}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
