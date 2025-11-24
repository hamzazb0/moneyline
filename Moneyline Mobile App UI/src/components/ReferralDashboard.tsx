import React, { useState } from 'react';
import { ChevronLeft, Copy, Check } from 'lucide-react';

interface ReferralDashboardProps {
  isDark: boolean;
  onBack: () => void;
}

const mockReferrals = [
  { id: '1', username: 'player123', status: 'Monthly Active', reward: 5 },
  { id: '2', username: 'betmaster99', status: 'Monthly Active', reward: 5 },
  { id: '3', username: 'arbking', status: 'Pending', reward: 0 },
  { id: '4', username: 'sportsfan88', status: 'Monthly Active', reward: 5 },
  { id: '5', username: 'newbie456', status: 'Pending', reward: 0 }
];

export default function ReferralDashboard({ isDark, onBack }: ReferralDashboardProps) {
  const [copied, setCopied] = useState(false);
  const referralCode = 'MONEYLINE-XJ9K2';

  const handleCopy = async () => {
    try {
      // Try to use clipboard API
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback: create a temporary textarea
      const textarea = document.createElement('textarea');
      textarea.value = referralCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (e) {
        console.error('Failed to copy:', e);
      }
      document.body.removeChild(textarea);
    }
  };

  const activeReferrals = mockReferrals.filter(r => r.status === 'Monthly Active').length;
  const pendingReferrals = mockReferrals.filter(r => r.status === 'Pending').length;
  const totalReward = mockReferrals.reduce((sum, r) => sum + r.reward, 0);

  return (
    <div className="h-full overflow-y-auto pb-24" style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}>
      {/* Header */}
      <div className="px-6 pt-16 pb-4">
        <button
          onClick={onBack}
          className="mb-4 p-2 rounded-full transition-colors"
          style={{ 
            background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'
          }}
        >
          <ChevronLeft size={24} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={1.5} />
        </button>
        
        <h1 className="tracking-tight mb-6" style={{ 
          fontSize: '34px',
          color: isDark ? '#F5F5F7' : '#000000'
        }}>
          Referrals
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div
            className="rounded-2xl p-4 text-center"
            style={{
              background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
            }}
          >
            <p style={{ 
              fontSize: '22px',
              color: '#C1FF72',
              marginBottom: '4px'
            }}>
              {activeReferrals}
            </p>
            <p style={{ 
              fontSize: '12px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              Active
            </p>
          </div>
          <div
            className="rounded-2xl p-4 text-center"
            style={{
              background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
            }}
          >
            <p style={{ 
              fontSize: '22px',
              color: isDark ? '#F5F5F7' : '#000000',
              marginBottom: '4px'
            }}>
              {pendingReferrals}
            </p>
            <p style={{ 
              fontSize: '12px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              Pending
            </p>
          </div>
          <div
            className="rounded-2xl p-4 text-center"
            style={{
              background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
            }}
          >
            <p style={{ 
              fontSize: '22px',
              color: isDark ? '#F5F5F7' : '#000000',
              marginBottom: '4px'
            }}>
              {totalReward}
            </p>
            <p style={{ 
              fontSize: '12px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              MLP
            </p>
          </div>
        </div>
      </div>

      {/* Referrals List */}
      <div className="px-6">
        <h2 className="mb-4" style={{ 
          fontSize: '20px',
          color: isDark ? '#F5F5F7' : '#000000'
        }}>
          Your Referrals
        </h2>
        
        <div className="space-y-3">
          {mockReferrals.map((referral) => (
            <div
              key={referral.id}
              className="rounded-2xl p-4 flex items-center justify-between"
              style={{
                background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)',
                border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ 
                    background: isDark ? 'rgba(193, 255, 114, 0.15)' : 'rgba(193, 255, 114, 0.15)'
                  }}
                >
                  <span style={{ fontSize: '18px' }}>👤</span>
                </div>
                <div>
                  <p style={{ 
                    fontSize: '17px',
                    color: isDark ? '#F5F5F7' : '#000000',
                    marginBottom: '2px'
                  }}>
                    {referral.username}
                  </p>
                  <p style={{ 
                    fontSize: '14px',
                    color: referral.status === 'Monthly Active' ? '#34C759' : (isDark ? '#98989D' : '#8E8E93')
                  }}>
                    {referral.status}
                  </p>
                </div>
              </div>
              {referral.reward > 0 && (
                <div
                  className="px-3 py-1 rounded-full"
                  style={{
                    background: isDark ? 'rgba(193, 255, 114, 0.15)' : 'rgba(193, 255, 114, 0.15)',
                    fontSize: '14px',
                    color: isDark ? '#C1FF72' : '#4A5E1F'
                  }}
                >
                  +{referral.reward} MLP
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}