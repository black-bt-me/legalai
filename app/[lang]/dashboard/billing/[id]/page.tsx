"use client";

import { useParams } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AccountLayout from '@/components/dashboard/AccountLayout';
import BillDetailsContent from '@/components/dashboard/BillDetailsContent';

export default function BillDetailsPage() {
  const params = useParams();
  const locale = (params.lang as string) || 'en';
  const billId = params.id as string;

  return (
    <DashboardLayout>
      <AccountLayout>
          <BillDetailsContent billId={billId} locale={locale} />
      </AccountLayout>
    </DashboardLayout>
  );
}
