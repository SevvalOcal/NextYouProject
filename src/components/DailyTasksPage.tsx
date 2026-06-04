import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, Zap, Award, BookOpen, Clock, Heart, HelpCircle } from 'lucide-react';

interface DailyTasksPageProps {
  onNavigateToAssessment: () => void;
}

export const DailyTasksPage: React.FC<DailyTasksPageProps> = ({ onNavigateToAssessment }) => {
  const { tasks, toggleTask, user } = useApp();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const percentCompleted = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Icon selector based on task type
  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'sleep': return <Clock size={18} style={{ color: 'var(--secondary)' }} />;
      case 'study': return <BookOpen size={18} style={{ color: 'var(--primary)' }} />;
      case 'exercise': return <Heart size={18} style={{ color: 'var(--danger)' }} />;
      case 'social_media': return <Zap size={18} style={{ color: 'var(--accent)' }} />;
      default: return <HelpCircle size={18} style={{ color: 'var(--text-muted)' }} />;
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>Daily Actions</h1>
          <p>Compound your habits by completing your customized actionable guidelines.</p>
        </div>

        {/* Streak Counter Widget */}
        <div className="glass-panel" style={{ padding: '0.5rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderColor: 'rgba(245, 158, 11, 0.3)', boxShadow: '0 0 15px rgba(245, 158, 11, 0.1)' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Zap size={18} fill="white" />
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Streak</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--warning)', lineHeight: 1 }}>
              {user?.currentStreak || 0} Days
            </div>
          </div>
        </div>
      </div>

      {totalTasks === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem', textAlign: 'center' }}>
          <Award size={48} style={{ color: 'var(--primary)', marginBottom: '1.25rem' }} />
          <h2 style={{ fontWeight: 700, marginBottom: '0.75rem' }}>No Daily Tasks Configured</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '400px', margin: '0 auto 1.5rem auto' }}>
            We generate your customized task checklist automatically from your Habit Assessment. Let's configure your habits first!
          </p>
          <button className="btn-primary" onClick={onNavigateToAssessment}>
            Configure Habits
          </button>
        </div>
      ) : (
        <div className="grid-3" style={{ gridTemplateColumns: '2fr 1.2fr', gap: '2rem', alignItems: 'flex-start' }}>
          
          {/* Tasks List */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Today's Tasks</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`glass-panel ${task.completed ? 'completed-task-row' : ''}`}
                  style={{
                    padding: '1.25rem 1.5rem',
                    background: task.completed ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.02)',
                    borderColor: task.completed ? 'rgba(16, 185, 129, 0.25)' : 'var(--panel-border)',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <div className="task-checkbox-container" onClick={() => toggleTask(task.id)}>
                    <div className={`task-checkbox ${task.completed ? 'completed' : ''}`}>
                      {task.completed && <Check size={14} strokeWidth={3} />}
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {getTaskIcon(task.type)}
                      </div>
                      
                      <span style={{
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        flex: 1
                      }}>
                        {task.text}
                      </span>
                    </div>

                    <div className="badge badge-primary" style={{ fontSize: '0.7rem', flexShrink: 0 }}>
                      +{task.xp} XP
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Tracker Card */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Daily Progress</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Status:</span>
              <span style={{ fontWeight: 700 }}>
                {completedTasks} / {totalTasks} Completed
              </span>
            </div>

            <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', marginBottom: '1rem', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${percentCompleted}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--primary) 0%, var(--success) 100%)',
                  borderRadius: '5px',
                  boxShadow: '0 0 10px var(--success-glow)',
                  transition: 'width 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              />
            </div>

            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              {percentCompleted === 100 ? (
                <div style={{ color: 'var(--success)', fontWeight: '600', textAlign: 'center' }}>
                  🎉 Perfect Day! You unlocked your maximum future compounding potential.
                </div>
              ) : (
                <div>
                  Each checklist task targets a physiological bottleneck from your metrics. Finish them to claim your XP reward and keep the streak!
                </div>
              )}
            </div>

            {user && (
              <div style={{ borderTop: '1px solid var(--panel-border)', marginTop: '1.5rem', paddingTop: '1.5rem' }}>
                <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.75rem' }}>Identity Progression</h4>
                <div className="flex-between" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                  <span>Level {user.levelNumber}</span>
                  <span>{user.xp} / {user.xpToNextLevel} XP</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.04)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${(user.xp / user.xpToNextLevel) * 100}%`,
                      height: '100%',
                      background: 'var(--primary)',
                      borderRadius: '3px'
                    }}
                  />
                </div>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};
