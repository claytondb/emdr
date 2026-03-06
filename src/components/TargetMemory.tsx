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
          <h1 className="phase-title">Target Memory</h1>
          <p className="phase-subtitle">
            Choose what you'd like to process today
          </p>
        </div>

        <div className="warning-box">
          <p>
            ⚠️ For self-guided sessions, start with a mildly to moderately distressing 
            memory (3-6 on a scale of 10). Save highly traumatic memories for work 
            with a professional therapist.
          </p>
        </div>

        <div className="card">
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
              You don't need to write every detail — just enough to identify it
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">
              Negative belief about yourself (optional)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder='e.g., "I am not good enough", "I am unsafe", "I am powerless"'
              value={data.negativeBeliefs}
              onChange={(e) => onUpdate({ negativeBeliefs: e.target.value })}
            />
            <p className="form-hint">
              What does this memory make you believe about yourself?
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">
              Positive belief you'd prefer (optional)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder='e.g., "I am worthy", "I am safe now", "I have choices"'
              value={data.positiveBeliefs}
              onChange={(e) => onUpdate({ positiveBeliefs: e.target.value })}
            />
            <p className="form-hint">
              What would you like to believe instead?
            </p>
          </div>
        </div>

        <div className="card">
          <div className="form-group">
            <label className="form-label">
              Current distress level (0-10)
            </label>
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
                <span>0 (No distress)</span>
                <span>10 (Extreme)</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Where do you feel it in your body? (optional)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Chest, stomach, shoulders, throat..."
              value={data.bodyLocation}
              onChange={(e) => onUpdate({ bodyLocation: e.target.value })}
            />
          </div>
        </div>

        <div className="info-box">
          <p>
            <strong>Remember:</strong> You can return to your safe place at any time 
            during the session. You are in complete control.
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
            Begin Processing →
          </button>
        </div>
      </div>
    </div>
  );
}
