import React from 'react';
import { Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Screen } from '../App';
import logoIcon from 'figma:asset/0a7ed46d2297f93568d1cc86911ff28fd9212ef.png';

interface ProfileScreenProps {
  isDark: boolean;
  onNavigate: (screen: Screen) => void;
}

export default function ProfileScreen({ isDark, onNavigate }: ProfileScreenProps) {
  return (
    <div className="h-full" style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}>
      {/* Header */}
      <div className="px-6 pt-16 pb-6">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="p-2 -ml-2 rounded-full transition-colors"
            style={{ 
              background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'
            }}
          >
            <ChevronLeft size={24} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={1.5} />
          </button>
          <h1 className="tracking-tight" style={{ 
            fontSize: '34px',
            color: isDark ? '#F5F5F7' : '#000000'
          }}>
            Profile
          </h1>
          <div style={{ width: '40px' }} /> {/* Spacer for centering */}
        </div>

        {/* Profile Info */}
        <div className="flex items-center gap-4 mb-8">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center p-3"
            style={{ background: '#C1FF72' }}
          >
            <img 
              src={logoIcon} 
              alt="Moneyline" 
              className="w-full h-full"
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div>
            <h2 style={{ 
              fontSize: '22px',
              color: isDark ? '#F5F5F7' : '#000000'
            }}>
              username#1234
            </h2>
            <p style={{ 
              fontSize: '15px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              Discord Member
            </p>
          </div>
        </div>

        {/* Membership Card */}
        <div
          className="rounded-3xl p-5 mb-8"
          style={{
            background: isDark ? 'rgba(193, 255, 114, 0.12)' : 'rgba(193, 255, 114, 0.12)',
            border: `1px solid ${isDark ? 'rgba(193, 255, 114, 0.25)' : 'rgba(193, 255, 114, 0.3)'}`
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <p style={{ 
                fontSize: '15px',
                color: isDark ? '#98989D' : '#8E8E93',
                marginBottom: '4px'
              }}>
                Membership
              </p>
              <p style={{ 
                fontSize: '20px',
                color: isDark ? '#C1FF72' : '#4A5E1F'
              }}>
                Premium
              </p>
            </div>
          </div>
          <p style={{ 
            fontSize: '15px',
            color: isDark ? '#98989D' : '#8E8E93'
          }}>
            Expires Dec 24, 2025
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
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
              $2,340
            </p>
            <p style={{ 
              fontSize: '13px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              Total Profit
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
              142
            </p>
            <p style={{ 
              fontSize: '13px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              Lines Taken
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
              24
            </p>
            <p style={{ 
              fontSize: '13px',
              color: isDark ? '#98989D' : '#8E8E93'
            }}>
              Days Active
            </p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-6 space-y-2 pb-24">
        <MenuButton
          icon={<Users size={22} strokeWidth={1.5} />}
          label="Referral Dashboard"
          isDark={isDark}
          onClick={() => onNavigate('referral')}
        />
      </div>
    </div>
  );
}

interface MenuButtonProps {
  icon: React.ReactNode;
  label: string;
  isDark: boolean;
  onClick: () => void;
}

function MenuButton({ icon, label, isDark, onClick }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl p-4 flex items-center justify-between transition-all active:scale-[0.98]"
      style={{
        background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)',
        border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
      }}
    >
      <div className="flex items-center gap-3">
        <div style={{ color: isDark ? '#F5F5F7' : '#000000' }}>
          {icon}
        </div>
        <span style={{ 
          fontSize: '17px',
          color: isDark ? '#F5F5F7' : '#000000'
        }}>
          {label}
        </span>
      </div>
      <ChevronRight size={20} color={isDark ? '#98989D' : '#8E8E93'} strokeWidth={1.5} />
    </button>
  );
}