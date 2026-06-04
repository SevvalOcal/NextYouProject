import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Save, Trash2, ShieldAlert, Check } from 'lucide-react';

interface SettingsPageProps {
  onResetSuccess: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onResetSuccess }) => {
  const { user, setTheme, theme, updateUserProfile, resetAllData } = useApp();
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [gender, setGender] = useState(user?.gender || 'Not specified');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(name, email, gender);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleReset = () => {
    if (resetConfirm) {
      resetAllData();
      onResetSuccess();
    } else {
      setResetConfirm(true);
      setTimeout(() => setResetConfirm(false), 5000); // Reset confirmation state after 5s
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>System Settings</h1>
          <p>Manage your account parameters, workspace layout themes, and data states.</p>
        </div>
      </div>

      <div className="grid-2">
        
        {/* Account Settings */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Account Information</h3>
          
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="input-group">
              <label className="input-label">
                <span>Display Name</span>
              </label>
              <input
                type="text"
                required
                className="glass-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label">
                <span>Email Address</span>
              </label>
              <input
                type="email"
                required
                className="glass-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label">
                <span>Gender Profile</span>
              </label>
              <select
                className="glass-input"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                style={{ background: 'rgba(10, 11, 18, 0.9)', color: 'var(--text-primary)' }}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <button type="submit" className="btn-primary">
                <Save size={16} />
                <span>Save Profile</span>
              </button>
              
              {saveSuccess && (
                <span style={{ color: 'var(--success)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Check size={16} /> Profile parameters saved successfully.
                </span>
              )}
            </div>
          </form>
        </div>

        {/* System & Layout Preferences */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Theme Preferences */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Display Mode</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Configure your visual workspace. Dark mode is enabled by default to protect circadian health.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                className={`btn-secondary ${theme === 'dark' ? 'active-theme-btn' : ''}`}
                onClick={() => setTheme('dark')}
                style={{
                  flex: 1,
                  display: 'flex',
                  gap: '0.5rem',
                  borderColor: theme === 'dark' ? 'var(--primary)' : 'var(--panel-border)',
                  background: theme === 'dark' ? 'rgba(99, 102, 241, 0.12)' : 'rgba(0,0,0,0.1)'
                }}
              >
                <Moon size={18} style={{ color: theme === 'dark' ? 'var(--primary)' : 'var(--text-muted)' }} />
                <span>Dark Default</span>
              </button>

              <button
                className={`btn-secondary ${theme === 'light' ? 'active-theme-btn' : ''}`}
                onClick={() => setTheme('light')}
                style={{
                  flex: 1,
                  display: 'flex',
                  gap: '0.5rem',
                  borderColor: theme === 'light' ? 'var(--primary)' : 'var(--panel-border)',
                  background: theme === 'light' ? 'rgba(99, 102, 241, 0.12)' : 'rgba(0,0,0,0.1)'
                }}
              >
                <Sun size={18} style={{ color: theme === 'light' ? 'var(--primary)' : 'var(--text-muted)' }} />
                <span>Light Theme</span>
              </button>
            </div>
          </div>

          {/* Database Control Center */}
          <div className="glass-panel" style={{ padding: '2rem', borderColor: resetConfirm ? 'var(--danger)' : 'var(--panel-border)' }}>
            <h3 style={{ fontWeight: 700, marginBottom: '1rem' }}>Danger Zone</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Erase all active cache parameters including user profile, achievements, daily logs, and streak metrics.
            </p>

            {resetConfirm && (
              <div style={{
                background: 'rgba(244, 63, 94, 0.12)',
                border: '1px solid rgba(244, 63, 94, 0.3)',
                borderRadius: '8px',
                padding: '0.75rem 1rem',
                color: 'var(--danger)',
                fontSize: '0.8rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <ShieldAlert size={16} style={{ flexShrink: 0 }} />
                <span>Double click to confirm. This action is permanent.</span>
              </div>
            )}

            <button
              onClick={handleReset}
              className="btn-secondary"
              style={{
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
                background: 'rgba(244, 63, 94, 0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Trash2 size={16} />
              <span>{resetConfirm ? 'Double Click to Reset Everything' : 'Purge All Database Records'}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
