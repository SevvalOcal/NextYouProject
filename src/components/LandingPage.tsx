import React from 'react';
import { Shield, Brain, Zap, Target, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '4rem' }}>
      {/* Decorative Orbs */}
      <div className="bg-glow-orb bg-glow-orb-1" />
      <div className="bg-glow-orb bg-glow-orb-2" />

      {/* Hero Section */}
      <div className="landing-hero">
        <div className="badge badge-primary float-animation mb-4">
          <Zap size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          <span>V1.0.0 Release - AI Core Active</span>
        </div>
        
        <h1>
          Visualize Your <br />
          <span className="text-gradient-primary">Future Self</span> In Real-Time
        </h1>
        
        <p>
          NextYou uses advanced algorithms to project how your daily sleep, work, exercise, and social media habits will shape your future score, energy, and mental health.
        </p>

        <div className="mt-6">
          <button className="btn-primary pulse-glow-animation" onClick={onStart}>
            <span>Start Your Assessment</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Interactive Visualizer Card Mockup */}
      <div className="glass-panel" style={{ maxWidth: '800px', margin: '3rem auto', padding: '2rem', zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--panel-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }} />
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>future-simulation-sandbox.v1</div>
        </div>

        <div className="grid-2">
          <div>
            <h4 style={{ marginBottom: '1rem', fontWeight: 600 }}>Standard Routine (60% Potential)</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Social Media: 3 hours</div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '4px' }}>
                  <div style={{ width: '70%', height: '100%', background: 'var(--danger)', borderRadius: '2px' }} />
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Exercise: 10 minutes</div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '4px' }}>
                  <div style={{ width: '20%', height: '100%', background: 'var(--warning)', borderRadius: '2px' }} />
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderLeft: '1px dashed var(--panel-border)', paddingLeft: '1.5rem' }}>
            <h4 className="text-gradient-cyan" style={{ marginBottom: '1rem', fontWeight: 700 }}>Optimized Routine (94% Elite Self)</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Social Media: 45 minutes</div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '4px' }}>
                  <div style={{ width: '100%', height: '100%', background: 'var(--success)', borderRadius: '2px' }} />
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Exercise: 45 minutes</div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '4px' }}>
                  <div style={{ width: '100%', height: '100%', background: 'var(--success)', borderRadius: '2px' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Core Features Block */}
      <div style={{ margin: '5rem 0' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontWeight: 800, fontSize: '2rem' }}>How NextYou Powers Your Growth</h2>
        
        <div className="grid-3">
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="brand-logo-glow" style={{ marginBottom: '1.25rem' }}>
              <Brain size={20} />
            </div>
            <h3 style={{ marginBottom: '0.75rem', fontWeight: 700 }}>1. Audit Habits</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Input your sleep, exercise, social media, and study durations through visual, fluid sliders.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="brand-logo-glow" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, var(--secondary) 0%, var(--accent) 100%)' }}>
              <Target size={20} />
            </div>
            <h3 style={{ marginBottom: '0.75rem', fontWeight: 700 }}>2. Simulate Future</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Our engine visualizes sub-scores: energy, discipline, mental balance, and projects recommendations.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="brand-logo-glow" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, var(--accent) 0%, var(--primary) 100%)' }}>
              <Shield size={20} />
            </div>
            <h3 style={{ marginBottom: '0.75rem', fontWeight: 700 }}>3. Act & Master</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Complete personalized tasks, build daily completion streaks, unlock badges, and consult the AI Coach.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
