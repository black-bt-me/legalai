"use client";

import { useState } from 'react';
import { X } from 'lucide-react';

const cardSurface = 'glass-dark border border-white/8 rounded-2xl overflow-hidden';

const ctaPrimary =
  'bg-amber-500 text-black font-semibold text-sm rounded-lg hover:bg-amber-400 transition-colors';

const ctaSecondary =
  'bg-white/5 border border-white/15 text-gray-200 font-semibold text-sm rounded-lg hover:bg-white/10 hover:border-amber-500/30 transition-colors';

export default function TeamMembersContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [memberEmail, setMemberEmail] = useState('');

  const handleInvite = () => {
    setMemberEmail('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">Team Members</h1>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`px-5 py-2.5 ${ctaSecondary}`}
        >
          Member Registration
        </button>
      </div>

      <div className={cardSurface}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px]">
            <thead>
              <tr className="bg-white/5 border-b border-white/8">
                {['Name', 'Email', 'Status', 'Usages', 'Actions'].map((col) => (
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
              <tr>
                <td colSpan={5} className="px-5 py-16 text-center text-sm text-gray-500">
                  No record found
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setIsModalOpen(false)}
          role="presentation"
        >
          <div
            className="glass-dark border border-white/10 rounded-2xl max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="member-invitation-title"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
              <h2 id="member-invitation-title" className="text-lg font-bold text-white">
                Member Invitation
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-gray-400 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <input
                  type="email"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  placeholder="Member Email"
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/30 transition-all"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Send a link to your member to join in your team
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleInvite}
                  className={`px-6 py-2.5 ${ctaPrimary}`}
                >
                  Invite Member
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={`px-6 py-2.5 ${ctaSecondary}`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
