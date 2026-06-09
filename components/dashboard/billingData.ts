export interface BillingRecord {
  id: string;
  plan: string;
  amount: string;
  amountNum: number;
  startDate: string;
  expireDate: string;
  status: 'Active' | 'Expired';
  code: string;
  billingCycle: string;
  gateway: string;
  renewable: string;
  customerName: string;
}

export const billingRecords: BillingRecord[] = [
  {
    id: '1',
    plan: 'Platinum Plan',
    amount: '$129',
    amountNum: 129,
    startDate: '20-01-2026',
    expireDate: '19-02-2026',
    status: 'Active',
    code: 'AVSBMF535T',
    billingCycle: 'Monthly',
    gateway: 'Stripe',
    renewable: 'Yes',
    customerName: 'Blaine Keller',
  },
];

export function getBillingRecord(id: string): BillingRecord | undefined {
  return billingRecords.find((r) => r.id === id);
}
