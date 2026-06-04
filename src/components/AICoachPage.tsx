import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Send, Sparkles, Brain } from 'lucide-react';

export const AICoachPage: React.FC = () => {
  const { chatHistory, sendMessageToCoach, simulation } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Automatically scroll message window to bottom when new items arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);

  // Simulate AI Coach typing indicator when user sends a message
  useEffect(() => {
    if (chatHistory.length > 0) {
      const lastMsg = chatHistory[chatHistory.length - 1];
      if (lastMsg.sender === 'user') {
        setIsTyping(true);
        const timer = setTimeout(() => {
          setIsTyping(false);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [chatHistory]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    sendMessageToCoach(input);
    setInput('');
  };

  const handlePresetClick = (question: string) => {
    sendMessageToCoach(question);
  };

  return (
    <div>
      <div className="dashboard-header">
        <div className="header-title-desc">
          <h1>AI Growth Coach</h1>
          <p>Consult with your personal cognitive-behavioral coach to optimize your routines.</p>
        </div>
      </div>

      <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'stretch' }}>
        
        {/* Chat Interface */}
        <div className="glass-panel chat-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--panel-border)' }}>
            <div className="brand-logo-glow" style={{ width: '30px', height: '30px' }}>
              <Brain size={16} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>NextYou Coach</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }} />
                Online & Analyzing
              </div>
            </div>
          </div>

          {/* History */}
          <div className="chat-history" ref={scrollRef}>
            {chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`message-bubble ${
                  msg.sender === 'user' ? 'message-user' : 'message-coach'
                }`}
              >
                <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                <div style={{
                  fontSize: '0.65rem',
                  opacity: 0.6,
                  textAlign: 'right',
                  marginTop: '0.4rem',
                  color: msg.sender === 'user' ? 'white' : 'var(--text-secondary)'
                }}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="message-bubble message-coach" style={{ padding: '0.75rem 1.25rem', width: '70px' }}>
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            )}
          </div>

          {/* Suggestions footer */}
          <div style={{ padding: '0.75rem 1.5rem', display: 'flex', gap: '0.5rem', overflowX: 'auto', borderTop: '1px solid var(--panel-border)', background: 'rgba(0,0,0,0.1)' }}>
            <button
              onClick={() => handlePresetClick('How can I improve my overall habits?')}
              className="btn-secondary"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '20px', whiteSpace: 'nowrap' }}
            >
              How can I improve?
            </button>
            <button
              onClick={() => handlePresetClick('How can I increase my discipline score?')}
              className="btn-secondary"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '20px', whiteSpace: 'nowrap' }}
            >
              Increase discipline
            </button>
            <button
              onClick={() => handlePresetClick('Why is my Future Score low right now?')}
              className="btn-secondary"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '20px', whiteSpace: 'nowrap' }}
            >
              Why is my score low?
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--panel-border)' }}>
            <input
              type="text"
              placeholder="Ask anything about habits, sleep schedules, cognitive focus..."
              className="glass-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" className="btn-primary" style={{ padding: '0 1.5rem' }} disabled={isTyping || !input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>

        {/* Coach Bio Sidebar info */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '1.2rem' }}>Coach Profile</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.4 }}>
              The AI Coach uses behavioral psychology metrics to analyze habits, sleep architecture, and screen fatigue.
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--panel-border)', paddingTop: '1.5rem' }}>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={16} style={{ color: 'var(--primary)' }} />
              Active Context
            </h4>
            
            {simulation ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div className="flex-between" style={{ fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Projected Score:</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{simulation.score}/100</span>
                </div>
                <div className="flex-between" style={{ fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Dev Level:</span>
                  <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>{simulation.level}</span>
                </div>
                <div className="flex-between" style={{ fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Discipline:</span>
                  <span style={{ fontWeight: 700 }}>{simulation.disciplineScore}%</span>
                </div>
                <div className="flex-between" style={{ fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Mental Balance:</span>
                  <span style={{ fontWeight: 700 }}>{simulation.mentalBalanceScore}%</span>
                </div>
              </div>
            ) : (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No habit context loaded yet. Complete the assessment.</span>
            )}
          </div>

          <div style={{ borderTop: '1px solid var(--panel-border)', paddingTop: '1.5rem' }}>
            <h4 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.5rem' }}>Focus Topics</h4>
            <ul style={{ paddingLeft: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <li>Circadian rhythm hacks</li>
              <li>Frictionless workout creation</li>
              <li>Dopamine detox plans</li>
              <li>Deep work productivity grids</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
