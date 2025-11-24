import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

interface NotificationsScreenProps {
  isDark: boolean;
  onBack: () => void;
}

const mockNotifications = [
  {
    id: '1',
    title: 'New High-Value Arb',
    description: '3.2% arbitrage opportunity found - NBA',
    timestamp: '2 min ago',
    read: false
  },
  {
    id: '2',
    title: 'Line Expiring Soon',
    description: 'Lakers vs Warriors line expires in 15 minutes',
    timestamp: '10 min ago',
    read: false
  },
  {
    id: '3',
    title: 'Weekly Summary',
    description: 'Your weekly profit: +$234.50',
    timestamp: '1 hour ago',
    read: true
  },
  {
    id: '4',
    title: 'New Referral',
    description: 'sportsfan88 signed up with your code!',
    timestamp: '3 hours ago',
    read: true
  },
  {
    id: '5',
    title: 'Subscription Reminder',
    description: 'Your subscription renews in 30 days',
    timestamp: 'Yesterday',
    read: true
  }
];

export default function NotificationsScreen({ isDark, onBack }: NotificationsScreenProps) {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [selectedNotification, setSelectedNotification] = useState<string | null>(null);

  const handleNotificationClick = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
    setSelectedNotification(id);
  };

  const selectedNotif = notifications.find(n => n.id === selectedNotification);

  return (
    <div className="h-full" style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}>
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
        
        <h1 className="tracking-tight" style={{ 
          fontSize: '34px',
          color: isDark ? '#F5F5F7' : '#000000'
        }}>
          Notifications
        </h1>
      </div>

      {/* Notifications List */}
      <div className="px-6 pb-24 space-y-2">
        {notifications.map((notification) => (
          <button
            key={notification.id}
            onClick={() => handleNotificationClick(notification.id)}
            className="w-full rounded-2xl p-4 text-left transition-all active:scale-[0.98]"
            style={{
              background: !notification.read 
                ? (isDark ? 'rgba(193, 255, 114, 0.08)' : 'rgba(193, 255, 114, 0.08)')
                : (isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.03)'),
              border: `1px solid ${
                !notification.read 
                  ? (isDark ? 'rgba(193, 255, 114, 0.2)' : 'rgba(193, 255, 114, 0.2)')
                  : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)')
              }`
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 style={{ 
                fontSize: '17px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                {notification.title}
                {!notification.read && (
                  <span
                    className="inline-block w-2 h-2 rounded-full ml-2"
                    style={{ background: '#C1FF72' }}
                  />
                )}
              </h3>
              <span style={{ 
                fontSize: '13px',
                color: isDark ? '#98989D' : '#8E8E93'
              }}>
                {notification.timestamp}
              </span>
            </div>
            <p style={{ 
              fontSize: '15px',
              color: isDark ? '#98989D' : '#8E8E93',
              lineHeight: '1.4'
            }}>
              {notification.description}
            </p>
          </button>
        ))}
      </div>

      {/* Full Notification Modal */}
      {selectedNotif && (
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
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 style={{ 
                fontSize: '22px',
                color: isDark ? '#F5F5F7' : '#000000',
                marginBottom: '4px'
              }}>
                {selectedNotif.title}
              </h3>
              <p style={{ 
                fontSize: '15px',
                color: isDark ? '#98989D' : '#8E8E93'
              }}>
                {selectedNotif.timestamp}
              </p>
            </div>
            <button
              onClick={() => setSelectedNotification(null)}
              className="p-2 rounded-full"
              style={{ 
                background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              }}
            >
              <span style={{ fontSize: '18px', color: isDark ? '#98989D' : '#8E8E93' }}>✕</span>
            </button>
          </div>
          
          <p style={{ 
            fontSize: '17px',
            color: isDark ? '#F5F5F7' : '#000000',
            lineHeight: '1.6'
          }}>
            {selectedNotif.description}
          </p>
        </div>
      )}
    </div>
  );
}