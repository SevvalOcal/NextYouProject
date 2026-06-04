import React from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';
import { Award, Target, Flame, CheckSquare, Mail, User as UserIcon } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, achievements, history } = useApp();

  if (!user) return null;

  // Resolve dynamic icon helper for achievements
  const renderBadgeIcon = (iconName: string, unlocked: boolean) => {
    const IconComponent = (Icons as any)[iconName] || Icons.Award;
    return <IconComponent size={24} style={{ color: unlocked ? 'white' : 'var(--text-muted)' }} />;
  };


  return (
    <div>
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>Identity Profile</h1>
          <p>Analyze your progress metrics, level rankings, and earned badges.</p>
        </div>
      </div>

      <div className="grid-3" style={{ gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'flex-start' }}>
        
        {/* User Card */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="user-avatar" style={{ width: '80px', height: '80px', fontSize: '2.5rem', marginBottom: '1.25rem', boxShadow: '0 0 20px var(--primary-glow)' }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          
          <h2 style={{ fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.25rem' }}>{user.name}</h2>
          <span className="badge badge-primary" style={{ marginBottom: '1.5rem' }}>Level {user.levelNumber} ({user.level})</span>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem', borderTop: '1px solid var(--panel-border)', paddingTop: '1.5rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
              <Mail size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem' }}>
              <UserIcon size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>Gender Profile: {user.gender}</span>
            </div>
          </div>
        </div>

        {/* Stats Grid & History Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Key Stat Tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            
            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <Target size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Future Score</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.futureScore || 0}</div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--warning-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)' }}>
                <Flame size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Streak</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.currentStreak} Days</div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--success-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                <CheckSquare size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Completed Tasks</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.totalTasksCompleted}</div>
              </div>
            </div>

          </div>

          {/* Development History Chart */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Development History</h3>
            
            {history.length > 0 ? (
              <div>
                <div className="chart-bar-container">
                  {history.map((h, index) => {
                    // scale height based on 100 points maximum
                    const heightPercent = Math.max(10, Math.round((h.score / 100) * 100));
                    return (
                      <div className="chart-bar-wrapper" key={index}>
                        <div className="chart-bar" style={{ height: `${heightPercent}%` }}>
                          <div className="chart-bar-tooltip">
                            Score: {h.score}<br />
                            Tasks: {h.tasksCompleted}
                          </div>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>{h.date}</span>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--primary)' }} />
                    Future Score projection timeline
                  </div>
                </div>
              </div>
            ) : (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>No history logged yet.</p>
            )}
          </div>

        </div>

      </div>

      {/* Badges Cabinet */}
      <div className="glass-panel" style={{ marginTop: '2.5rem', padding: '2.5rem' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award style={{ color: 'var(--warning)' }} />
          <span>Badge Cabinet</span>
        </h3>

        <div className="badge-grid">
          {achievements.map((ach) => (
            <div key={ach.id} className={`badge-card ${!ach.unlocked ? 'locked' : ''}`} style={{
              background: ach.unlocked ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.1)',
              borderColor: ach.unlocked ? 'rgba(99, 102, 241, 0.2)' : 'var(--panel-border)',
              boxShadow: ach.unlocked ? '0 4px 15px rgba(99, 102, 241, 0.08)' : 'none'
            }}>
              <div className="badge-icon-wrap" style={{
                background: ach.unlocked ? 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)' : 'rgba(255, 255, 255, 0.03)'
              }}>
                {renderBadgeIcon(ach.icon, ach.unlocked)}
              </div>
              <div className="badge-title">{ach.title}</div>
              <div className="badge-desc" style={{ marginBottom: '0.5rem' }}>{ach.description}</div>
              <span style={{
                fontSize: '0.65rem',
                color: ach.unlocked ? 'var(--success)' : 'var(--text-muted)',
                fontWeight: '600'
              }}>
                {ach.unlocked ? 'Unlocked' : ach.requirementText}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
