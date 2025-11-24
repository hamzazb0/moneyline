import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { Theme } from '../App';

interface SettingsScreenProps {
  isDark: boolean;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onLogout: () => void;
  onBack: () => void;
}

export default function SettingsScreen({ isDark, theme, onThemeChange, onLogout, onBack }: SettingsScreenProps) {
  const [newLineAlerts, setNewLineAlerts] = useState(true);
  const [expiringLineAlerts, setExpiringLineAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showSportsbookPicker, setShowSportsbookPicker] = useState(false);
  const [showTimezonePicker, setShowTimezonePicker] = useState(false);
  const [preferredSportsbook, setPreferredSportsbook] = useState('DraftKings');
  const [timezone, setTimezone] = useState('EST');
  const [minimumArb, setMinimumArb] = useState('1.0');

  const sportsbooks = ['DraftKings', 'FanDuel', 'BetMGM', 'Caesars', 'BetRivers', 'PointsBet'];
  const timezones = ['EST', 'CST', 'MST', 'PST', 'AKST', 'HST'];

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
          Settings
        </h1>
      </div>

      <div className="px-6 space-y-8">
        {/* Notifications Section */}
        <div>
          <h2 className="mb-3" style={{ 
            fontSize: '20px',
            color: isDark ? '#F5F5F7' : '#000000'
          }}>
            Notifications
          </h2>
          <div
            className="rounded-3xl overflow-hidden"
            style={{
              background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
            }}
          >
            <ToggleSetting
              label="New line alerts"
              checked={newLineAlerts}
              onChange={setNewLineAlerts}
              isDark={isDark}
            />
            <Divider isDark={isDark} />
            <ToggleSetting
              label="Expiring line alerts"
              checked={expiringLineAlerts}
              onChange={setExpiringLineAlerts}
              isDark={isDark}
            />
            <Divider isDark={isDark} />
            <ToggleSetting
              label="Weekly summary"
              checked={weeklySummary}
              onChange={setWeeklySummary}
              isDark={isDark}
            />
          </div>
        </div>

        {/* Preferences Section */}
        <div>
          <h2 className="mb-3" style={{ 
            fontSize: '20px',
            color: isDark ? '#F5F5F7' : '#000000'
          }}>
            Preferences
          </h2>
          <div
            className="rounded-3xl overflow-hidden"
            style={{
              background: isDark ? '#2C2C2E' : '#FFFFFF',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`,
              boxShadow: isDark ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.04)'
            }}
          >
            <button
              onClick={() => setShowThemePicker(!showThemePicker)}
              className="w-full px-5 py-4 flex items-center justify-between transition-colors active:opacity-60"
            >
              <span style={{ 
                fontSize: '17px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                Theme
              </span>
              <div className="flex items-center gap-2">
                <span style={{ 
                  fontSize: '17px',
                  color: isDark ? '#98989D' : '#8E8E93'
                }}>
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </span>
                <ChevronRight size={20} color={isDark ? '#98989D' : '#8E8E93'} strokeWidth={1.5} />
              </div>
            </button>
            <Divider isDark={isDark} />
            <div className="px-5 py-4 flex items-center justify-between">
              <span style={{ 
                fontSize: '17px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                Minimum Arb %
              </span>
              <input
                type="text"
                value={minimumArb}
                onChange={(e) => setMinimumArb(e.target.value)}
                className="w-16 text-right px-2 py-1 rounded-lg outline-none"
                style={{
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                  fontSize: '17px',
                  color: isDark ? '#F5F5F7' : '#000000',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)'}`
                }}
              />
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="w-full rounded-3xl p-5 flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
          style={{
            background: isDark ? 'rgba(255, 59, 48, 0.1)' : 'rgba(255, 59, 48, 0.1)',
            border: `1px solid ${isDark ? 'rgba(255, 59, 48, 0.2)' : 'rgba(255, 59, 48, 0.3)'}`
          }}
        >
          <LogOut size={20} color="#FF3B30" strokeWidth={1.5} />
          <span style={{ 
            fontSize: '17px',
            color: '#FF3B30'
          }}>
            Log Out
          </span>
        </button>
      </div>

      {/* Theme Picker Modal */}
      {showThemePicker && (
        <div
          className="absolute bottom-0 left-0 right-0 rounded-t-3xl p-6 transition-all"
          style={{
            background: isDark ? '#1C1C1E' : '#F2F2F7',
            borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
            boxShadow: isDark ? '0 -4px 20px rgba(0, 0, 0, 0.5)' : '0 -4px 20px rgba(0, 0, 0, 0.1)'
          }}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 style={{ 
              fontSize: '22px',
              color: isDark ? '#F5F5F7' : '#000000'
            }}>
              Select Theme
            </h3>
            <button
              onClick={() => setShowThemePicker(false)}
              className="p-2 rounded-full"
              style={{ 
                background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              }}
            >
              <span style={{ fontSize: '18px', color: isDark ? '#98989D' : '#8E8E93' }}>✕</span>
            </button>
          </div>
          
          <div className="space-y-2">
            {(['light', 'dark', 'system'] as Theme[]).map((t) => (
              <button
                key={t}
                onClick={() => {
                  onThemeChange(t);
                  setShowThemePicker(false);
                }}
                className="w-full px-5 py-4 rounded-2xl flex items-center justify-between transition-all active:scale-[0.98]"
                style={{
                  background: theme === t 
                    ? (isDark ? 'rgba(193, 255, 114, 0.12)' : 'rgba(193, 255, 114, 0.15)')
                    : (isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'),
                  border: theme === t
                    ? `1px solid ${isDark ? 'rgba(193, 255, 114, 0.3)' : 'rgba(193, 255, 114, 0.4)'}`
                    : `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`
                }}
              >
                <span style={{ 
                  fontSize: '17px',
                  color: theme === t ? (isDark ? '#C1FF72' : '#4A5E1F') : (isDark ? '#F5F5F7' : '#000000')
                }}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
                {theme === t && (
                  <span style={{ fontSize: '18px' }}>✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sportsbook Picker Modal */}
      {showSportsbookPicker && (
        <div
          className="absolute bottom-0 left-0 right-0 rounded-t-3xl p-6 transition-all"
          style={{
            background: isDark ? '#1C1C1E' : '#F2F2F7',
            borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
            boxShadow: isDark ? '0 -4px 20px rgba(0, 0, 0, 0.5)' : '0 -4px 20px rgba(0, 0, 0, 0.1)',
            maxHeight: '70vh',
            overflowY: 'auto'
          }}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 style={{ 
              fontSize: '22px',
              color: isDark ? '#F5F5F7' : '#000000'
            }}>
              Select Sportsbook
            </h3>
            <button
              onClick={() => setShowSportsbookPicker(false)}
              className="p-2 rounded-full"
              style={{ 
                background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              }}
            >
              <span style={{ fontSize: '18px', color: isDark ? '#98989D' : '#8E8E93' }}>✕</span>
            </button>
          </div>
          
          <div className="space-y-2">
            {sportsbooks.map((book) => (
              <button
                key={book}
                onClick={() => {
                  setPreferredSportsbook(book);
                  setShowSportsbookPicker(false);
                }}
                className="w-full px-5 py-4 rounded-2xl flex items-center justify-between transition-all active:scale-[0.98]"
                style={{
                  background: preferredSportsbook === book 
                    ? (isDark ? 'rgba(193, 255, 114, 0.12)' : 'rgba(193, 255, 114, 0.15)')
                    : (isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'),
                  border: preferredSportsbook === book
                    ? `1px solid ${isDark ? 'rgba(193, 255, 114, 0.3)' : 'rgba(193, 255, 114, 0.4)'}`
                    : `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`
                }}
              >
                <span style={{ 
                  fontSize: '17px',
                  color: preferredSportsbook === book ? (isDark ? '#C1FF72' : '#4A5E1F') : (isDark ? '#F5F5F7' : '#000000')
                }}>
                  {book}
                </span>
                {preferredSportsbook === book && (
                  <span style={{ fontSize: '18px' }}>✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Timezone Picker Modal */}
      {showTimezonePicker && (
        <div
          className="absolute bottom-0 left-0 right-0 rounded-t-3xl p-6 transition-all"
          style={{
            background: isDark ? '#1C1C1E' : '#F2F2F7',
            borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
            boxShadow: isDark ? '0 -4px 20px rgba(0, 0, 0, 0.5)' : '0 -4px 20px rgba(0, 0, 0, 0.1)',
            maxHeight: '70vh',
            overflowY: 'auto'
          }}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 style={{ 
              fontSize: '22px',
              color: isDark ? '#F5F5F7' : '#000000'
            }}>
              Select Timezone
            </h3>
            <button
              onClick={() => setShowTimezonePicker(false)}
              className="p-2 rounded-full"
              style={{ 
                background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              }}
            >
              <span style={{ fontSize: '18px', color: isDark ? '#98989D' : '#8E8E93' }}>✕</span>
            </button>
          </div>
          
          <div className="space-y-2">
            {timezones.map((tz) => (
              <button
                key={tz}
                onClick={() => {
                  setTimezone(tz);
                  setShowTimezonePicker(false);
                }}
                className="w-full px-5 py-4 rounded-2xl flex items-center justify-between transition-all active:scale-[0.98]"
                style={{
                  background: timezone === tz 
                    ? (isDark ? 'rgba(193, 255, 114, 0.12)' : 'rgba(193, 255, 114, 0.15)')
                    : (isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'),
                  border: timezone === tz
                    ? `1px solid ${isDark ? 'rgba(193, 255, 114, 0.3)' : 'rgba(193, 255, 114, 0.4)'}`
                    : `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'}`
                }}
              >
                <span style={{ 
                  fontSize: '17px',
                  color: timezone === tz ? (isDark ? '#C1FF72' : '#4A5E1F') : (isDark ? '#F5F5F7' : '#000000')
                }}>
                  {tz}
                </span>
                {timezone === tz && (
                  <span style={{ fontSize: '18px' }}>✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface ToggleSettingProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  isDark: boolean;
}

function ToggleSetting({ label, checked, onChange, isDark }: ToggleSettingProps) {
  return (
    <div className="px-5 py-4 flex items-center justify-between">
      <span style={{ 
        fontSize: '17px',
        color: isDark ? '#F5F5F7' : '#000000'
      }}>
        {label}
      </span>
      <button
        onClick={() => onChange(!checked)}
        className="relative w-12 h-7 rounded-full transition-all"
        style={{
          background: checked ? '#C1FF72' : (isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)')
        }}
      >
        <div
          className="absolute top-1 w-5 h-5 rounded-full transition-all"
          style={{
            left: checked ? '26px' : '4px',
            background: checked ? '#000000' : '#FFFFFF',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
          }}
        />
      </button>
    </div>
  );
}

function Divider({ isDark }: { isDark: boolean }) {
  return (
    <div
      className="mx-5"
      style={{
        height: '1px',
        background: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'
      }}
    />
  );
}