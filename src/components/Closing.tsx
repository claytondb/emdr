import { useState, useEffect } from 'react';
import type { SessionData } from '../App';

interface ClosingProps {
  data: SessionData;
  onRestart: () => void;
}

type ClosingPhase = 'bodyscan' | 'summary' | 'grounding' | 'breathing' | 'complete';

export function Closing({ data, onRestart }: ClosingProps) {
  const [phase, setPhase] = useState<ClosingPhase>('bodyscan');
  const [groundingStep, setGroundingStep] = useState(0);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathCount, setBreathCount] = useState(0);
  const [bodyTension, setBodyTension] = useState('');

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
        
        {/* Body Scan Phase */}
        {phase === 'bodyscan' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🧘</span>
              <h1 className="phase-title">Body Scan</h1>
              <p className="phase-subtitle">
                Phase 6 of EMDR: Check for residual tension
              </p>
            </div>

            <div className="info-box">
              <p>
                The body scan is an important part of EMDR closure. Traumatic memories 
                are often stored in the body, so we check for any remaining physical 
                sensations. (
                <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3122545/" target="_blank" rel="noopener noreferrer" className="link">
                  Learn about the body scan phase
                </a>
                )
              </p>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Scan Your Body</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                Close your eyes. Bring the target memory to mind. Starting from the top 
                of your head, slowly scan down through your body to your toes. Notice any 
                areas of tension, discomfort, or unusual sensation.
              </p>
              
              <div className="form-group">
                <label className="form-label">
                  Do you notice any tension or discomfort?
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="None, or describe location: shoulders, chest, stomach..."
                  value={bodyTension}
                  onChange={(e) => setBodyTension(e.target.value)}
                />
                <p className="form-hint">
                  If clear (no tension), processing is considered complete. If tension 
                  remains, note it — this may need additional processing in future sessions.
                </p>
              </div>
            </div>

            <div className="btn-group">
              <button className="btn btn-primary" onClick={() => setPhase('summary')}>
                Continue to Summary →
              </button>
            </div>
          </>
        )}

        {/* Summary Phase */}
        {phase === 'summary' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">✨</span>
              <h1 className="phase-title">Session Summary</h1>
              <p className="phase-subtitle">
                Closure phase: Return safely to the present
              </p>
            </div>

            <div className="closing-summary">
              <h3 style={{ marginBottom: '1rem' }}>Your Session</h3>
              
              <div className="summary-item">
                <span className="summary-label">Starting SUD</span>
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
                  <span className="summary-label">Negative Cognition</span>
                  <span className="summary-value" style={{ fontSize: '0.9rem' }}>
                    {data.negativeBeliefs}
                  </span>
                </div>
              )}
              
              {data.positiveBeliefs && (
                <div className="summary-item">
                  <span className="summary-label">Positive Cognition</span>
                  <span className="summary-value" style={{ fontSize: '0.9rem', color: 'var(--success)' }}>
                    {data.positiveBeliefs}
                  </span>
                </div>
              )}

              {bodyTension && bodyTension.toLowerCase() !== 'none' && (
                <div className="summary-item">
                  <span className="summary-label">Residual tension</span>
                  <span className="summary-value" style={{ fontSize: '0.9rem', color: 'var(--warning)' }}>
                    {bodyTension}
                  </span>
                </div>
              )}
            </div>

            <div className="info-box">
              <p>
                <strong>Processing continues after sessions.</strong> Research shows that 
                memory reconsolidation can continue for hours or days after EMDR. Be gentle 
                with yourself. Notice any shifts in how you feel about the memory, and 
                pay attention to dreams.
              </p>
            </div>

            <div className="btn-group">
              <button className="btn btn-primary" onClick={() => setPhase('grounding')}>
                Continue to Grounding →
              </button>
            </div>
          </>
        )}

        {/* Grounding Phase */}
        {phase === 'grounding' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🌍</span>
              <h1 className="phase-title">5-4-3-2-1 Grounding</h1>
              <p className="phase-subtitle">
                A research-backed technique to return to the present (
                <a href="https://www.ptsduk.org/grounding-techniques/" target="_blank" rel="noopener noreferrer" className="link" style={{ color: 'inherit' }}>
                  learn more
                </a>
                )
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
                Look around you. Take your time. Say them out loud if you can.
              </p>

              <button className="btn btn-primary" onClick={nextGroundingStep}>
                {groundingStep < groundingSteps.length - 1 ? 'Next →' : 'Continue to Breathing →'}
              </button>
            </div>
          </>
        )}

        {/* Breathing Phase */}
        {phase === 'breathing' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🌬️</span>
              <h1 className="phase-title">Deep Breathing</h1>
              <p className="phase-subtitle">
                Three calming breaths to regulate your nervous system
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

        {/* Complete Phase */}
        {phase === 'complete' && (
          <>
            <div className="phase-header">
              <span className="phase-icon">🌟</span>
              <h1 className="phase-title">Session Complete</h1>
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
                <li>Journal any thoughts, images, or insights</li>
                <li>Notice your dreams tonight — they may relate to processing</li>
                <li>Reach out to support if difficult feelings arise</li>
              </ul>
            </div>

            {data.safePlace && (
              <div className="card" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
                <h3 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>🏡 Your Safe Place</h3>
                <p style={{ color: 'var(--text-muted)' }}>
                  Remember, you can return to <strong>{data.safePlace}</strong> anytime 
                  you need to feel {data.safePlaceFeeling || 'safe and calm'}. Just close 
                  your eyes and say your cue word.
                </p>
              </div>
            )}

            <div className="btn-group">
              <button className="btn btn-primary btn-large" onClick={onRestart}>
                Start New Session
              </button>
            </div>

            <div style={{ textAlign: 'center', marginTop: '2rem', padding: '1rem', background: 'var(--surface)', borderRadius: '0.75rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                <strong>Need professional support?</strong>
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                <a href="https://www.emdria.org/find-an-emdr-therapist/" target="_blank" rel="noopener noreferrer" className="link">
                  Find an EMDR Therapist (EMDRIA)
                </a>
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                Crisis Text Line: Text HOME to 741741<br />
                National Suicide Prevention: 988
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
