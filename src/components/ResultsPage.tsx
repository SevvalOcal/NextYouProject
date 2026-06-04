import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, AlertCircle, ArrowUpRight, ArrowDownRight, RefreshCw, MessageSquare, CheckSquare } from 'lucide-react';

interface ResultsPageProps {
  onNavigateToCoach: () => void;
  onNavigateToTasks: () => void;
  onNavigateToAssessment: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  onNavigateToCoach,
  onNavigateToTasks,
  onNavigateToAssessment
}) => {
  const { simulation, assessment } = useApp();

  if (!simulation || !assessment) {
    return (
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
        <AlertCircle size={48} style={{ color: 'var(--warning)', marginBottom: '1.25rem' }} />
        <h2 style={{ fontWeight: 700, marginBottom: '0.75rem' }}>No Simulation Data Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Please complete your Daily Habit Assessment to generate your Future Self projection.
        </p>
        <button className="btn-primary" onClick={onNavigateToAssessment}>
          Run Assessment Now
        </button>
      </div>
    );
  }

  const { score, level, energyScore, disciplineScore, mentalBalanceScore, careerGrowthScore, recommendations } = simulation;

  // SVG parameters for circle
  const radius = 80;

  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Level specific descriptions and colors
  const levelMeta = {
    Beginner: { color: 'var(--danger)', desc: 'High vulnerability to burnout and screen-time fatigue. Prioritize immediate lifestyle interventions.' },
    Focused: { color: 'var(--warning)', desc: 'Standard routines are in place. Incremental adjustments in cardio and sleep will unlock higher output.' },
    Disciplined: { color: 'var(--primary)', desc: 'Consistent growth patterns observed. Minimize remaining digital distractions for maximum peak clarity.' },
    Elite: { color: 'var(--success)', desc: 'Optimal systemic performance. You are operating at peak efficiency across all metrics.' }
  }[level];

  return (
    <div>
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>Simulation Results</h1>
          <p>Compounded projection over a {assessment.simulationPeriod} timeline based on current behaviors.</p>
        </div>
        <button className="btn-secondary" onClick={onNavigateToAssessment} style={{ gap: '0.5rem' }}>
          <RefreshCw size={16} />
          <span>Recalibrate</span>
        </button>
      </div>

      <div className="grid-3" style={{ gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
        
        {/* Circle Score visualization */}
        <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem', alignSelf: 'flex-start' }}>Future Self Score</h3>
          
          <div style={{ position: 'relative', width: '200px', height: '200px', marginBottom: '1.5rem' }}>
            <svg width="200" height="200" className="score-circle-svg">
              <circle cx="100" cy="100" r={radius} className="score-circle-bg" />
              <circle
                cx="100"
                cy="100"
                r={radius}
                className="score-circle-progress"
                stroke={`url(#scoreGlow)`}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
              <defs>
                <linearGradient id="scoreGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1 }}>{score}</span>
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>/100</span>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem 1.25rem', borderRadius: '12px', width: '100%', border: '1px solid var(--panel-border)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Development Level</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: levelMeta.color, margin: '0.25rem 0' }}>{level}</div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              {levelMeta.desc}
            </p>
          </div>
        </div>

        {/* Sub-scores metrics bars */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Sub-dimension Breakdowns</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Energy Score */}
            <div>
              <div className="flex-between mb-1" style={{ fontSize: '0.95rem' }}>
                <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Energy baseline</span>
                <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>{energyScore}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px' }}>
                <div style={{ width: `${energyScore}%`, height: '100%', background: 'linear-gradient(90deg, var(--secondary) 0%, var(--primary) 100%)', borderRadius: '4px', boxShadow: '0 0 10px var(--secondary-glow)' }} />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Correlates to: Sleep hours duration & Exercise aerobic efficiency</div>
            </div>

            {/* Discipline Score */}
            <div>
              <div className="flex-between mb-1" style={{ fontSize: '0.95rem' }}>
                <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Willpower & Discipline</span>
                <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{disciplineScore}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px' }}>
                <div style={{ width: `${disciplineScore}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)', borderRadius: '4px', boxShadow: '0 0 10px var(--primary-glow)' }} />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Correlates to: Focus work consistency & Digital screen restrictions</div>
            </div>

            {/* Mental Balance Score */}
            <div>
              <div className="flex-between mb-1" style={{ fontSize: '0.95rem' }}>
                <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Mental Balance & Focus</span>
                <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{mentalBalanceScore}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px' }}>
                <div style={{ width: `${mentalBalanceScore}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent) 0%, var(--danger) 100%)', borderRadius: '4px', boxShadow: '0 0 10px var(--accent-glow)' }} />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Correlates to: Low algorithmic screen time & Rejuvenating rest cycles</div>
            </div>

            {/* Career Growth Score */}
            <div>
              <div className="flex-between mb-1" style={{ fontSize: '0.95rem' }}>
                <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Career Projections</span>
                <span style={{ fontWeight: 700, color: 'var(--success)' }}>{careerGrowthScore}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px' }}>
                <div style={{ width: `${careerGrowthScore}%`, height: '100%', background: 'linear-gradient(90deg, var(--success) 0%, var(--secondary) 100%)', borderRadius: '4px', boxShadow: '0 0 10px var(--success-glow)' }} />
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Correlates to: Deep skills work time & Willpower indices</div>
            </div>
          </div>
        </div>
      </div>

      {/* Habits Action Plan Recommendations list */}
      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ fontWeight: 800, fontSize: '1.6rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles style={{ color: 'var(--primary)' }} />
          <span>Tactical Recommendations</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {recommendations.map((rec, i) => {
            const isMaintain = rec.direction === 'maintain';
            const isIncrease = rec.direction === 'increase';
            
            return (
              <div
                key={i}
                className="glass-panel"
                style={{
                  padding: '1.5rem 2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  borderLeft: isMaintain
                    ? '4px solid var(--success)'
                    : isIncrease
                    ? '4px solid var(--primary)'
                    : '4px solid var(--warning)'
                }}
              >
                <div style={{ flex: 1, minWidth: '280px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontWeight: 700, fontSize: '1.15rem' }}>{rec.habit}</h3>
                    
                    {isMaintain ? (
                      <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>Maintain</span>
                    ) : isIncrease ? (
                      <span className="badge badge-primary" style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <ArrowUpRight size={10} /> Increase
                      </span>
                    ) : (
                      <span className="badge badge-accent" style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <ArrowDownRight size={10} /> Decrease
                      </span>
                    )}

                    {!isMaintain && (
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {rec.amount}
                      </span>
                    )}
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.4 }}>
                    {rec.why}
                  </p>
                </div>

                <div style={{
                  background: isMaintain ? 'var(--success-glow)' : 'rgba(99, 102, 241, 0.08)',
                  border: '1px dashed var(--panel-border)',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '10px',
                  textAlign: 'center',
                  minWidth: '150px'
                }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Projected Boost</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: isMaintain ? 'var(--success)' : 'var(--primary)' }}>
                    {rec.impact}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Hooks CTAs */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '3rem' }}>
        <button className="btn-primary" onClick={onNavigateToTasks} style={{ padding: '1rem 2rem' }}>
          <CheckSquare size={18} />
          <span>Daily Action Checklist</span>
        </button>

        <button className="btn-secondary" onClick={onNavigateToCoach} style={{ padding: '1rem 2rem' }}>
          <MessageSquare size={18} />
          <span>Consult AI Growth Coach</span>
        </button>
      </div>
    </div>
  );
};
