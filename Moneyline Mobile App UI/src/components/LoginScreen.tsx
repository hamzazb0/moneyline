import React from 'react';
import logoImage from 'figma:asset/c6e98b3e9ccb9822cab1b8d7c7d404b3d52ebdb6.png';
import discordLogo from 'figma:asset/7f430db97c164cc2ab2be9f5cb0738a66bb65083.png';

interface LoginScreenProps {
  onLogin: () => void;
  isDark: boolean;
}

export default function LoginScreen({ onLogin, isDark }: LoginScreenProps) {
  return (
    <div 
      className="h-full flex flex-col items-center justify-center px-8" 
      style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}
    >
      <div className="flex flex-col items-center gap-12 w-full max-w-sm">
        <div className="flex flex-col items-center gap-4">
          <img 
            src={logoImage} 
            alt="Moneyline" 
            className="w-56"
            style={{ objectFit: 'contain' }}
          />
        </div>

        <div className="flex flex-col items-center gap-8 w-full">
          <button
            onClick={onLogin}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95"
            style={{ 
              background: '#5865F2',
              boxShadow: isDark 
                ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
                : '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          >
            <img 
              src={discordLogo} 
              alt="Discord" 
              className="w-6 h-6"
              style={{ objectFit: 'contain' }}
            />
            <span style={{ color: '#FFFFFF', fontSize: '17px' }}>Login with Discord</span>
          </button>
          
          <p className="text-center px-4" style={{ 
            fontSize: '15px',
            color: isDark ? '#98989D' : '#8E8E93',
            lineHeight: '1.5'
          }}>
            Access your membership and view live lines
          </p>
        </div>
      </div>
    </div>
  );
}