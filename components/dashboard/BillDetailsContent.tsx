"use client";

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getBillingRecord } from './billingData';

const cardSurface = 'glass-dark border border-white/8 rounded-2xl';

interface BillDetailsContentProps {
  billId: string;
  locale: string;
}

export default function BillDetailsContent({ billId, locale }: BillDetailsContentProps) {
  const bill = getBillingRecord(billId);

  if (!bill) {
    return (
      <div className="space-y-6">
        <Link
          href={`/${locale}/dashboard/billing`}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-amber-400 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Billing History
        </Link>
        <p className="text-gray-400">Invoice not found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/${locale}/dashboard/billing`}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-amber-400 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Billing History
      </Link>

      <h1 className="text-2xl font-bold text-white">Bill details</h1>

      <div className={`p-6 sm:p-8 ${cardSurface}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/8">
          <div>
            <p className="font-bold text-white">Legalia</p>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">
              City Hall Park Path, Azimpur
              <br />
              Web: http://legalai.vip
            </p>
          </div>
          <div>
            <p className="font-bold text-white">Bill To</p>
            <p className="text-sm text-gray-300 mt-2">{bill.customerName}</p>
          </div>
          <div className="md:text-right">
            <p className="font-bold text-white">Code: {bill.code}</p>
            <p className="text-sm text-gray-400 mt-2">
              Billing Date : {bill.startDate}
              <br />
              Next Billing Date : {bill.expireDate}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto py-6">
          <table className="w-full min-w-[520px]">
            <thead>
              <tr>
                {['PLAN', 'BILLING CYCLE', 'GATEWAY', 'RENEWABLE', 'TOTAL ($)'].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-200">{bill.plan}</td>
                <td className="px-4 py-3 text-sm text-gray-200">{bill.billingCycle}</td>
                <td className="px-4 py-3 text-sm text-gray-200">{bill.gateway}</td>
                <td className="px-4 py-3 text-sm text-gray-200">{bill.renewable}</td>
                <td className="px-4 py-3 text-sm text-gray-200">{bill.amountNum}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end pt-6 border-t border-white/8">
          <div className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Discount</span>
              <span>0</span>
            </div>
            <div className="flex justify-between font-bold text-white">
              <span>Grand Total</span>
              <span>{bill.amountNum}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Paid</span>
              <span>{bill.amountNum}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Due</span>
              <span>0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
