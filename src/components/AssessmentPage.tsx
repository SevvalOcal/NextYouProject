import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

interface AssessmentPageProps {
  onResultsAvailable: () => void;
}

export const AssessmentPage: React.FC<AssessmentPageProps> = ({ onResultsAvailable }) => {
  const { assessment, saveAssessment } = useApp();
  
  // Set local state initialized with existing state or default values
  const [sleep, setSleep] = useState(7);
  const [study, setStudy] = useState(6);
  const [exercise, setExercise] = useState(30);
  const [socialMedia, setSocialMedia] = useState(120);
  const [period, setPeriod] = useState<'1 Month' | '6 Months' | '1 Year' | '5 Years'>('1 Year');

  useEffect(() => {
    if (assessment) {
      setSleep(assessment.sleepHours);
      setStudy(assessment.studyHours);
      setExercise(assessment.exerciseDuration);
      setSocialMedia(assessment.socialMediaUsage);
      setPeriod(assessment.simulationPeriod);
    }
  }, [assessment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAssessment({
      sleepHours: sleep,
      studyHours: study,
      exerciseDuration: exercise,
      socialMediaUsage: socialMedia,
      simulationPeriod: period
    });
    onResultsAvailable();
  };

  // Helper methods to calculate badge style/text on the fly
  const getSleepBadge = (val: number) => {
    if (val >= 7 && val <= 9) return { text: 'Optimal Rest', type: 'badge-excellent' };
    if (val === 6 || val === 10) return { text: 'Suboptimal', type: 'badge-average' };
    return { text: 'High Alert', type: 'badge-danger' };
  };

  const getStudyBadge = (val: number) => {
    if (val >= 5 && val <= 8) return { text: 'Highly Focused', type: 'badge-excellent' };
    if (val > 8 && val <= 10) return { text: 'High Performance', type: 'badge-excellent' };
    if (val > 10) return { text: 'Burnout Danger', type: 'badge-danger' };
    if (val >= 3) return { text: 'Moderate Growth', type: 'badge-average' };
    return { text: 'Stagnation Risk', type: 'badge-danger' };
  };

  const getExerciseBadge = (val: number) => {
    if (val >= 45) return { text: 'High Vitality', type: 'badge-excellent' };
    if (val >= 30) return { text: 'Recommended Activity', type: 'badge-excellent' };
    if (val >= 15) return { text: 'Low Movement', type: 'badge-average' };
    return { text: 'Sedentary State', type: 'badge-danger' };
  };

  const getSocialBadge = (val: number) => {
    if (val <= 45) return { text: 'Digital Master', type: 'badge-excellent' };
    if (val <= 90) return { text: 'Balanced Use', type: 'badge-excellent' };
    if (val <= 180) return { text: 'Heavy Scrolling', type: 'badge-average' };
    return { text: 'Dopamine Drain', type: 'badge-danger' };
  };

  return (
    <div>
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>Habit Assessment</h1>
          <p>Configure your core daily routines to calibrate your future self simulation model.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="grid-2">
          
          {/* Sleep Hours Slider */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="flex-between mb-4">
              <h3 style={{ fontWeight: 700, fontSize: '1.2rem' }}>Sleep Routine</h3>
              <span className={`badge ${getSleepBadge(sleep).type}`}>{getSleepBadge(sleep).text}</span>
            </div>
            <div className="slider-container">
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Duration</span>
                <span className="input-label-value">{sleep} hours</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                className="custom-slider"
                value={sleep}
                onChange={(e) => setSleep(parseFloat(e.target.value))}
              />
              <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>0 hrs</span>
                <span>8 hrs (Recommended)</span>
                <span>15 hrs</span>
              </div>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Sleep powers neuroplasticity, clears metabolic wastes, and resets stress pathways.
            </p>
          </div>

          {/* Study / Work Hours Slider */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="flex-between mb-4">
              <h3 style={{ fontWeight: 700, fontSize: '1.2rem' }}>Study & Work Block</h3>
              <span className={`badge ${getStudyBadge(study).type}`}>{getStudyBadge(study).text}</span>
            </div>
            <div className="slider-container">
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Duration</span>
                <span className="input-label-value">{study} hours</span>
              </div>
              <input
                type="range"
                min="0"
                max="16"
                step="0.5"
                className="custom-slider"
                value={study}
                onChange={(e) => setStudy(parseFloat(e.target.value))}
              />
              <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>0 hrs</span>
                <span>6 hrs (Balanced)</span>
                <span>16 hrs</span>
              </div>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Structured study and skill building expand career options and long-term intellectual capacity.
            </p>
          </div>

          {/* Exercise Duration Slider */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="flex-between mb-4">
              <h3 style={{ fontWeight: 700, fontSize: '1.2rem' }}>Physical Activity</h3>
              <span className={`badge ${getExerciseBadge(exercise).type}`}>{getExerciseBadge(exercise).text}</span>
            </div>
            <div className="slider-container">
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Duration</span>
                <span className="input-label-value">{exercise} minutes</span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                className="custom-slider"
                value={exercise}
                onChange={(e) => setExercise(parseInt(e.target.value))}
              />
              <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>0 min</span>
                <span>30 min (Ideal)</span>
                <span>180 min</span>
              </div>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Exercise releases BDNF, lowers baseline anxiety, raises metabolic threshold and physical energy.
            </p>
          </div>

          {/* Social Media Usage Slider */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="flex-between mb-4">
              <h3 style={{ fontWeight: 700, fontSize: '1.2rem' }}>Social Media & Screen Time</h3>
              <span className={`badge ${getSocialBadge(socialMedia).type}`}>{getSocialBadge(socialMedia).text}</span>
            </div>
            <div className="slider-container">
              <div className="flex-between">
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daily Duration</span>
                <span className="input-label-value">{socialMedia} minutes</span>
              </div>
              <input
                type="range"
                min="0"
                max="480"
                step="10"
                className="custom-slider"
                value={socialMedia}
                onChange={(e) => setSocialMedia(parseInt(e.target.value))}
              />
              <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>0 min</span>
                <span>60 min (Limit)</span>
                <span>480 min</span>
              </div>
            </div>
            <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Excessive scrolling overloads dopamine receptors, decreasing attention span and focus.
            </p>
          </div>

        </div>

        {/* Future simulation period */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '1.5rem' }}>Future Simulation Projections</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {(['1 Month', '6 Months', '1 Year', '5 Years'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  border: period === p ? '2px solid var(--primary)' : '1px solid var(--panel-border)',
                  background: period === p ? 'var(--primary-glow)' : 'rgba(0, 0, 0, 0.15)',
                  color: period === p ? 'var(--text-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: period === p ? '700' : '500',
                  boxShadow: period === p ? '0 0 15px var(--primary-glow)' : 'none',
                  transition: 'all 0.2s ease',
                  textAlign: 'center'
                }}
              >
                {p}
              </button>
            ))}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '1rem', textAlign: 'center' }}>
            NextYou calculates composite scores simulated over {period} using compounding lifestyle equations.
          </p>
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
          <button type="submit" className="btn-primary pulse-glow-animation" style={{ padding: '1rem 3rem' }}>
            <span>Calibrate Future Projections</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};
