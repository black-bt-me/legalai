import { Metadata } from 'next';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata: Metadata = {
  title: 'Register - LegalAI',
  description: 'Create your LegalAI account',
};

export default function RegisterPage() {
  return <RegisterForm />;
}