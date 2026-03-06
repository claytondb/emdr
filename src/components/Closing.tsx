import { useState, useEffect } from 'react';
import type { SessionData } from '../App';

interface ClosingProps {
  data: SessionData;
  onRestart: () => void;
}

type ClosingPhase = 'summary' | 'grounding' | 'breathing' | 'complete';

export function Closing({ data, onRestart }: ClosingProps) {
  const [phase, setPhase] = useState<ClosingPhase>('summary');
  const [groundingStep, setGroundingStep] = useState(0);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathCount, setBreathCount] = useState(0);

  const groundingSteps = [
    { number: 5, sense: 'things you can SEE' },
    { number: 4, sense: 'things you can TOUCH' },
    { number: 3, sense: 'things you can HEAR' },
    { number: 2, sense: 'things you can SMELL' },
    { number: 1, sense: 'thing you can TASTE' },
  ];

  useEffect(() => {
    if (phase !== 'breathing') return;

    const breathCycle = () => {
      setBreathPhase('inhale');
      
      setTimeout(() => {
        setBreathPhase('hold');
      }, 4000);
      
      setTimeout(() => {
        setBreathPhase('exhale');
      }, 6000);
      
      setTimeout(() => {
        setBreathCount(prev => {
          if (prev >= 2) {
            setPhase('complete');
            return prev;
          }
          return prev + 1;
        });
      }, 10000);
    };

    breathCycle();
    const interval = setInterval(breathCycle, 10000);
    
    return () => clearInterval(interval);
  }, [phase, breathCount]);

  const nextGroundingStep = () => {
    if (groundingStep < groundingSteps.length - 1) {
      setGroundingStep(prev => prev + 1);
    } else {
      setPhase('breathing');
    }
  };

  return (
    <div className="phase-screen">
      <div className="container container-narrow">
        {phase === 'summary' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">✨</span>
              <h1 className="phase-title">Session Complete</h1>
              <p className="phase-subtitle">
                Let's close safely and return to the present
              </p>
            </div>

            <div className="closing-summary">
              <h3 style={{ marginBottom: '1rem' }}>Session Summary</h3>
              
              <div className="summary-item">
                <span className="summary-label">Starting distress</span>
                <span className="summary-value">{data.emotionIntensity} / 10</span>
              </div>
              
              {data.targetMemory && (
                <div className="summary-item">
                  <span className="summary-label">Target memory</span>
                  <span className="summary-value" style={{ 
                    maxWidth: '60%', 
                    textAlign: 'right',
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)'
                  }}>
                    {data.targetMemory.substring(0, 50)}
                    {data.targetMemory.length > 50 ? '...' : ''}
                  </span>
                </div>
              )}
              
              {data.negativeBeliefs && (
                <div className="summary-item">
                  <span className="summary-label">Negative belief</span>
                  <span className="summary-value" style={{ fontSize: '0.9rem' }}>
                    {data.negativeBeliefs}
                  </span>
                </div>
              )}
              
              {data.positiveBeliefs && (
                <div className="summary-item">
                  <span className="summary-label">Positive belief</span>
                  <span className="summary-value" style={{ fontSize: '0.9rem', color: 'var(--success)' }}>
                    {data.positiveBeliefs}
                  </span>
                </div>
              )}
            </div>

            <div className="info-box">
              <p>
                Processing can continue after the session ends. Be gentle with 
                yourself today. Drink water, rest if needed, and notice any 
                shifts in how you feel about the memory.
              </p>
            </div>

            <div className="btn-group">
              <button className="btn btn-primary" onClick={() => setPhase('grounding')}>
                Continue to Grounding →
              </button>
            </div>
          </>
        )}

        {phase === 'grounding' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🌍</span>
              <h1 className="phase-title">5-4-3-2-1 Grounding</h1>
              <p className="phase-subtitle">
                Return to the present moment
              </p>
            </div>

            <div className="grounding-exercise">
              <div className="grounding-number">
                {groundingSteps[groundingStep].number}
              </div>
              <div className="grounding-instruction">
                Name {groundingSteps[groundingStep].number} {groundingSteps[groundingStep].sense}
              </div>
              
              <p style={{ color: 'var(--text-muted)', marginTop: '2rem', marginBottom: '2rem' }}>
                Look around you. Take your time.
              </p>

              <button className="btn btn-primary" onClick={nextGroundingStep}>
                {groundingStep < groundingSteps.length - 1 ? 'Next →' : 'Continue to Breathing →'}
              </button>
            </div>
          </>
        )}

        {phase === 'breathing' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🌬️</span>
              <h1 className="phase-title">Deep Breathing</h1>
              <p className="phase-subtitle">
                Three calming breaths
              </p>
            </div>

            <div className="breathing-container">
              <div className={`breathing-circle ${breathPhase}`}>
                <span className="breathing-text">
                  {breathPhase === 'inhale' && 'Breathe In'}
                  {breathPhase === 'hold' && 'Hold'}
                  {breathPhase === 'exhale' && 'Breathe Out'}
                </span>
              </div>
              
              <p style={{ color: 'var(--text-muted)' }}>
                Breath {breathCount + 1} of 3
              </p>
            </div>
          </>
        )}

        {phase === 'complete' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🌟</span>
              <h1 className="phase-title">You Did It</h1>
              <p className="phase-subtitle">
                Thank you for taking this step for yourself
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '1.125rem', lineHeight: 1.8, color: 'var(--text-muted)' }}>
                Healing is a process. Each session is a step forward, 
                even when it doesn't feel that way. Be patient and 
                compassionate with yourself.
              </p>
            </div>

            <div className="info-box">
              <p>
                <strong>After your session:</strong>
              </p>
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
                <li>Drink plenty of water</li>
                <li>Rest if you feel tired</li>
                <li>Journal any thoughts or insights</li>
                <li>Reach out to support if needed</li>
                <li>Notice any dreams tonight</li>
              </ul>
            </div>

            {data.safePlace && (
              <div className="card" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
                <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>🏡 Your Safe Place</h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  Remember, you can return to <strong>{data.safePlace}</strong> anytime 
                  you need to feel {data.safePlaceFeeling || 'safe and calm'}.
                </p>
              </div>
            )}

            <div className="btn-group">
              <button className="btn btn-primary btn-large" onClick={onRestart}>
                Start New Session
              </button>
            </div>

            <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              If you're struggling, please reach out to a mental health professional.<br />
              Crisis Text Line: Text HOME to 741741
            </p>
          </>
        )}
      </div>
    </div>
  );
}
