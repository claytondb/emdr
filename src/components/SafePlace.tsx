import type { SessionData } from '../App';

interface SafePlaceProps {
  data: SessionData;
  onUpdate: (data: Partial<SessionData>) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function SafePlace({ data, onUpdate, onContinue, onBack }: SafePlaceProps) {
  const canContinue = data.safePlace.trim().length > 0;

  return (
    <div className="phase-screen">
      <div className="container container-narrow">
        <div className="phase-header">
          <span className="phase-icon">🏡</span>
          <h1 className="phase-title">Resource Installation</h1>
          <p className="phase-subtitle">
            Create your "Safe Place" — a mental sanctuary for self-regulation
          </p>
        </div>

        <div className="info-box">
          <p>
            <strong>Why this matters:</strong> In EMDR, establishing a "safe place" or 
            "calm place" resource is a critical preparation step. Research shows that 
            having a reliable self-soothing resource helps regulate emotional responses 
            during and after processing. (
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5061320/" target="_blank" rel="noopener noreferrer" className="link">
              Learn about Resource Development and Installation
            </a>
            )
          </p>
        </div>

        <div className="card">
          <div className="form-group">
            <label className="form-label">
              Describe your safe place
            </label>
            <textarea
              className="form-textarea"
              placeholder="A quiet beach at sunset, my grandmother's garden, a cozy cabin in the mountains, a peaceful forest clearing..."
              value={data.safePlace}
              onChange={(e) => onUpdate({ safePlace: e.target.value })}
              rows={3}
            />
            <p className="form-hint">
              This can be a real place you've been, or an entirely imaginary one. 
              Choose somewhere you feel completely safe, calm, and at peace.
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">
              What do you see there? (Visual details)
            </label>
            <textarea
              className="form-textarea"
              placeholder="Soft golden light filtering through trees, gentle waves lapping the shore, green hills in the distance..."
              value={data.safePlaceImage}
              onChange={(e) => onUpdate({ safePlaceImage: e.target.value })}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              What feeling or word captures this place?
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Peace, warmth, safety, serenity, calm, protected..."
              value={data.safePlaceFeeling}
              onChange={(e) => onUpdate({ safePlaceFeeling: e.target.value })}
            />
            <p className="form-hint">
              This word becomes your "cue" to quickly return to this feeling
            </p>
          </div>
        </div>

        <div className="card" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
          <h3 style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>💡 Installation Exercise</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1rem' }}>
            Take a moment to strengthen this resource:
          </p>
          <ol style={{ color: 'var(--text-muted)', paddingLeft: '1.25rem', lineHeight: 2 }}>
            <li>Close your eyes and take a slow, deep breath</li>
            <li>Picture yourself in your safe place</li>
            <li>Notice the details — colors, sounds, smells, temperature</li>
            <li>Feel the safety and calm settle into your body</li>
            <li>Say your cue word silently: "<em>{data.safePlaceFeeling || 'safe'}</em>"</li>
            <li>When you're ready, open your eyes</li>
          </ol>
        </div>

        <div className="info-box">
          <p>
            <strong>During processing:</strong> If emotions become too intense, 
            you can press the "🏡 Safe Place" button at any time. Close your eyes, 
            say your cue word, and return to this peaceful place until you feel 
            regulated again.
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
            Continue to Assessment →
          </button>
        </div>
      </div>
    </div>
  );
}
