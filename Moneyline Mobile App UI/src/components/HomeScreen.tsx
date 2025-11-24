import React, { useState, useRef } from 'react';
import { Bell, User } from 'lucide-react';
import LineCard from './LineCard';
import { Screen } from '../App';
import logoIcon from 'figma:asset/0a7ed46d2297f93568d1cc86911ff28fd9212ef.png';

interface HomeScreenProps {
  isDark: boolean;
  onNavigate: (screen: Screen) => void;
}

const mockLines = [
  {
    id: '1',
    sport: 'NBA',
    league: 'National Basketball Association',
    arbPercentage: 2.4,
    startTime: 'Today at 7:30 PM',
    leg1: {
      book: 'DraftKings',
      line: 'LeBron James Over 26.5 Points',
      odds: '+105'
    },
    leg2: {
      book: 'FanDuel',
      line: 'LeBron James Under 26.5 Points',
      odds: '-102'
    }
  },
  {
    id: '2',
    sport: 'NFL',
    league: 'National Football League',
    arbPercentage: 1.8,
    startTime: 'Today at 8:15 PM',
    leg1: {
      book: 'Caesars',
      line: 'Chiefs -3.5',
      odds: '-108'
    },
    leg2: {
      book: 'BetRivers',
      line: 'Eagles +3.5',
      odds: '+102'
    }
  },
  {
    id: '3',
    sport: 'NHL',
    league: 'National Hockey League',
    arbPercentage: 3.1,
    startTime: 'Tomorrow at 7:00 PM',
    leg1: {
      book: 'FanDuel',
      line: 'Bruins vs Maple Leafs Over 6.5',
      odds: '+115'
    },
    leg2: {
      book: 'PointsBet',
      line: 'Bruins vs Maple Leafs Under 6.5',
      odds: '-110'
    }
  },
  {
    id: '4',
    sport: 'NBA',
    league: 'National Basketball Association',
    arbPercentage: 2.7,
    startTime: 'Tomorrow at 8:00 PM',
    leg1: {
      book: 'DraftKings',
      line: 'Celtics +5.5',
      odds: '+110'
    },
    leg2: {
      book: 'BetMGM',
      line: 'Heat -5.5',
      odds: '-105'
    }
  },
  {
    id: '5',
    sport: 'MLB',
    league: 'Major League Baseball',
    arbPercentage: 1.5,
    startTime: 'Nov 25 at 7:10 PM',
    leg1: {
      book: 'FanDuel',
      line: 'Yankees ML',
      odds: '+142'
    },
    leg2: {
      book: 'DraftKings',
      line: 'Red Sox ML',
      odds: '-135'
    }
  }
];

export default function HomeScreen({ isDark, onNavigate }: HomeScreenProps) {
  const [bankroll, setBankroll] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const [pullDistance, setPullDistance] = useState(0);

  const bankrollValue = parseFloat(bankroll) || 0;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollY(e.currentTarget.scrollTop);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (scrollRef.current && scrollRef.current.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (scrollRef.current && scrollRef.current.scrollTop === 0 && !isRefreshing) {
      const currentY = e.touches[0].clientY;
      const distance = Math.max(0, currentY - startY.current);
      setPullDistance(Math.min(distance, 80));
    }
  };

  const handleTouchEnd = () => {
    if (pullDistance > 60) {
      setIsRefreshing(true);
      setTimeout(() => {
        setIsRefreshing(false);
        setPullDistance(0);
      }, 1500);
    } else {
      setPullDistance(0);
    }
  };

  const headerScale = Math.max(0.85, 1 - scrollY / 500);
  const headerOpacity = Math.max(0, 1 - scrollY / 200);

  return (
    <div className="h-full relative" style={{ background: isDark ? '#1C1C1E' : '#F2F2F7' }}>
      {/* Subtle dotted background pattern */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, ${isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.015)'} 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
          opacity: 0.5
        }}
      />

      <div 
        ref={scrollRef}
        className="h-full overflow-y-auto"
        onScroll={handleScroll}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: `translateY(${pullDistance}px)`,
          transition: isRefreshing || pullDistance === 0 ? 'transform 0.3s ease' : 'none'
        }}
      >
        {/* Pull to refresh indicator */}
        {(pullDistance > 0 || isRefreshing) && (
          <div 
            className="flex justify-center items-center"
            style={{
              height: '60px',
              marginTop: '-60px',
              paddingTop: '10px'
            }}
          >
            <div
              className="rounded-full flex items-center justify-center p-1"
              style={{
                width: '36px',
                height: '36px',
                background: '#C1FF72',
                animation: isRefreshing ? 'spin 1s linear infinite' : 'none',
                opacity: Math.min(pullDistance / 60, 1)
              }}
            >
              <img 
                src={logoIcon} 
                alt="Moneyline" 
                style={{ 
                  width: '22px', 
                  height: '22px',
                  objectFit: 'contain'
                }}
              />
            </div>
          </div>
        )}

        {/* Header */}
        <div className="px-6 pt-16 pb-2">
          <div 
            className="flex items-center justify-between mb-3"
            style={{
              transform: `scale(${headerScale})`,
              transformOrigin: 'left center',
              transition: 'transform 0.2s ease',
              opacity: headerOpacity
            }}
          >
            <h1 className="tracking-tight" style={{ 
              fontSize: '34px',
              color: isDark ? '#F5F5F7' : '#000000'
            }}>
              Lines
            </h1>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('profile')}
                className="p-2 rounded-full transition-colors"
                style={{ 
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'
                }}
              >
                <User size={22} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => onNavigate('notifications')}
                className="p-2 rounded-full transition-colors"
                style={{ 
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'
                }}
              >
                <Bell size={22} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Status bar */}
          <div 
            className="mb-4"
            style={{
              opacity: Math.max(0.3, 1 - scrollY / 150)
            }}
          >
            <p style={{ 
              fontSize: '13px',
              color: isDark ? '#98989D' : '#8E8E93',
              letterSpacing: '0.2px'
            }}>
              Today • 18 lines • Avg ARB: 2.4%
            </p>
          </div>
        </div>

        {/* Bankroll Input */}
        <div className="px-6 pb-4">
          <div
            className="rounded-2xl p-4"
            style={{
              background: isDark ? '#2C2C2E' : 'rgba(0, 0, 0, 0.02)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.06)'}`
            }}
          >
            <label style={{ 
              fontSize: '13px',
              color: isDark ? '#98989D' : '#8E8E93',
              display: 'block',
              marginBottom: '8px'
            }}>
              Bankroll per Arb
            </label>
            <div className="flex items-center gap-2">
              <span style={{ 
                fontSize: '20px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                $
              </span>
              <input
                type="number"
                value={bankroll}
                onChange={(e) => setBankroll(e.target.value)}
                placeholder="0"
                className="flex-1 bg-transparent outline-none"
                style={{
                  fontSize: '20px',
                  color: isDark ? '#F5F5F7' : '#000000'
                }}
              />
            </div>
          </div>
        </div>

        {/* Lines Feed */}
        <div className="px-6 pb-24 space-y-4">
          {mockLines.map((line) => (
            <LineCard key={line.id} line={line} isDark={isDark} bankroll={bankrollValue} />
          ))}
        </div>
      </div>
    </div>
  );
}