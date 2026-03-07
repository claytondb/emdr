import type { SessionData } from '../App';

interface TargetMemoryProps {
  data: SessionData;
  onUpdate: (data: Partial<SessionData>) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function TargetMemory({ data, onUpdate, onContinue, onBack }: TargetMemoryProps) {
  const canContinue = data.targetMemory.trim().length > 0;

  return (
    <div className="phase-screen">
      <div className="container container-narrow">
        <div className="phase-header">
          <span className="phase-icon">🎯</span>
          <h1 className="phase-title">Assessment Phase</h1>
          <p className="phase-subtitle">
            Identify your target memory and cognitions
          </p>
        </div>

        <div className="warning-box">
          <p>
            ⚠️ <strong>For self-guided sessions:</strong> Start with a mildly to moderately 
            distressing memory (SUD 3-6). Save highly traumatic memories (SUD 7+) for work 
            with a{' '}
            <a href="https://www.emdria.org/find-an-emdr-therapist/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
              licensed EMDR therapist
            </a>.
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>Target Memory</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            The specific incident or image that represents the issue
          </p>
          <div className="form-group">
            <label className="form-label">
              Briefly describe the memory or experience
            </label>
            <textarea
              className="form-textarea"
              placeholder="A specific moment, situation, or recurring thought that bothers you..."
              value={data.targetMemory}
              onChange={(e) => onUpdate({ targetMemory: e.target.value })}
              rows={3}
            />
            <p className="form-hint">
              Focus on a single specific moment — the "worst part" of the memory
            </p>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>Cognitions</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            The beliefs connected to this memory (
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3122545/" target="_blank" rel="noopener noreferrer" className="link">
              learn more
            </a>
            )
          </p>
          
          <div className="form-group">
            <label className="form-label">
              Negative Cognition (NC)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder='e.g., "I am not good enough", "I am unsafe", "I am powerless"'
              value={data.negativeBeliefs}
              onChange={(e) => onUpdate({ negativeBeliefs: e.target.value })}
            />
            <p className="form-hint">
              The irrational, negative self-belief that feels true when you recall the memory
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">
              Positive Cognition (PC)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder='e.g., "I am worthy", "I am safe now", "I have choices"'
              value={data.positiveBeliefs}
              onChange={(e) => onUpdate({ positiveBeliefs: e.target.value })}
            />
            <p className="form-hint">
              The positive belief you would prefer to have about yourself
            </p>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>
            SUD Scale
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'normal', marginLeft: '0.5rem' }}>
              (Subjective Units of Disturbance)
            </span>
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            When you think of the incident and the negative cognition, how disturbing does it 
            feel <em>right now</em>? (
            <a href="https://www.apa.org/ptsd-guideline/treatments/eye-movement-reprocessing" target="_blank" rel="noopener noreferrer" className="link">
              about SUD
            </a>
            )
          </p>
          
          <div className="form-group">
            <div className="slider-value">{data.emotionIntensity}</div>
            <div className="slider-container">
              <input
                type="range"
                className="slider"
                min="0"
                max="10"
                value={data.emotionIntensity}
                onChange={(e) => onUpdate({ emotionIntensity: Number(e.target.value) })}
              />
              <div className="slider-labels">
                <span>0 (No disturbance)</span>
                <span>10 (Worst possible)</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Body Sensation
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Chest tightness, stomach knot, shoulders, throat..."
              value={data.bodyLocation}
              onChange={(e) => onUpdate({ bodyLocation: e.target.value })}
            />
            <p className="form-hint">
              Where do you feel the disturbance in your body right now?
            </p>
          </div>
        </div>

        {data.emotionIntensity >= 7 && (
          <div className="warning-box" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
            <p style={{ color: '#f87171' }}>
              ⚠️ <strong>High distress detected (SUD {data.emotionIntensity}).</strong> Consider 
              choosing a less intense memory for self-guided work, or working with a professional 
              therapist for this memory.
            </p>
          </div>
        )}

        <div className="info-box">
          <p>
            <strong>Remember:</strong> You can return to your safe place at any time 
            during the session. You are in complete control. Processing typically 
            continues until SUD reaches 0-1.
          </p>
        </div>

        <div className="btn-group">
          <button className="btn btn-secondary" onClick={onBack}>
            ← Back
          </button>
          <button 
            className="btn btn-primary" 
            onClick={onContinue}
            disabled={!canContinue}
          >
            Begin Desensitization →
          </button>
        </div>
      </div>
    </div>
  );
}
