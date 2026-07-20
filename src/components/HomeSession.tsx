import React from 'react';
import { Flame, Brain, Terminal, ClipboardCheck, Sparkles, Target, ArrowRight, ShieldCheck } from 'lucide-react';

interface HomeSessionProps {
  onChangeTab: (tab: 'courses' | 'basics' | 'dsa' | 'compiler') => void;
}

export const HomeSession: React.FC<HomeSessionProps> = ({ onChangeTab }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', paddingBottom: '40px' }}>
      
      {/* Hero Section */}
      <section className="glass-panel" style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(20, 30, 54, 0.7) 100%)',
        textAlign: 'center',
        padding: '60px 24px',
        position: 'relative',
        overflow: 'hidden',
        borderWidth: '1px'
      }}>
        {/* Decorative ambient blobs */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          left: '10%',
          width: '200px',
          height: '200px',
          background: 'rgba(99, 102, 241, 0.15)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-50px',
          right: '10%',
          width: '250px',
          height: '250px',
          background: 'rgba(236, 72, 153, 0.1)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border-glass)',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--clr-primary)',
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}>
            <Sparkles size={14} style={{ color: 'var(--clr-warning)' }} />
            <span>Interactive Learning Redefined</span>
          </div>

          <h1 style={{
            fontSize: '44px',
            fontWeight: '800',
            lineHeight: '1.2',
            letterSpacing: '-0.03em',
            margin: '10px 0 0'
          }}>
            Master Languages & Code with <span className="text-gradient">LingoCode</span>
          </h1>

          <p style={{
            fontSize: '18px',
            color: 'var(--text-muted)',
            lineHeight: '1.6',
            maxWidth: '650px'
          }}>
            An all-in-one educational ecosystem combining courses, syntax practices, DSA validators, and manual compilers to build consistent habits.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
            <button className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '16px', borderRadius: '12px' }} onClick={() => onChangeTab('courses')}>
              <span>Start Learning Now</span>
              <ArrowRight size={18} />
            </button>
            <button className="btn" style={{ padding: '14px 24px', fontSize: '16px', borderRadius: '12px' }} onClick={() => onChangeTab('basics')}>
              Try Basics Practice
            </button>
          </div>
        </div>
      </section>

      {/* Benefits Showcase Grid */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800' }}>Why LingoCode is Beneficial for Students</h2>
          <p style={{ marginTop: '8px', fontSize: '15px' }}>
            Traditional learning is passive. LingoCode is built around active recall, habit loops, and sandbox testing.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginTop: '16px'
        }}>
          
          {/* Benefit 1: Consistency habit loop */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(255, 107, 0, 0.08)',
              color: 'var(--clr-streak)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Flame size={24} fill="currentColor" style={{ animation: 'flamePulse 1.5s infinite alternate' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Daily Streak Habit Loop (🔥)</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Consistency beats cramming. Our Day Streaks tracker uses gamified psychology to prompt daily micro-learning sessions, helping students build strong study habits that stick long-term.
              </p>
            </div>
            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '12px', fontSize: '12px', color: 'var(--text-dim)' }}>
              🧠 <strong>Scientific Benefit:</strong> Spaced repetition builds permanent neural memory pathways.
            </div>
          </div>

          {/* Benefit 2: Active Recall Syntax toggle */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.08)',
              color: 'var(--clr-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ClipboardCheck size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Syntax Switcher (Basics)</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Students solve 60 core compiler questions and switch the language view (Python, Java, C++, JS) instantly. This helps compare programming constructs side-by-side to understand logic, not just syntax.
              </p>
            </div>
            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '12px', fontSize: '12px', color: 'var(--text-dim)' }}>
              💡 <strong>Scientific Benefit:</strong> Comparative learning clarifies abstract data flows.
            </div>
          </div>

          {/* Benefit 3: DSA confidence */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.08)',
              color: 'var(--clr-success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Brain size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Interview Readiness (DSA)</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                Practice standard interview coding questions (Two Sum, Binary Search) with live assertion testing. Getting immediate feedback builds muscle memory for technical examinations.
              </p>
            </div>
            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '12px', fontSize: '12px', color: 'var(--text-dim)' }}>
              💼 <strong>Scientific Benefit:</strong> Automated unit testing prepares students for industry pipelines.
            </div>
          </div>

          {/* Benefit 4: Sandbox freedom */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(245, 158, 11, 0.08)',
              color: 'var(--clr-warning)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Terminal size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Manual Compiler Sandboxes</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
                No installation or IDE config required. Students can test custom snippets in a lightweight compiler with live JS console logging and visual HTML/CSS preview renders instantly.
              </p>
            </div>
            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '12px', fontSize: '12px', color: 'var(--text-dim)' }}>
              ⚙️ <strong>Scientific Benefit:</strong> Frictionless execution encourages rapid trial-and-error.
            </div>
          </div>

        </div>
      </section>

      {/* Student Analytics & Admin Oversight Benefit */}
      <section className="glass-panel" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '32px',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--clr-success)' }}>
            <ShieldCheck size={20} />
            <span style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Performance Analytics</span>
          </div>
          
          <h3 style={{ fontSize: '26px', fontWeight: '800' }}>
            Dual Student & Admin Tracking
          </h3>
          
          <p style={{ fontSize: '15px', lineHeight: '1.6' }}>
            Our platform tracks precisely how much a student did and how much is remaining. 
            Students monitor their daily targets, study times, and unlocked achievements directly. 
            Administrators access a comprehensive directory monitor mapping completed ratios, active time logs, and detailed performance bar charts for individual students to provide targeted support.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
              <Target size={16} style={{ color: 'var(--clr-primary)' }} />
              <span>Syllabus breakdown counts</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
              <Target size={16} style={{ color: 'var(--clr-streak)' }} />
              <span>Streak calendar visibility</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
              <Target size={16} style={{ color: 'var(--clr-success)' }} />
              <span>Drill-down analytics</span>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};
