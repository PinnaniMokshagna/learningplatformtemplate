import React from 'react';
import { Flame, Calendar, Award } from 'lucide-react';

interface StreakCalendarProps {
  streakCount: number;
  streakHistory: string[]; // YYYY-MM-DD format
}

export const StreakCalendar: React.FC<StreakCalendarProps> = ({ streakCount, streakHistory }) => {
  // Generate a list of the last 21 days to display in the grid
  const getPastDays = (count: number) => {
    const days = [];
    const today = new Date();
    // Set to local time midnight for comparison
    today.setHours(0, 0, 0, 0);

    for (let i = count - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push(d);
    }
    return days;
  };

  const pastDays = getPastDays(21);

  // Format date to YYYY-MM-DD helper (accounting for local timezone)
  const formatDateStr = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = formatDateStr(new Date());
  const isPracticedToday = streakHistory.includes(todayStr);

  return (
    <div className="glass-panel streak-calendar-panel">
      <div className="calendar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={20} className="text-gradient" />
          <h3 style={{ fontSize: '18px' }}>Day Streaks</h3>
        </div>
        <div className="streak-counter" title="Your consecutive active learning days">
          <Flame size={18} fill="currentColor" className="streak-icon" />
          <span>{streakCount} Day{streakCount !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'inline-flex', alignSelf: 'center', position: 'relative' }}>
          <Flame 
            size={72} 
            fill={streakCount > 0 ? "var(--clr-streak)" : "transparent"} 
            color={streakCount > 0 ? "var(--clr-streak)" : "var(--text-dim)"}
            style={{ 
              animation: streakCount > 0 ? 'flamePulse 1.5s infinite alternate ease-in-out' : 'none',
              filter: streakCount > 0 ? 'drop-shadow(0 0 15px var(--clr-streak-glow))' : 'none'
            }} 
          />
          {streakCount > 0 && (
            <span style={{
              position: 'absolute',
              bottom: '4px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'var(--bg-primary)',
              padding: '2px 8px',
              borderRadius: '10px',
              fontSize: '11px',
              fontWeight: 800,
              border: '1px solid var(--clr-streak)',
              color: 'var(--clr-streak)'
            }}>
              ACTIVE
            </span>
          )}
        </div>
        <h4 style={{ fontSize: '20px', marginTop: '16px', fontWeight: '700' }}>
          {streakCount > 0 
            ? `${streakCount} Day Streak!` 
            : 'Start Your Streak!'
          }
        </h4>
        <p style={{ fontSize: '14px', marginTop: '6px' }}>
          {isPracticedToday 
            ? "Awesome! Today's practice is complete. Keep it up!" 
            : "Complete a practice session or lesson today to maintain your streak!"
          }
        </p>
      </div>

      <div>
        <h5 style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: '600' }}>
          Activity (Last 21 Days)
        </h5>
        <div className="calendar-grid">
          {pastDays.map((date, idx) => {
            const dateStr = formatDateStr(date);
            const isActive = streakHistory.includes(dateStr);
            const isToday = dateStr === todayStr;
            const dayNum = date.getDate();

            return (
              <div 
                key={idx} 
                className={`calendar-day ${isActive ? 'active' : ''}`}
                style={isToday ? { borderColor: 'var(--clr-primary)', boxShadow: '0 0 8px var(--clr-primary-glow)' } : {}}
                title={`${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}: ${isActive ? 'Practiced! 🔥' : 'No activity'}`}
              >
                {!isActive && <span className="calendar-day-number">{dayNum}</span>}
              </div>
            );
          })}
        </div>
        
        {/* Day Name Labels */}
        <div className="calendar-grid" style={{ marginTop: '4px' }}>
          {pastDays.slice(0, 7).map((date, idx) => (
            <div key={idx} className="calendar-day-label">
              {date.toLocaleDateString('en-US', { weekday: 'narrow' })}
            </div>
          ))}
        </div>
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color empty"></div>
          <span>Inactive</span>
        </div>
        <div className="legend-item">
          <div className="legend-color filled"></div>
          <span>Practiced</span>
        </div>
        {streakCount >= 3 && (
          <div className="legend-item" style={{ marginLeft: 'auto', color: 'var(--clr-warning)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Award size={14} />
            <span style={{ fontSize: '11px', fontWeight: 600 }}>Streak Master</span>
          </div>
        )}
      </div>
    </div>
  );
};
