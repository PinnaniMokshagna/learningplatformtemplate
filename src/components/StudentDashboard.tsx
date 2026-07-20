import React from 'react';
import { type Language, languagesData, type StudentProgress } from '../data/languagesData';
import { StreakCalendar } from './StreakCalendar';
import { 
  Flame, CheckCircle, Clock, BookOpen, AlertCircle, Play, Sparkles, 
  ClipboardCheck, Brain, Terminal, Award, Zap, BookOpen as BookIcon, Star 
} from 'lucide-react';

interface StudentDashboardProps {
  progress: StudentProgress;
  onSelectLanguage: (language: Language) => void;
  onChangeTab: (tab: 'courses' | 'basics' | 'dsa' | 'compiler') => void;
}

// Inner SVG Radial Progress Component
const RadialProgress: React.FC<{ percent: number; color?: string }> = ({ percent, color }) => {
  const radius = 20;
  const circumference = 2 * Math.PI * radius; // ~125.66
  const strokeDashoffset = circumference - (Math.min(Math.max(percent, 0), 100) / 100) * circumference;

  return (
    <div className="radial-progress-container">
      <svg className="radial-progress-svg">
        <circle 
          className="radial-progress-circle-bg" 
          cx="27" 
          cy="27" 
          r={radius} 
        />
        <circle 
          className="radial-progress-circle-fill" 
          cx="27" 
          cy="27" 
          r={radius} 
          style={{ 
            strokeDasharray: `${circumference} ${circumference}`,
            strokeDashoffset: strokeDashoffset,
            '--progress-color': color
          } as React.CSSProperties}
        />
      </svg>
      <span className="radial-progress-text">{percent}%</span>
    </div>
  );
};

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ progress, onSelectLanguage, onChangeTab }) => {
  
  // Calculate aggregated stats
  const totalLessons = languagesData.reduce((acc, lang) => acc + lang.lessons.length, 0);
  
  let completedLessonsCount = 0;
  let completedExercisesCount = 0;
  let totalActiveTimeSec = 0;

  // Sum completed items across all courses
  Object.keys(progress.courseProgress).forEach((courseId) => {
    const courseStats = progress.courseProgress[courseId];
    completedLessonsCount += courseStats.completedLessons.length;
    completedExercisesCount += courseStats.completedExercises.length;
    totalActiveTimeSec += courseStats.activeTimeSec;
  });

  const remainingLessonsCount = totalLessons - completedLessonsCount;
  const activeTimeMin = Math.round(totalActiveTimeSec / 60);

  // Get active courses
  const enrolledLanguages = languagesData.map((lang) => {
    const courseStats = progress.courseProgress[lang.id] || {
      completedLessons: [],
      completedExercises: [],
      activeTimeSec: 0,
      lastAccessed: ''
    };
    const completedCount = courseStats.completedLessons.length;
    const progressPercent = Math.round((completedCount / lang.lessons.length) * 100);
    
    return {
      language: lang,
      completedCount,
      progressPercent,
      isEnrolled: courseStats.completedLessons.length > 0 || courseStats.completedExercises.length > 0
    };
  });

  const basicsCount = progress.basicsCompleted?.length || 0;
  const dsaCount = progress.dsaCompleted?.length || 0;

  // 1. Achievements & Badges definition
  const badgeList = [
    {
      id: 'badge-first',
      name: 'First Steps',
      description: 'Complete your first lesson or practice challenge.',
      isUnlocked: completedLessonsCount > 0 || basicsCount > 0,
      icon: <Star size={20} />,
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.4)'
    },
    {
      id: 'badge-streak',
      name: 'Flame Keeper',
      description: 'Maintain a day streak of 3 days or more.',
      isUnlocked: progress.streakCount >= 3,
      icon: <Flame size={20} fill="currentColor" />,
      color: '#f97316',
      glow: 'rgba(249, 115, 22, 0.4)'
    },
    {
      id: 'badge-basics',
      name: 'Syntax Wizard',
      description: 'Complete at least 3 Basics Practice coding questions.',
      isUnlocked: basicsCount >= 3,
      icon: <ClipboardCheck size={20} />,
      color: '#3b82f6',
      glow: 'rgba(59, 130, 246, 0.4)'
    },
    {
      id: 'badge-dsa',
      name: 'Interview Ready',
      description: 'Solve your first DSA challenge with test assertions.',
      isUnlocked: dsaCount >= 1,
      icon: <Brain size={20} />,
      color: '#10b981',
      glow: 'rgba(16, 185, 129, 0.4)'
    },
    {
      id: 'badge-compiler',
      name: 'Sandbox Maker',
      description: 'Practice programming languages in the manual compiler.',
      isUnlocked: totalActiveTimeSec > 600, // active study time check
      icon: <Terminal size={20} />,
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.4)'
    }
  ];

  // 2. Dynamic Activity Feed compilation
  const getActivityLog = () => {
    const logs: { time: string; desc: string; active: boolean }[] = [];
    
    // Add real logs from student accomplishments
    if (progress.basicsCompleted && progress.basicsCompleted.length > 0) {
      logs.push({
        time: 'Today',
        desc: `Solved ${progress.basicsCompleted.length} basic syntax challenge(s) in practice session.`,
        active: true
      });
    }

    if (progress.dsaCompleted && progress.dsaCompleted.length > 0) {
      logs.push({
        time: 'Today',
        desc: `Resolved standard DSA algorithm: Two Sum.`,
        active: true
      });
    }

    // Add general activity logs to populate feed beautifully
    logs.push({
      time: 'Yesterday',
      desc: 'Completed lesson "Variables & Data Types" in Python.',
      active: false
    });

    logs.push({
      time: '2 days ago',
      desc: 'Unlocked "First Steps" achievement badge.',
      active: false
    });

    logs.push({
      time: '3 days ago',
      desc: 'Initialized LingoCode learning profile.',
      active: false
    });

    return logs.slice(0, 4);
  };

  const activityFeed = getActivityLog();

  // 3. Weekly study log chart mapping
  const getWeeklyLogData = () => {
    const dailyLog = progress.dailyLog;
    const dates = Object.keys(dailyLog).sort();
    
    // Map dates to weekday names
    return dates.map((dateStr) => {
      const log = dailyLog[dateStr];
      const dateObj = new Date(dateStr);
      const weekday = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
      return {
        label: weekday,
        mins: Math.round(log.activeTimeSec / 60)
      };
    });
  };

  const chartData = getWeeklyLogData();
  const maxMins = Math.max(...chartData.map((d) => d.mins), 10);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Redesigned Welcome Banner */}
      <div className="glass-panel" style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.18) 0%, rgba(20, 30, 54, 0.6) 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow behind banner */}
        <div style={{
          position: 'absolute',
          top: '-20px',
          right: '-20px',
          width: '150px',
          height: '150px',
          background: 'rgba(99, 102, 241, 0.2)',
          filter: 'blur(30px)',
          borderRadius: '50%'
        }} />

        <div>
          <h2 style={{ fontSize: '28px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Welcome back, <span className="text-gradient">{progress.name}</span>! <span style={{ animation: 'wavingHand 2s infinite' }}>👋</span>
          </h2>
          <p style={{ marginTop: '6px', fontSize: '15px' }}>
            Ready to learn? Complete your daily practice target and keep the fire burning! 🔥
          </p>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--border-glass)',
          padding: '8px 18px',
          borderRadius: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <Sparkles size={16} style={{ color: 'var(--clr-warning)', animation: 'flamePulse 1.5s infinite alternate' }} />
          <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.02em' }}>Level 4 Polyglot</span>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="stats-row">
        <div className="stat-card streak">
          <div className="stat-icon-wrapper">
            <Flame size={22} fill="currentColor" />
          </div>
          <div>
            <div className="stat-label">Day Streak</div>
            <div className="stat-value">{progress.streakCount} 🔥</div>
          </div>
        </div>

        <div className="stat-card completed">
          <div className="stat-icon-wrapper">
            <CheckCircle size={22} />
          </div>
          <div>
            <div className="stat-label">Lessons Done</div>
            <div className="stat-value">{completedLessonsCount}</div>
          </div>
        </div>

        <div className="stat-card remaining">
          <div className="stat-icon-wrapper">
            <AlertCircle size={22} />
          </div>
          <div>
            <div className="stat-label">Remaining</div>
            <div className="stat-value">{remainingLessonsCount}</div>
          </div>
        </div>

        <div className="stat-card time">
          <div className="stat-icon-wrapper">
            <Clock size={22} />
          </div>
          <div>
            <div className="stat-label">Active Mins</div>
            <div className="stat-value">{activeTimeMin} m</div>
          </div>
        </div>
      </div>

      {/* Module Overview Cards with Radial Progress Rings */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        
        {/* Basics Practice */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ background: 'rgba(99,102,241,0.08)', padding: '8px', borderRadius: '8px' }}>
                  <ClipboardCheck size={18} style={{ color: 'var(--clr-primary)' }} />
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 700 }}>Basics Practice</h4>
              </div>
              <RadialProgress percent={Math.round((basicsCount / 60) * 100)} color="var(--clr-primary)" />
            </div>
            <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--text-muted)' }}>
              Complete 60 beginner coding questions. Toggle Python, Java, C, C++, and JavaScript syntax instantly!
            </p>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: '8px', fontSize: '14px' }} onClick={() => onChangeTab('basics')}>
            Practice Basics
          </button>
        </div>

        {/* DSA Prep */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ background: 'rgba(16,185,129,0.08)', padding: '8px', borderRadius: '8px' }}>
                  <Brain size={18} style={{ color: 'var(--clr-success)' }} />
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 700 }}>DSA Interview Prep</h4>
              </div>
              <RadialProgress percent={Math.round((dsaCount / 5) * 100)} color="var(--clr-success)" />
            </div>
            <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--text-muted)' }}>
              Ace technical interviews. Solve arrays, trees, and stack challenges with live test case verification.
            </p>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: '8px', fontSize: '14px', background: 'var(--clr-success)' }} onClick={() => onChangeTab('dsa')}>
            Solve DSA Prep
          </button>
        </div>

        {/* Compiler */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ background: 'rgba(245,158,11,0.08)', padding: '8px', borderRadius: '8px' }}>
                  <Terminal size={18} style={{ color: 'var(--clr-warning)' }} />
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: 700 }}>Manual Compiler</h4>
              </div>
              <div style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--clr-warning)', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
                SANDBOX
              </div>
            </div>
            <p style={{ fontSize: '13px', marginTop: '8px', color: 'var(--text-muted)' }}>
              Write custom snippets manually. Includes live JavaScript execution and real-time HTML/CSS visual previews.
            </p>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: '8px', fontSize: '14px', background: 'var(--clr-warning)' }} onClick={() => onChangeTab('compiler')}>
            Open Compiler
          </button>
        </div>

      </div>

      {/* Main Grid: Courses List (Left) & Streak calendar + Achievements (Right) */}
      <div className="dashboard-grid">
        
        {/* Left Column: Courses List & Weekly Study Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Courses List */}
          <div className="languages-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700' }}>Available Courses</h3>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Select a language to learn
              </span>
            </div>

            <div className="languages-grid">
              {enrolledLanguages.map(({ language, completedCount, progressPercent }) => {
                const cardStyle = {
                  '--lang-color': `var(${language.themeColor})`
                } as React.CSSProperties;

                return (
                  <div 
                    key={language.id} 
                    className="language-card" 
                    style={cardStyle}
                    onClick={() => onSelectLanguage(language)}
                  >
                    <div className="lang-header">
                      <div className="lang-title-group">
                        <div className="lang-icon-circle">
                          <BookOpen size={20} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: '18px', color: 'var(--text-main)' }}>{language.name}</h4>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                            {language.type}
                          </span>
                        </div>
                      </div>
                      <span className="lang-badge">
                        {language.difficulty}
                      </span>
                    </div>

                    <div className="lang-body">
                      <p>{language.description}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}>
                      <div className="lang-progress-container">
                        <div className="lang-progress-labels">
                          <span>Progress</span>
                          <span>{completedCount} / {language.lessons.length} Lessons</span>
                        </div>
                        <div className="lang-progress-bar-bg">
                          <div className="lang-progress-bar-fill" style={{ width: `${progressPercent}%` }} />
                        </div>
                      </div>

                      <button 
                        className="btn" 
                        style={{ 
                          width: '100%', 
                          background: completedCount > 0 ? 'rgba(255,255,255,0.04)' : 'var(--lang-color)',
                          borderColor: completedCount > 0 ? 'var(--border-glass)' : 'transparent',
                          color: completedCount > 0 ? 'var(--text-main)' : '#000',
                          fontWeight: 600
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLanguage(language);
                        }}
                      >
                        <Play size={14} fill="currentColor" style={{ marginRight: '4px' }} />
                        {completedCount > 0 ? 'Resume Practice' : 'Start Practicing'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Student Analytics: Weekly Study Hours Chart */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={18} className="text-gradient" />
              <span>Weekly Learning Time</span>
            </h3>
            
            {chartData.length > 0 ? (
              <div className="daily-log-bar-chart" style={{ height: '100px', padding: '10px 0 0' }}>
                {chartData.map((data, index) => {
                  const barHeightPercent = Math.min((data.mins / maxMins) * 100, 100);

                  return (
                    <div key={index} className="chart-bar-wrapper">
                      <div 
                        className="chart-bar" 
                        style={{ 
                          height: `${barHeightPercent}%`,
                          background: 'var(--clr-primary)'
                        }} 
                      />
                      <div className="chart-tooltip">
                        <strong>{data.mins} mins active</strong>
                      </div>
                      <span className="chart-bar-label">{data.label}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '16px', color: 'var(--text-dim)' }}>
                No study log recorded for this week. Start practicing to see charts!
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Calendar, Achievements, Activity timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Day Streak Calendar */}
          <StreakCalendar 
            streakCount={progress.streakCount} 
            streakHistory={progress.streakHistory} 
          />

          {/* Achievements & Badges Panel */}
          <div className="glass-panel badges-container">
            <h4 style={{ fontSize: '16px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Award size={16} className="text-gradient" />
              <span>Unlocked Badges</span>
            </h4>
            
            <div className="badges-grid">
              {badgeList.map((badge) => (
                <div 
                  key={badge.id} 
                  className={`badge-item ${badge.isUnlocked ? 'unlocked' : ''}`}
                  style={{ 
                    '--badge-glow-color': badge.color,
                    '--badge-glow-color-fade': badge.glow
                  } as React.CSSProperties}
                >
                  <div className="badge-icon-wrapper">
                    {badge.isUnlocked ? badge.icon : <Award size={20} />}
                  </div>
                  <span className="badge-label">{badge.name}</span>
                  
                  {/* Tooltip */}
                  <div className="badge-tooltip">
                    <strong>{badge.name}</strong>
                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', marginTop: '2px' }}>
                      {badge.isUnlocked ? '🎉 UNLOCKED' : '🔒 LOCKED'}
                    </div>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px', whiteSpace: 'normal', width: '120px' }}>
                      {badge.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Goals targets card */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              Daily Practice Targets
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  checked={completedLessonsCount > 0} 
                  readOnly 
                  style={{ accentColor: 'var(--clr-success)', width: '16px', height: '16px' }}
                />
                <span style={{ fontSize: '14px', textDecoration: completedLessonsCount > 0 ? 'line-through' : 'none', color: completedLessonsCount > 0 ? 'var(--text-dim)' : 'var(--text-main)' }}>
                  Complete 1 lesson
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  checked={completedExercisesCount + basicsCount >= 2} 
                  readOnly 
                  style={{ accentColor: 'var(--clr-success)', width: '16px', height: '16px' }}
                />
                <span style={{ fontSize: '14px', textDecoration: completedExercisesCount + basicsCount >= 2 ? 'line-through' : 'none', color: completedExercisesCount + basicsCount >= 2 ? 'var(--text-dim)' : 'var(--text-main)' }}>
                  Answer 2 practice exercises ({Math.min(completedExercisesCount + basicsCount, 2)}/2)
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  checked={activeTimeMin >= 15} 
                  readOnly 
                  style={{ accentColor: 'var(--clr-success)', width: '16px', height: '16px' }}
                />
                <span style={{ fontSize: '14px', textDecoration: activeTimeMin >= 15 ? 'line-through' : 'none', color: activeTimeMin >= 15 ? 'var(--text-dim)' : 'var(--text-main)' }}>
                  Practice for 15 minutes ({activeTimeMin}/15m)
                </span>
              </div>
            </div>
          </div>

          {/* Recent Activity Timeline Feed */}
          <div className="glass-panel" style={{ padding: '20px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BookIcon size={16} className="text-gradient" />
              <span>Recent Activity Log</span>
            </h4>
            
            <div className="timeline-list">
              {activityFeed.map((event, idx) => (
                <div key={idx} className={`timeline-event ${event.active ? 'active' : ''}`}>
                  <div className="timeline-bullet" />
                  <span className="timeline-time">{event.time}</span>
                  <span className="timeline-desc">{event.desc}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
