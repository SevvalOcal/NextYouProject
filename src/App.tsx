import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { AssessmentPage } from './components/AssessmentPage';
import { ResultsPage } from './components/ResultsPage';
import { AICoachPage } from './components/AICoachPage';
import { DailyTasksPage } from './components/DailyTasksPage';
import { ProfilePage } from './components/ProfilePage';
import { SettingsPage } from './components/SettingsPage';
import { HealthPage } from './components/HealthPage';
import { 
  Brain, 
  Activity, 
  Target, 
  MessageSquare, 
  CheckSquare, 
  User as UserIcon, 
  Settings as SettingsIcon, 
  LogOut,
  Sparkles,
  Heart
} from 'lucide-react';

const mockQuotes = [
  "Your future self is created by what you do today, not tomorrow. Focus on the compound effect.",
  "Discipline is choosing between what you want now and what you want most in the future.",
  "Atomic habits compound over time. Even a 1% daily improvement yields massive lifetime results.",
  "You do not rise to the level of your goals. You fall to the level of your daily routines.",
  "The best way to predict your future self is to actively design it step-by-step.",
  "Consistency beats intensity. Everyday effort is the engine of extraordinary transformation."
];

type ViewType = 'landing' | 'auth' | 'habits' | 'results' | 'coach' | 'tasks' | 'profile' | 'settings' | 'health';

const AppContent: React.FC = () => {
  const { user, assessment, showMotivation, closeMotivationPopup, logout } = useApp();
  const [activeView, setActiveView] = useState<ViewType>('landing');
  const [quote, setQuote] = useState('');

  // Update view automatically if already logged in
  useEffect(() => {
    if (user) {
      if (activeView === 'landing' || activeView === 'auth') {
        setActiveView(assessment ? 'results' : 'habits');
      }
    } else {
      if (activeView !== 'landing' && activeView !== 'auth') {
        setActiveView('landing');
      }
    }
  }, [user]);

  // Set a random quote when motivation popup triggers
  useEffect(() => {
    if (showMotivation) {
      const randomQ = mockQuotes[Math.floor(Math.random() * mockQuotes.length)];
      setQuote(randomQ);
    }
  }, [showMotivation]);

  const handleNavClick = (view: ViewType) => {
    setActiveView(view);
  };

  const handleLogout = () => {
    logout();
    setActiveView('landing');
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'landing':
        return <LandingPage onStart={() => setActiveView(user ? (assessment ? 'results' : 'habits') : 'auth')} />;
      case 'auth':
        return <AuthPage onSuccess={() => setActiveView(assessment ? 'results' : 'habits')} />;
      case 'habits':
        return <AssessmentPage onResultsAvailable={() => setActiveView('results')} />;
      case 'results':
        return (
          <ResultsPage 
            onNavigateToCoach={() => setActiveView('coach')} 
            onNavigateToTasks={() => setActiveView('tasks')} 
            onNavigateToAssessment={() => setActiveView('habits')} 
          />
        );
      case 'coach':
        return <AICoachPage />;
      case 'tasks':
        return <DailyTasksPage onNavigateToAssessment={() => setActiveView('habits')} />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage onResetSuccess={() => setActiveView('landing')} />;
      case 'health':
        return <HealthPage />;
      default:
        return <LandingPage onStart={() => setActiveView('auth')} />;
    }
  };

  return (
    <div className="app-container">
      {/* Background glow filters */}
      <div className="bg-glow-orb bg-glow-orb-1" style={{ opacity: 0.15 }} />
      <div className="bg-glow-orb bg-glow-orb-2" style={{ opacity: 0.15 }} />

      {/* Motivation Popup Modal */}
      {showMotivation && (
        <div className="popup-overlay">
          <div className="glass-panel popup-card">
            <div className="brand-logo-glow float-animation">
              <Sparkles size={24} />
            </div>
            
            <h2 className="text-gradient-primary" style={{ fontWeight: 800 }}>Welcome to NextYou</h2>
            
            <div style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '1.1rem', margin: '1rem 0', lineHeight: 1.5 }}>
              "{quote}"
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Your future projection dashboard has successfully loaded. Let's calibrate your potential.
            </p>

            <button className="btn-primary mt-4" style={{ width: '100%' }} onClick={closeMotivationPopup}>
              <span>Initialize Simulation</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Sidebar Navigation - Show only if logged in */}
      {user && (
        <aside className="navbar-sidebar">
          <div>
            <div className="brand-container" onClick={() => handleNavClick('results')}>
              <div className="brand-logo-glow">
                <Brain size={20} />
              </div>
              <span className="brand-name brand-name-text">Next<span className="text-gradient-primary">You</span></span>
            </div>

            <nav className="nav-links">
              <div 
                className={`nav-item ${activeView === 'habits' ? 'active' : ''}`}
                onClick={() => handleNavClick('habits')}
              >
                <Activity size={18} />
                <span>Assessment</span>
              </div>

              <div 
                className={`nav-item ${activeView === 'results' ? 'active' : ''}`}
                onClick={() => handleNavClick('results')}
              >
                <Target size={18} />
                <span>Simulation</span>
              </div>

              <div 
                className={`nav-item ${activeView === 'coach' ? 'active' : ''}`}
                onClick={() => handleNavClick('coach')}
              >
                <MessageSquare size={18} />
                <span>AI Coach</span>
              </div>

              <div 
                className={`nav-item ${activeView === 'tasks' ? 'active' : ''}`}
                onClick={() => handleNavClick('tasks')}
              >
                <CheckSquare size={18} />
                <span>Daily Tasks</span>
              </div>

              <div 
                className={`nav-item ${activeView === 'health' ? 'active' : ''}`}
                onClick={() => handleNavClick('health')}
              >
                <Heart size={18} />
                <span>Health & Nutrition</span>
              </div>

              <div 
                className={`nav-item ${activeView === 'profile' ? 'active' : ''}`}
                onClick={() => handleNavClick('profile')}
              >
                <UserIcon size={18} />
                <span>Profile</span>
              </div>

              <div 
                className={`nav-item ${activeView === 'settings' ? 'active' : ''}`}
                onClick={() => handleNavClick('settings')}
              >
                <SettingsIcon size={18} />
                <span>Settings</span>
              </div>
            </nav>
          </div>

          <div style={{ marginTop: 'auto' }}>
            {/* User widget capsule */}
            <div className="user-pill mb-4 brand-name-text" style={{ fontSize: '0.85rem' }}>
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Lvl {user.levelNumber} {user.level}</div>
              </div>
            </div>

            <div className="nav-item brand-name-text" onClick={handleLogout} style={{ color: 'var(--danger)' }}>
              <LogOut size={18} />
              <span>Log out</span>
            </div>
          </div>
        </aside>
      )}

      {/* Top bar for landing / unauthenticated views */}
      {!user && (
        <header style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '70px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 2.5rem',
          zIndex: 50
        }}>
          <div className="brand-container" onClick={() => handleNavClick('landing')} style={{ margin: 0 }}>
            <div className="brand-logo-glow">
              <Brain size={20} />
            </div>
            <span className="brand-name">Next<span className="text-gradient-primary">You</span></span>
          </div>

          <div>
            {activeView === 'landing' ? (
              <button className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }} onClick={() => setActiveView('auth')}>
                Start Now
              </button>
            ) : (
              <button className="btn-secondary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }} onClick={() => setActiveView('landing')}>
                Back to Home
              </button>
            )}
          </div>
        </header>
      )}

      {/* Main View Area */}
      <main className="main-content" style={{ marginTop: !user ? '70px' : '0' }}>
        {renderActiveView()}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

export default App;
