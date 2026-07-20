import React, { useState } from 'react';
import { Flame, LogIn, Mail, Lock, ShieldAlert } from 'lucide-react';

interface LoginSessionProps {
  onLogin: (email: string, role: 'student' | 'admin') => void;
}

export const LoginSession: React.FC<LoginSessionProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<'student' | 'admin'>('student');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsLoading(false);
      // Basic mock credentials checks
      if (email.toLowerCase() === 'admin@lingocode.com') {
        onLogin(email, 'admin');
      } else if (email.toLowerCase() === 'student@lingocode.com' || activeTab === 'student') {
        onLogin(email, 'student');
      } else {
        setErrorMsg('Invalid login credentials. Please use the quick-fill options below.');
      }
    }, 1000);
  };

  const handleQuickFill = (role: 'student' | 'admin') => {
    setActiveTab(role);
    if (role === 'student') {
      setEmail('student@lingocode.com');
      setPassword('student123');
    } else {
      setEmail('admin@lingocode.com');
      setPassword('admin123');
    }
    setErrorMsg(null);
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '85vh',
      width: '100%',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '420px',
        width: '100%',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        position: 'relative',
        boxShadow: 'var(--shadow-lg)'
      }}>
        {/* Logo Header */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(255, 107, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255, 107, 0, 0.2)'
          }}>
            <Flame size={28} fill="var(--clr-streak)" className="logo-fire" />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '800' }}>
            Login to <span className="text-gradient">LingoCode</span>
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Enter your credentials or use the quick access links.
          </p>
        </div>

        {/* Role Tabs Selection */}
        <div style={{
          display: 'flex',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-glass)',
          padding: '4px',
          borderRadius: '12px'
        }}>
          <button
            onClick={() => handleQuickFill('student')}
            style={{
              flex: 1,
              background: activeTab === 'student' ? 'var(--clr-primary)' : 'transparent',
              color: activeTab === 'student' ? '#000' : 'var(--text-muted)',
              border: 'none',
              padding: '8px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all var(--transition-fast)'
            }}
          >
            Student Account
          </button>
          <button
            onClick={() => handleQuickFill('admin')}
            style={{
              flex: 1,
              background: activeTab === 'admin' ? 'var(--clr-primary)' : 'transparent',
              color: activeTab === 'admin' ? '#000' : 'var(--text-muted)',
              border: 'none',
              padding: '8px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all var(--transition-fast)'
            }}
          >
            Admin Panel
          </button>
        </div>

        {/* Validation Errors banner */}
        {errorMsg && (
          <div className="feedback-banner error" style={{ padding: '10px 14px', fontSize: '13px', margin: '0' }}>
            <ShieldAlert size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Email input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
              <input
                type="email"
                placeholder="student@lingocode.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrorMsg(null); }}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid var(--border-glass)',
                  padding: '10px 12px 10px 38px',
                  color: 'var(--text-main)',
                  fontSize: '14px',
                  borderRadius: '8px',
                  outline: 'none',
                  transition: 'all 0.15s'
                }}
              />
            </div>
          </div>

          {/* Password Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Password</label>
              <a href="#forgot" style={{ fontSize: '11px', color: 'var(--clr-primary)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); alert('Password resets are mocked in this demonstration. Please use the quick-login pills!'); }}>
                Forgot Password?
              </a>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrorMsg(null); }}
                style={{
                  width: '100%',
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid var(--border-glass)',
                  padding: '10px 12px 10px 38px',
                  color: 'var(--text-main)',
                  fontSize: '14px',
                  borderRadius: '8px',
                  outline: 'none',
                  transition: 'all 0.15s'
                }}
              />
            </div>
          </div>

          {/* Remember me option */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '4px 0' }}>
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ width: '15px', height: '15px', accentColor: 'var(--clr-primary)' }}
            />
            <label htmlFor="remember" style={{ fontSize: '12px', color: 'var(--text-muted)', cursor: 'pointer' }}>
              Keep me logged in
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', gap: '6px', fontSize: '14px' }}
          >
            <LogIn size={16} />
            <span>{isLoading ? 'Authenticating...' : 'Sign In'}</span>
          </button>

        </form>

        {/* Quick login pills */}
        <div style={{
          marginTop: '12px',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 600, textAlign: 'center' }}>
            Quick Access Logins
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => handleQuickFill('student')}
              style={{
                flex: 1,
                background: 'rgba(99, 102, 241, 0.05)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
                color: 'var(--clr-primary)',
                padding: '8px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.15s'
              }}
            >
              👩‍💻 Student Demo
            </button>
            <button
              onClick={() => handleQuickFill('admin')}
              style={{
                flex: 1,
                background: 'rgba(16, 185, 129, 0.05)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                color: 'var(--clr-success)',
                padding: '8px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.15s'
              }}
            >
              🛠 Admin Demo
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
