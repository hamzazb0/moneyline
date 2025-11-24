import React from 'react';
import { ExternalLink } from 'lucide-react';
import logoIcon from 'figma:asset/0a7ed46d2297f93568d1cc86911ff28fd9212ef.png';

interface SubscriptionCheckProps {
  isDark: boolean;
}

export default function SubscriptionCheck({ isDark }: SubscriptionCheckProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center px-8" style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}>
      <div className="flex flex-col items-center gap-12 w-full max-w-sm">
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ 
            background: isDark ? 'rgba(193, 255, 114, 0.15)' : 'rgba(193, 255, 114, 0.1)',
            border: `1px solid ${isDark ? 'rgba(193, 255, 114, 0.3)' : 'rgba(193, 255, 114, 0.3)'}`
          }}>
            <span style={{ fontSize: '32px' }}>🔒</span>
          </div>
          <h1 className="tracking-tight text-center" style={{ 
            fontSize: '28px',
            color: isDark ? '#F5F5F7' : '#000000',
            fontFamily: 'Codec Pro'
          }}>
            No Active Subscription
          </h1>
          <p className="text-center px-4" style={{ 
            fontSize: '17px',
            color: isDark ? '#98989D' : '#8E8E93',
            lineHeight: '1.5',
            fontFamily: 'Codec Pro'
          }}>
            Purchase a subscription through Discord to gain access
          </p>
        </div>

        <button
          className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
          style={{ background: '#C1FF72' }}
        >
          <ExternalLink size={20} color="#000000" strokeWidth={1.5} />
          <span style={{ color: '#000000', fontSize: '17px' }}>Open Discord</span>
        </button>
      </div>
    </div>
  );
}