import React, { useState } from 'react';
import { type StudentProgress } from '../data/languagesData';
import { Award, Save, LogOut, Sparkles, User, Flame, Clock, ClipboardCheck, Layout } from 'lucide-react';

interface ProfileSessionProps {
  student: StudentProgress;
  onUpdateProfile: (name: string, avatarUrl: string, bio: string) => void;
  onLogout: () => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
];

export const ProfileSession: React.FC<ProfileSessionProps> = ({ student, onUpdateProfile, onLogout }) => {
  const [name, setName] = useState<string>(student.name);
  const [avatarUrl, setAvatarUrl] = useState<string>(student.avatar);
  const [bio, setBio] = useState<string>(student.bio || 'Passionate student learning software engineering and multiple programming languages.');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onUpdateProfile(name, avatarUrl, bio);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Aggregated calculations for stats
  let totalLessonsCount = 0;
  let totalActiveTimeSec = 0;
  Object.keys(student.courseProgress).forEach((cid) => {
    const cp = student.courseProgress[cid];
    totalLessonsCount += cp.completedLessons.length;
    totalActiveTimeSec += cp.activeTimeSec;
  });

  const basicsCount = student.basicsCompleted?.length || 0;
  const dsaCount = student.dsaCompleted?.length || 0;
  const activeTimeMin = Math.round(totalActiveTimeSec / 60);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
      
      {/* Edit Profile Form & Settings */}
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <User size={18} className="text-gradient" />
          <span>Profile Settings</span>
        </h3>

        {saveSuccess && (
          <div className="feedback-banner success" style={{ margin: '0' }}>
            <span>Profile settings saved successfully! ✨</span>
          </div>
        )}

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Avatar selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Choose Avatar</label>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <img 
                src={avatarUrl} 
                alt="Profile Preview" 
                style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--clr-primary)' }} 
              />
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {PRESET_AVATARS.map((url, idx) => (
                  <img
                    key={idx}
                    src={url}
                    alt={`Preset ${idx}`}
                    onClick={() => setAvatarUrl(url)}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: avatarUrl === url ? '2px solid var(--clr-primary)' : '1px solid var(--border-glass)',
                      opacity: avatarUrl === url ? 1 : 0.6,
                      transition: 'all 0.15s'
                    }}
                  />
                ))}
              </div>
            </div>
            <input
              type="text"
              placeholder="Or enter custom image URL"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(15, 23, 42, 0.4)',
                border: '1px solid var(--border-glass)',
                padding: '8px 10px',
                color: 'var(--text-main)',
                fontSize: '13px',
                borderRadius: '6px',
                outline: 'none',
                marginTop: '4px'
              }}
            />
          </div>

          {/* Full Name input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Display Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(15, 23, 42, 0.4)',
                border: '1px solid var(--border-glass)',
                padding: '10px 12px',
                color: 'var(--text-main)',
                fontSize: '14px',
                borderRadius: '8px',
                outline: 'none',
                transition: 'border-color 0.15s'
              }}
            />
          </div>

          {/* Bio input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Bio / Description</label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(15, 23, 42, 0.4)',
                border: '1px solid var(--border-glass)',
                padding: '10px 12px',
                color: 'var(--text-main)',
                fontSize: '14px',
                borderRadius: '8px',
                outline: 'none',
                resize: 'none',
                lineHeight: '1.5'
              }}
            />
          </div>

          {/* Action Button Row */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1, padding: '10px', borderRadius: '8px', gap: '6px', fontSize: '13px' }}
            >
              <Save size={16} />
              <span>Save Profile</span>
            </button>
            <button
              type="button"
              className="btn"
              onClick={onLogout}
              style={{ padding: '10px', borderRadius: '8px', borderColor: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', gap: '6px', fontSize: '13px' }}
            >
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>

        </form>
      </div>

      {/* Right Column: Statistics & Achievements Overview */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Profile Stats Summary */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layout size={18} className="text-gradient" />
            <span>Learning Performance</span>
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Flame size={20} style={{ color: 'var(--clr-streak)' }} />
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Streak Count</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>{student.streakCount} Day(s)</div>
              </div>
            </div>
            
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock size={20} style={{ color: 'var(--clr-primary)' }} />
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Active Time</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>{activeTimeMin} Mins</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ClipboardCheck size={20} style={{ color: 'var(--clr-primary)' }} />
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Basics Practice</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>{basicsCount} / 60 Solved</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Award size={20} style={{ color: 'var(--clr-success)' }} />
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>DSA Solved</div>
                <div style={{ fontSize: '16px', fontWeight: 800 }}>{dsaCount} / 5 Done</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed unlocked achievements list card */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} className="text-gradient" />
            <span>Unlocked Badges</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {/* First steps badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '8px',
              background: totalLessonsCount > 0 || basicsCount > 0 ? 'rgba(168, 85, 247, 0.05)' : 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: totalLessonsCount > 0 || basicsCount > 0 ? 'var(--text-main)' : 'var(--text-dim)' }}>First Steps Badge</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Complete your first lesson or practice challenge</div>
              </div>
              <span style={{ fontSize: '12px', color: totalLessonsCount > 0 || basicsCount > 0 ? '#a855f7' : 'var(--text-dim)', fontWeight: 700 }}>
                {totalLessonsCount > 0 || basicsCount > 0 ? '🏆 Earned' : '🔒 Locked'}
              </span>
            </div>

            {/* Streak keeper */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '8px',
              background: student.streakCount >= 3 ? 'rgba(249, 115, 22, 0.05)' : 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: student.streakCount >= 3 ? 'var(--text-main)' : 'var(--text-dim)' }}>Flame Keeper Badge</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Maintain a day streak of 3 days or more</div>
              </div>
              <span style={{ fontSize: '12px', color: student.streakCount >= 3 ? '#f97316' : 'var(--text-dim)', fontWeight: 700 }}>
                {student.streakCount >= 3 ? '🏆 Earned' : '🔒 Locked'}
              </span>
            </div>

            {/* Basics practice */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '8px',
              background: basicsCount >= 3 ? 'rgba(59, 130, 246, 0.05)' : 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: basicsCount >= 3 ? 'var(--text-main)' : 'var(--text-dim)' }}>Syntax Wizard Badge</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Complete at least 3 Basics Practice coding questions</div>
              </div>
              <span style={{ fontSize: '12px', color: basicsCount >= 3 ? '#3b82f6' : 'var(--text-dim)', fontWeight: 700 }}>
                {basicsCount >= 3 ? '🏆 Earned' : '🔒 Locked'}
              </span>
            </div>

            {/* DSA prep */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '8px',
              background: dsaCount >= 1 ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: dsaCount >= 1 ? 'var(--text-main)' : 'var(--text-dim)' }}>Interview Ready Badge</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Solve your first DSA challenge with test assertions</div>
              </div>
              <span style={{ fontSize: '12px', color: dsaCount >= 1 ? '#10b981' : 'var(--text-dim)', fontWeight: 700 }}>
                {dsaCount >= 1 ? '🏆 Earned' : '🔒 Locked'}
              </span>
            </div>

            {/* Manual compiler */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: '8px',
              background: totalActiveTimeSec > 600 ? 'rgba(245, 158, 11, 0.05)' : 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-glass)'
            }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: totalActiveTimeSec > 600 ? 'var(--text-main)' : 'var(--text-dim)' }}>Sandbox Maker Badge</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Practice coding in the manual compiler space</div>
              </div>
              <span style={{ fontSize: '12px', color: totalActiveTimeSec > 600 ? '#f59e0b' : 'var(--text-dim)', fontWeight: 700 }}>
                {totalActiveTimeSec > 600 ? '🏆 Earned' : '🔒 Locked'}
              </span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
