import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useTranslations } from 'next-intl';

export default function DocumentsPage() {
  const t = useTranslations('Dashboard');

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          {t('documents')}
        </h1>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
          <p className="text-gray-600 dark:text-gray-400">{t('documentsComingSoon')}</p>
        </div>
      </div>
    </DashboardLayout>
  );
}