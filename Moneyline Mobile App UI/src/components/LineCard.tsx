import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

interface Line {
  id: string;
  sport: string;
  league: string;
  arbPercentage: number;
  startTime: string;
  leg1: {
    book: string;
    line: string;
    odds: string;
  };
  leg2: {
    book: string;
    line: string;
    odds: string;
  };
}

interface LineCardProps {
  line: Line;
  isDark: boolean;
  bankroll: number;
}

// Convert American odds to decimal
function americanToDecimal(odds: string): number {
  const numOdds = parseInt(odds);
  if (numOdds > 0) {
    return (numOdds / 100) + 1;
  } else {
    return (100 / Math.abs(numOdds)) + 1;
  }
}

// Calculate bet amounts for arbitrage
function calculateBetAmounts(bankroll: number, odds1: string, odds2: string) {
  const decimal1 = americanToDecimal(odds1);
  const decimal2 = americanToDecimal(odds2);
  
  const bet1 = bankroll / (1 + (decimal1 / decimal2));
  const bet2 = bankroll / (1 + (decimal2 / decimal1));
  
  return {
    bet1: Math.round(bet1 * 100) / 100,
    bet2: Math.round(bet2 * 100) / 100
  };
}

export default function LineCard({ line, isDark, bankroll }: LineCardProps) {
  const [showBetModal, setShowBetModal] = useState(false);
  const [betSize, setBetSize] = useState('');
  const [taken, setTaken] = useState(false);

  const betAmounts = bankroll > 0 ? calculateBetAmounts(bankroll, line.leg1.odds, line.leg2.odds) : null;

  const handleTakeLine = () => {
    if (betSize) {
      setTaken(true);
      setShowBetModal(false);
      setBetSize('');
    }
  };

  return (
    <>
      <div
        className="rounded-3xl p-5 transition-all"
        style={{
          background: isDark ? '#2C2C2E' : '#FFFFFF',
          border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)'}`,
          boxShadow: isDark ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.04)'
        }}
      >
        <div className="flex flex-col gap-4">
          {/* Sport Label & Arb % */}
          <div className="flex items-start justify-between">
            <div
              className="px-3 py-1 rounded-full"
              style={{
                background: isDark ? 'rgba(193, 255, 114, 0.15)' : 'rgba(193, 255, 114, 0.15)',
                fontSize: '12px',
                color: isDark ? '#C1FF72' : '#4A5E1F'
              }}
            >
              {line.sport}
            </div>
            <div className="tracking-tight" style={{ 
              fontSize: '28px',
              color: '#C1FF72'
            }}>
              {line.arbPercentage}%
            </div>
          </div>

          {/* Leg 1 */}
          <div 
            className="rounded-2xl p-4"
            style={{
              background: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.025)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)'}`
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <button
                className="px-3 py-1 rounded-full transition-all active:scale-95"
                style={{
                  border: `1px solid #C1FF72`,
                  background: isDark ? 'rgba(193, 255, 114, 0.1)' : 'rgba(193, 255, 114, 0.08)',
                  fontSize: '13px',
                  color: isDark ? '#C1FF72' : '#4A5E1F'
                }}
              >
                {line.leg1.book}
              </button>
              <span style={{ 
                fontSize: '17px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                {line.leg1.odds}
              </span>
            </div>
            <p style={{ 
              fontSize: '16px',
              color: isDark ? '#F5F5F7' : '#000000',
              lineHeight: '1.4',
              marginBottom: betAmounts ? '8px' : '0'
            }}>
              {line.leg1.line}
            </p>
            {betAmounts && (
              <p style={{ 
                fontSize: '14px',
                color: isDark ? '#C1FF72' : '#4A5E1F'
              }}>
                Bet: ${betAmounts.bet1.toFixed(2)}
              </p>
            )}
          </div>

          {/* Leg 2 */}
          <div 
            className="rounded-2xl p-4"
            style={{
              background: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.025)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)'}`
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <button
                className="px-3 py-1 rounded-full transition-all active:scale-95"
                style={{
                  border: `1px solid #C1FF72`,
                  background: isDark ? 'rgba(193, 255, 114, 0.1)' : 'rgba(193, 255, 114, 0.08)',
                  fontSize: '13px',
                  color: isDark ? '#C1FF72' : '#4A5E1F'
                }}
              >
                {line.leg2.book}
              </button>
              <span style={{ 
                fontSize: '17px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                {line.leg2.odds}
              </span>
            </div>
            <p style={{ 
              fontSize: '16px',
              color: isDark ? '#F5F5F7' : '#000000',
              lineHeight: '1.4',
              marginBottom: betAmounts ? '8px' : '0'
            }}>
              {line.leg2.line}
            </p>
            {betAmounts && (
              <p style={{ 
                fontSize: '14px',
                color: isDark ? '#C1FF72' : '#4A5E1F'
              }}>
                Bet: ${betAmounts.bet2.toFixed(2)}
              </p>
            )}
          </div>

          {/* Start Time */}
          <p style={{ 
            fontSize: '15px',
            color: isDark ? '#98989D' : '#8E8E93'
          }}>
            {line.startTime}
          </p>

          {/* I Took This Line Button */}
          {taken ? (
            <div
              className="w-full py-3 rounded-2xl flex items-center justify-center gap-2 transition-all"
              style={{
                background: isDark ? 'rgba(52, 199, 89, 0.2)' : 'rgba(52, 199, 89, 0.15)',
                border: `1px solid ${isDark ? 'rgba(52, 199, 89, 0.4)' : 'rgba(52, 199, 89, 0.3)'}`,
                opacity: 0.8,
                position: 'relative'
              }}
            >
              <Check size={20} color={isDark ? '#34C759' : '#34C759'} strokeWidth={2} />
              <span style={{ color: isDark ? '#34C759' : '#34C759', fontSize: '17px' }}>
                Taken
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setTaken(false);
                }}
                className="absolute right-4 p-1 rounded-full transition-all hover:bg-opacity-80"
                style={{
                  background: isDark ? 'rgba(52, 199, 89, 0.3)' : 'rgba(52, 199, 89, 0.25)'
                }}
              >
                <X size={16} color={isDark ? '#34C759' : '#34C759'} strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowBetModal(true)}
              className="w-full py-3 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{
                background: '#C1FF72'
              }}
            >
              <span style={{ color: '#000000', fontSize: '17px' }}>
                I Took This Line
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Bet Size Modal */}
      {showBetModal && (
        <div
          className="fixed inset-0 flex items-end justify-center z-50"
          style={{
            background: 'rgba(0, 0, 0, 0.5)'
          }}
          onClick={() => setShowBetModal(false)}
        >
          <div
            className="w-full max-w-[430px] rounded-t-3xl p-6"
            style={{
              background: isDark ? '#2C2C2E' : '#F2F2F7',
              borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.1)'}`,
              boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 style={{ 
                fontSize: '22px',
                color: isDark ? '#F5F5F7' : '#000000'
              }}>
                Enter Bet Size
              </h3>
              <button
                onClick={() => setShowBetModal(false)}
                className="p-2 rounded-full"
                style={{ 
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                }}
              >
                <span style={{ fontSize: '18px', color: isDark ? '#98989D' : '#8E8E93' }}>✕</span>
              </button>
            </div>
            
            <div className="mb-6">
              <label style={{ 
                fontSize: '15px',
                color: isDark ? '#98989D' : '#8E8E93',
                display: 'block',
                marginBottom: '8px'
              }}>
                Total Amount Wagered
              </label>
              <div 
                className="rounded-2xl p-4 flex items-center gap-2"
                style={{
                  background: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)',
                  border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)'}`
                }}
              >
                <span style={{ 
                  fontSize: '20px',
                  color: isDark ? '#F5F5F7' : '#000000'
                }}>
                  $
                </span>
                <input
                  type="number"
                  value={betSize}
                  onChange={(e) => setBetSize(e.target.value)}
                  placeholder="0.00"
                  autoFocus
                  className="flex-1 bg-transparent outline-none"
                  style={{
                    fontSize: '20px',
                    color: isDark ? '#F5F5F7' : '#000000'
                  }}
                />
              </div>
            </div>

            <button
              onClick={handleTakeLine}
              disabled={!betSize || parseFloat(betSize) <= 0}
              className="w-full py-4 rounded-2xl transition-all active:scale-95"
              style={{
                background: (!betSize || parseFloat(betSize) <= 0) 
                  ? (isDark ? 'rgba(193, 255, 114, 0.3)' : 'rgba(193, 255, 114, 0.3)')
                  : '#C1FF72',
                opacity: (!betSize || parseFloat(betSize) <= 0) ? 0.5 : 1
              }}
            >
              <span style={{ color: '#000000', fontSize: '17px' }}>
                Confirm
              </span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}