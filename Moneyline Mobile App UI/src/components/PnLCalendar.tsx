import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface PnLCalendarProps {
  isDark: boolean;
  onBack: () => void;
}

const daysInMonth = 30;
const startDay = 5; // November starts on Friday (0 = Sunday)

const mockPnLData: { [key: number]: number } = {
  1: 45.50,
  3: -12.00,
  5: 78.25,
  8: 120.00,
  10: -5.50,
  12: 95.75,
  15: 42.00,
  17: -18.50,
  19: 156.00,
  22: 67.25,
  24: 88.50
};

// Mock plays data for each day
const mockPlaysData: { [key: number]: Array<{ game: string; type: string; pnl: number }> } = {
  1: [
    { game: 'Lakers vs Celtics', type: 'Player Prop Arb', pnl: 25.50 },
    { game: 'Warriors vs Nets', type: 'Spread Arb', pnl: 20.00 }
  ],
  3: [
    { game: 'Heat vs Bucks', type: 'Moneyline Arb', pnl: -12.00 }
  ],
  5: [
    { game: 'Suns vs Mavs', type: 'Total Arb', pnl: 45.25 },
    { game: 'Clippers vs Nuggets', type: 'Player Prop Arb', pnl: 33.00 }
  ],
  8: [
    { game: 'Knicks vs 76ers', type: 'Spread Arb', pnl: 65.00 },
    { game: 'Raptors vs Hawks', type: 'Moneyline Arb', pnl: 55.00 }
  ],
  10: [
    { game: 'Pacers vs Bulls', type: 'Total Arb', pnl: -5.50 }
  ],
  12: [
    { game: 'Spurs vs Thunder', type: 'Player Prop Arb', pnl: 50.75 },
    { game: 'Jazz vs Rockets', type: 'Spread Arb', pnl: 45.00 }
  ],
  15: [
    { game: 'Grizzlies vs Pelicans', type: 'Moneyline Arb', pnl: 42.00 }
  ],
  17: [
    { game: 'Kings vs Trail Blazers', type: 'Total Arb', pnl: -18.50 }
  ],
  19: [
    { game: 'Celtics vs Heat', type: 'Spread Arb', pnl: 88.00 },
    { game: 'Lakers vs Warriors', type: 'Player Prop Arb', pnl: 68.00 }
  ],
  22: [
    { game: 'Nets vs Knicks', type: 'Moneyline Arb', pnl: 35.25 },
    { game: 'Bucks vs 76ers', type: 'Total Arb', pnl: 32.00 }
  ],
  24: [
    { game: 'Nuggets vs Suns', type: 'Player Prop Arb', pnl: 52.50 },
    { game: 'Mavs vs Clippers', type: 'Spread Arb', pnl: 36.00 }
  ]
};

export default function PnLCalendar({ isDark, onBack }: PnLCalendarProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [currentMonth, setCurrentMonth] = useState(10); // 10 = November (0-indexed)
  const [currentYear, setCurrentYear] = useState(2025);
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];

  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
    setSelectedDay(null);
  };

  const renderCalendar = () => {
    const days = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < startDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="aspect-square" />
      );
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const pnl = mockPnLData[day];
      const hasData = pnl !== undefined;
      const isPositive = pnl && pnl > 0;
      
      days.push(
        <button
          key={day}
          onClick={() => hasData && setSelectedDay(day)}
          className="aspect-square flex flex-col items-center justify-center gap-0.5 transition-all active:opacity-60"
          style={{
            background: 'transparent'
          }}
        >
          <span style={{ 
            fontSize: '16px',
            color: hasData 
              ? (isDark ? '#FFFFFF' : '#000000')
              : (isDark ? '#48484A' : '#C6C6C8'),
            letterSpacing: '-0.3px'
          }}>
            {day}
          </span>
          {hasData && (
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: isPositive ? '#34C759' : '#FF3B30',
              marginTop: '2px'
            }} />
          )}
        </button>
      );
    }
    
    return days;
  };

  return (
    <div className="h-full flex flex-col" style={{ background: isDark ? '#1C1C1E' : '#FFFFFF' }}>
      {/* Header - Fixed */}
      <div className="flex-shrink-0 px-4 pt-14 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="tracking-tight" style={{ 
            fontSize: '34px',
            color: isDark ? '#F5F5F7' : '#000000',
            letterSpacing: '-0.5px'
          }}>
            {monthNames[currentMonth]}
          </h1>
          <div className="flex items-center gap-3">
            <button
              className="p-1.5 active:opacity-50 transition-opacity"
              onClick={handlePreviousMonth}
            >
              <ChevronLeft size={24} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={2} />
            </button>
            <span style={{
              fontSize: '17px',
              color: isDark ? '#8E8E93' : '#8E8E93',
              minWidth: '50px',
              textAlign: 'center'
            }}>
              {currentYear}
            </span>
            <button
              className="p-1.5 active:opacity-50 transition-opacity"
              onClick={handleNextMonth}
            >
              <ChevronRight size={24} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Total Month PnL */}
        <div
          className="rounded-2xl p-4 mb-4"
          style={{
            background: isDark ? '#2C2C2E' : '#F2F2F7',
          }}
        >
          <p style={{ 
            fontSize: '13px',
            color: '#8E8E93',
            marginBottom: '2px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Monthly Total
          </p>
          <p style={{ 
            fontSize: '28px',
            color: '#34C759',
            letterSpacing: '-0.5px'
          }}>
            +$657.25
          </p>
        </div>
      </div>

      {/* Calendar - Scrollable */}
      <div className="flex-1 px-4 pb-32 overflow-y-auto">
        {/* Days of week header */}
        <div className="grid grid-cols-7 mb-2">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center py-2">
              <span style={{ 
                fontSize: '11px',
                color: '#8E8E93',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {day}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {renderCalendar()}
        </div>
      </div>

      {/* Bottom Sheet for Selected Day */}
      {selectedDay && (
        <>
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/30 transition-opacity"
            onClick={() => setSelectedDay(null)}
            style={{
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)'
            }}
          />
          
          <div
            className="absolute bottom-0 left-0 right-0 rounded-t-[20px] transition-all overflow-hidden"
            style={{
              background: isDark ? '#2C2C2E' : '#FFFFFF',
              boxShadow: isDark 
                ? '0 -2px 40px rgba(0, 0, 0, 0.8)' 
                : '0 -2px 40px rgba(0, 0, 0, 0.15)',
              maxHeight: '65vh',
            }}
          >
            {/* Pull indicator */}
            <div className="flex justify-center pt-2 pb-3">
              <div style={{
                width: '36px',
                height: '5px',
                borderRadius: '100px',
                background: isDark ? '#48484A' : '#C6C6C8'
              }} />
            </div>

            <div className="overflow-y-auto" style={{ maxHeight: 'calc(65vh - 30px)', paddingBottom: '100px' }}>
              <div className="px-5 pb-4" style={{ 
                borderBottom: `0.5px solid ${isDark ? '#38383A' : '#E5E5EA'}`
              }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 style={{ 
                      fontSize: '20px',
                      color: isDark ? '#F5F5F7' : '#000000',
                      marginBottom: '4px',
                      letterSpacing: '-0.3px'
                    }}>
                      {monthNames[currentMonth]} {selectedDay}
                    </h3>
                    <p style={{ 
                      fontSize: '13px',
                      color: '#8E8E93',
                      marginBottom: '8px'
                    }}>
                      {currentYear}
                    </p>
                    <p style={{ 
                      fontSize: '34px',
                      color: mockPnLData[selectedDay] > 0 ? '#34C759' : '#FF3B30',
                      letterSpacing: '-1px'
                    }}>
                      {mockPnLData[selectedDay] > 0 ? '+' : ''}${mockPnLData[selectedDay].toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedDay(null)}
                    className="p-1.5 rounded-full active:opacity-50 transition-opacity"
                    style={{ 
                      background: isDark ? '#48484A' : '#E5E5EA'
                    }}
                  >
                    <X size={18} color={isDark ? '#F5F5F7' : '#000000'} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
              
              <div className="px-5 pt-5 pb-6">
                <div className="flex items-center justify-between mb-3">
                  <p style={{ 
                    fontSize: '13px',
                    color: '#8E8E93',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    Plays Taken
                  </p>
                  <span style={{
                    fontSize: '13px',
                    color: isDark ? '#F5F5F7' : '#000000',
                    background: isDark ? '#3A3A3C' : '#F2F2F7',
                    padding: '4px 10px',
                    borderRadius: '12px'
                  }}>
                    {mockPlaysData[selectedDay]?.length || 0}
                  </span>
                </div>
                
                <div className="space-y-2">
                  {mockPlaysData[selectedDay]?.map((play, index) => (
                    <div 
                      key={index}
                      className="rounded-xl p-4"
                      style={{
                        background: isDark ? '#3A3A3C' : '#F2F2F7',
                      }}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p style={{ 
                          fontSize: '15px',
                          color: isDark ? '#F5F5F7' : '#000000',
                          letterSpacing: '-0.2px'
                        }}>
                          {play.game}
                        </p>
                        <p style={{ 
                          fontSize: '17px',
                          color: play.pnl > 0 ? '#34C759' : '#FF3B30',
                          letterSpacing: '-0.3px'
                        }}>
                          {play.pnl > 0 ? '+' : ''}${play.pnl.toFixed(2)}
                        </p>
                      </div>
                      <p style={{ 
                        fontSize: '13px',
                        color: '#8E8E93'
                      }}>
                        {play.type}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}