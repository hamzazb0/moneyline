import React, { useState, useEffect } from 'react';
import { Home, Calendar, Settings } from 'lucide-react';
import LoginScreen from './components/LoginScreen';
import SubscriptionCheck from './components/SubscriptionCheck';
import HomeScreen from './components/HomeScreen';
import ProfileScreen from './components/ProfileScreen';
import PnLCalendar from './components/PnLCalendar';
import ReferralDashboard from './components/ReferralDashboard';
import NotificationsScreen from './components/NotificationsScreen';
import SettingsScreen from './components/SettingsScreen';

export type Theme = 'light' | 'dark' | 'system';
export type Screen = 'login' | 'subscription' | 'home' | 'profile' | 'pnl' | 'referral' | 'notifications' | 'settings';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [activeTab, setActiveTab] = useState<'home' | 'pnl' | 'settings'>('home');
  const [theme, setTheme] = useState<Theme>('dark');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
    } else {
      setIsDark(theme === 'dark');
    }
  }, [theme]);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setHasSubscription(true); // For demo purposes
    setCurrentScreen('home');
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setHasSubscription(false);
    setCurrentScreen('login');
  };

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
    if (screen === 'home') setActiveTab('home');
    if (screen === 'pnl') setActiveTab('pnl');
    if (screen === 'settings') setActiveTab('settings');
  };

  const renderScreen = () => {
    if (!isLoggedIn) {
      return <LoginScreen onLogin={handleLogin} isDark={isDark} />;
    }

    if (!hasSubscription) {
      return <SubscriptionCheck isDark={isDark} />;
    }

    switch (currentScreen) {
      case 'home':
        return <HomeScreen isDark={isDark} onNavigate={navigateToScreen} />;
      case 'profile':
        return <ProfileScreen isDark={isDark} onNavigate={navigateToScreen} />;
      case 'pnl':
        return <PnLCalendar isDark={isDark} onBack={() => navigateToScreen('home')} />;
      case 'referral':
        return <ReferralDashboard isDark={isDark} onBack={() => navigateToScreen('profile')} />;
      case 'notifications':
        return <NotificationsScreen isDark={isDark} onBack={() => navigateToScreen('home')} />;
      case 'settings':
        return <SettingsScreen isDark={isDark} theme={theme} onThemeChange={setTheme} onLogout={handleLogout} onBack={() => navigateToScreen('home')} />;
      default:
        return <HomeScreen isDark={isDark} onNavigate={navigateToScreen} />;
    }
  };

  const showNavigation = isLoggedIn && hasSubscription && (currentScreen === 'home' || currentScreen === 'pnl' || currentScreen === 'settings');

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <div className="relative mx-auto max-w-[430px] h-screen overflow-hidden" style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}>
        <div className="h-full overflow-y-auto pb-24">
          {renderScreen()}
        </div>
        
        {showNavigation && (
          <div 
            className="fixed bottom-0 left-0 right-0 border-t" 
            style={{ 
              maxWidth: '430px',
              margin: '0 auto',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.15)',
              background: isDark ? 'rgba(28, 28, 30, 0.7)' : 'rgba(242, 242, 247, 0.7)',
              backdropFilter: 'blur(60px) saturate(200%)',
              WebkitBackdropFilter: 'blur(60px) saturate(200%)'
            }}
          >
            <div className="flex items-center justify-around px-8 pb-8 pt-3">
              <button
                onClick={() => navigateToScreen('home')}
                className="flex flex-col items-center gap-1 py-2 px-6 transition-colors"
                style={{ color: activeTab === 'home' ? '#C1FF72' : (isDark ? '#98989D' : '#8E8E93') }}
              >
                <Home size={28} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => navigateToScreen('pnl')}
                className="flex flex-col items-center gap-1 py-2 px-6 transition-colors"
                style={{ color: activeTab === 'pnl' ? '#C1FF72' : (isDark ? '#98989D' : '#8E8E93') }}
              >
                <Calendar size={28} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => navigateToScreen('settings')}
                className="flex flex-col items-center gap-1 py-2 px-6 transition-colors"
                style={{ color: activeTab === 'settings' ? '#C1FF72' : (isDark ? '#98989D' : '#8E8E93') }}
              >
                <Settings size={28} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;