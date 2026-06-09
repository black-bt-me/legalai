import { Metadata } from 'next';
import LoginForm from '@/components/auth/LoginForm';
import { useTranslations } from 'next-intl';

export const metadata: Metadata = {
  title: 'Login - LegalAI',
  description: 'Sign in to your LegalAI account',
};

export default function LoginPage() {
  return <LoginForm />;
}