"use client";

import { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import AccountLayout from '@/components/dashboard/AccountLayout';
import { useTranslations } from 'next-intl';
import { Camera, Check, AlertCircle, X, Eye, EyeOff } from 'lucide-react';

const ctaPrimary =
  'px-6 py-2.5 bg-amber-500 text-black font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors disabled:opacity-60';

const ctaSecondary =
  'px-6 py-2.5 bg-white/5 border border-white/15 text-gray-200 font-semibold text-sm rounded-lg hover:bg-white/10 hover:border-amber-500/30 transition-colors';

const inputClass =
  'w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/30 transition-all';

function ModalShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="glass-dark border border-white/10 rounded-2xl max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="profile-modal-title"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
          <h2 id="profile-modal-title" className="text-lg font-bold text-white">
            {title}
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
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  show,
  onToggle,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} pr-11`}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const t = useTranslations('Dashboard');
  const [formData, setFormData] = useState({
    email: 'user@techvill.net',
    name: 'Blaine Keller',
  });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    newPassword: '',
    repeat: '',
  });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [verifyEmail, setVerifyEmail] = useState(formData.email);
  const [passwordStatus, setPasswordStatus] = useState<'idle' | 'saving'>('idle');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async () => {
    setSaveStatus('saving');
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch {
      setSaveStatus('error');
    }
  };

  const openPasswordModal = () => {
    setPasswordForm({ current: '', newPassword: '', repeat: '' });
    setShowCurrent(false);
    setShowNew(false);
    setPasswordModalOpen(true);
  };

  const openEmailModal = () => {
    setVerifyEmail(formData.email);
    setEmailModalOpen(true);
  };

  const closePasswordModal = () => {
    setPasswordModalOpen(false);
    setPasswordStatus('idle');
  };

  const closeEmailModal = () => {
    setEmailModalOpen(false);
    setEmailStatus('idle');
  };

  const handlePasswordUpdate = async () => {
    setPasswordStatus('saving');
    await new Promise((resolve) => setTimeout(resolve, 1000));
    closePasswordModal();
  };

  const handleSendVerification = async () => {
    setEmailStatus('sending');
    await new Promise((resolve) => setTimeout(resolve, 1000));
    closeEmailModal();
  };

  return (
    <DashboardLayout>
      <AccountLayout>
          <div className="glass-dark border border-white/8 rounded-2xl p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white mb-6">Basic Details</h2>

            <div className="mb-8 pb-8 border-b border-white/8">
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
                    {profileImage ? (
                      <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      formData.name.charAt(0)
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-[#1a1a24] border border-white/10 rounded-full p-2 cursor-pointer hover:bg-white/10 transition-colors">
                    <Camera className="w-4 h-4 text-gray-300" />
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                </div>
                <button type="button" className="text-sm text-amber-400 hover:text-amber-300 font-medium">
                  Add Profile Picture
                </button>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled
                  className={`${inputClass} disabled:opacity-60 disabled:cursor-not-allowed`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <button
                type="button"
                onClick={openPasswordModal}
                className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-200 font-medium hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Change Password
              </button>
              <button
                type="button"
                onClick={openEmailModal}
                className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-200 font-medium hover:bg-white/10 hover:border-white/20 transition-all"
              >
                Change Email
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleUpdateProfile}
                disabled={saveStatus === 'saving'}
                className={`px-6 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                  saveStatus === 'saved'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-amber-500 hover:bg-amber-400 text-black disabled:opacity-75'
                }`}
              >
                {saveStatus === 'saving' && <span className="animate-spin">⟳</span>}
                {saveStatus === 'saved' && <Check className="w-4 h-4" />}
                {saveStatus === 'error' && <AlertCircle className="w-4 h-4" />}
                {saveStatus === 'idle' && 'Update Profile'}
                {saveStatus === 'saving' && 'Saving...'}
                {saveStatus === 'saved' && 'Saved!'}
                {saveStatus === 'error' && 'Error'}
              </button>
              {saveStatus === 'saved' && (
                <span className="text-sm text-emerald-400">Profile updated successfully</span>
              )}
            </div>
          </div>
        </AccountLayout>

      {passwordModalOpen && (
        <ModalShell title="Change Password" onClose={closePasswordModal}>
          <div className="space-y-4">
            <PasswordField
              label="Current Password"
              value={passwordForm.current}
              onChange={(v) => setPasswordForm((p) => ({ ...p, current: v }))}
              show={showCurrent}
              onToggle={() => setShowCurrent(!showCurrent)}
            />
            <PasswordField
              label="Enter New Password"
              value={passwordForm.newPassword}
              onChange={(v) => setPasswordForm((p) => ({ ...p, newPassword: v }))}
              show={showNew}
              onToggle={() => setShowNew(!showNew)}
            />
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Repeat Password</label>
              <input
                type="password"
                value={passwordForm.repeat}
                onChange={(e) => setPasswordForm((p) => ({ ...p, repeat: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handlePasswordUpdate}
                disabled={passwordStatus === 'saving'}
                className={ctaPrimary}
              >
                {passwordStatus === 'saving' ? 'Updating...' : 'Update'}
              </button>
              <button type="button" onClick={closePasswordModal} className={ctaSecondary}>
                Cancel
              </button>
            </div>
          </div>
        </ModalShell>
      )}

      {emailModalOpen && (
        <ModalShell title="Change Email" onClose={closeEmailModal}>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-300 mb-2">Verify existing email address</p>
              <input
                type="email"
                value={verifyEmail}
                onChange={(e) => setVerifyEmail(e.target.value)}
                className={inputClass}
              />
              <p className="text-xs text-gray-500 mt-2">
                You will receive a verification Link and Code to this email.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleSendVerification}
                disabled={emailStatus === 'sending'}
                className={ctaPrimary}
              >
                {emailStatus === 'sending' ? 'Sending...' : 'Send Verification Link and Code'}
              </button>
              <button type="button" onClick={closeEmailModal} className={ctaSecondary}>
                Cancel
              </button>
            </div>
          </div>
        </ModalShell>
      )}
    </DashboardLayout>
  );
}
