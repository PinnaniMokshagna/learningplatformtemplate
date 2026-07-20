import React from 'react';
import { Flame, Shield, User, GraduationCap, BookOpen, Brain, Terminal as TerminalIcon, ClipboardCheck, Home } from 'lucide-react';
import { type StudentProgress } from '../data/languagesData';

interface HeaderProps {
  currentTab: 'home' | 'courses' | 'basics' | 'dsa' | 'compiler' | 'profile';
  onChangeTab: (tab: 'home' | 'courses' | 'basics' | 'dsa' | 'compiler' | 'profile') => void;
  currentRole: 'student' | 'admin';
  onChangeRole: (role: 'student' | 'admin') => void;
  student: StudentProgress;
  onResetData: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onChangeTab,
  currentRole,
  onChangeRole,
  student,
  onResetData
}) => {
  return (
    <header className="header-glass">
      <div className="header-content" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Brand Logo */}
        <div className="logo-container" onClick={() => { onChangeRole('student'); onChangeTab('home'); }}>
          <Flame size={28} fill="currentColor" className="logo-fire" />
          <span className="text-gradient" style={{ letterSpacing: '-0.03em' }}>LingoCode</span>
        </div>

        {/* Navigation Tabs (Only visible in Student view) */}
        {currentRole === 'student' && (
          <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => onChangeTab('home')}
              style={{
                background: currentTab === 'home' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                color: currentTab === 'home' ? 'var(--clr-primary)' : 'var(--text-muted)',
                border: 'none',
                borderBottom: currentTab === 'home' ? '2px solid var(--clr-primary)' : '2px solid transparent',
                padding: '8px 12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <Home size={14} />
              <span>Home</span>
            </button>
            <button
              onClick={() => onChangeTab('courses')}
              style={{
                background: currentTab === 'courses' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                color: currentTab === 'courses' ? 'var(--clr-primary)' : 'var(--text-muted)',
                border: 'none',
                borderBottom: currentTab === 'courses' ? '2px solid var(--clr-primary)' : '2px solid transparent',
                padding: '8px 12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <BookOpen size={14} />
              <span>Courses</span>
            </button>

            <button
              onClick={() => onChangeTab('basics')}
              style={{
                background: currentTab === 'basics' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                color: currentTab === 'basics' ? 'var(--clr-primary)' : 'var(--text-muted)',
                border: 'none',
                borderBottom: currentTab === 'basics' ? '2px solid var(--clr-primary)' : '2px solid transparent',
                padding: '8px 12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <ClipboardCheck size={14} />
              <span>Basics Practice</span>
            </button>

            <button
              onClick={() => onChangeTab('dsa')}
              style={{
                background: currentTab === 'dsa' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                color: currentTab === 'dsa' ? 'var(--clr-primary)' : 'var(--text-muted)',
                border: 'none',
                borderBottom: currentTab === 'dsa' ? '2px solid var(--clr-primary)' : '2px solid transparent',
                padding: '8px 12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <Brain size={14} />
              <span>DSA Prep</span>
            </button>

            <button
              onClick={() => onChangeTab('compiler')}
              style={{
                background: currentTab === 'compiler' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                color: currentTab === 'compiler' ? 'var(--clr-primary)' : 'var(--text-muted)',
                border: 'none',
                borderBottom: currentTab === 'compiler' ? '2px solid var(--clr-primary)' : '2px solid transparent',
                padding: '8px 12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <TerminalIcon size={14} />
              <span>Compiler</span>
            </button>

            <button
              onClick={() => onChangeTab('profile')}
              style={{
                background: currentTab === 'profile' ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                color: currentTab === 'profile' ? 'var(--clr-primary)' : 'var(--text-muted)',
                border: 'none',
                borderBottom: currentTab === 'profile' ? '2px solid var(--clr-primary)' : '2px solid transparent',
                padding: '8px 12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s'
              }}
            >
              <img 
                src={student.avatar} 
                alt="Profile Avatar" 
                style={{ width: '18px', height: '18px', borderRadius: '50%', objectFit: 'cover', border: currentTab === 'profile' ? '1.5px solid var(--clr-primary)' : '1px solid transparent' }} 
              />
              <span>Profile</span>
            </button>
          </nav>
        )}

        {/* Navigation & Controls */}
        <div className="header-nav" style={{ marginLeft: 'auto' }}>
          
          {/* Quick-switch toggle buttons */}
          <div style={{
            display: 'flex',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--border-glass)',
            padding: '4px',
            borderRadius: '24px'
          }}>
            <button
              onClick={() => onChangeRole('student')}
              style={{
                background: currentRole === 'student' ? 'var(--clr-primary)' : 'transparent',
                color: currentRole === 'student' ? '#000' : 'var(--text-muted)',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all var(--transition-fast)'
              }}
            >
              <GraduationCap size={12} />
              <span>Student</span>
            </button>
            
            <button
              onClick={() => onChangeRole('admin')}
              style={{
                background: currentRole === 'admin' ? 'var(--clr-primary)' : 'transparent',
                color: currentRole === 'admin' ? '#000' : 'var(--text-muted)',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all var(--transition-fast)'
              }}
            >
              <Shield size={12} />
              <span>Admin</span>
            </button>
          </div>

          {/* Reset progress button */}
          <button 
            className="btn" 
            onClick={onResetData} 
            style={{ 
              padding: '6px 12px', 
              fontSize: '11px', 
              borderRadius: '20px', 
              borderColor: 'rgba(239, 68, 68, 0.15)',
              color: 'var(--clr-error)'
            }}
            title="Reset your learning progress & streaks to start fresh"
          >
            Reset
          </button>

          {/* User profile capsule */}
          <div className="user-menu" onClick={() => { onChangeRole('student'); onChangeTab('courses'); }}>
            <span className="role-badge student" style={{ fontSize: '11px', padding: '4px 8px' }}>
              <User size={10} />
              <span style={{ fontWeight: 500 }}>{student.name.split(' ')[0]}</span>
            </span>
            <img className="user-avatar" src={student.avatar} alt={student.name} style={{ width: '32px', height: '32px' }} />
          </div>

        </div>
      </div>
    </header>
  );
};
