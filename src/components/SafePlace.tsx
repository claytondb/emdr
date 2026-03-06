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
          <h1 className="phase-title">Create Your Safe Place</h1>
          <p className="phase-subtitle">
            A mental sanctuary you can return to anytime
          </p>
        </div>

        <div className="info-box">
          <p>
            Before processing difficult memories, we'll establish a "safe place" — a real or 
            imaginary location where you feel completely safe, calm, and peaceful. You can 
            return to this place anytime during the session if things feel too intense.
          </p>
        </div>

        <div className="card">
          <div className="form-group">
            <label className="form-label">
              Describe your safe place
            </label>
            <textarea
              className="form-textarea"
              placeholder="A quiet beach at sunset, my grandmother's garden, a cozy cabin in the mountains..."
              value={data.safePlace}
              onChange={(e) => onUpdate({ safePlace: e.target.value })}
              rows={3}
            />
            <p className="form-hint">
              This can be a real place you've been, or an imaginary one
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">
              What do you see there? (optional)
            </label>
            <textarea
              className="form-textarea"
              placeholder="Soft golden light, gentle waves, green trees swaying..."
              value={data.safePlaceImage}
              onChange={(e) => onUpdate({ safePlaceImage: e.target.value })}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              What feeling does this place give you? (optional)
            </label>
            <input
              type="text"
              className="form-input"
              placeholder="Peace, warmth, safety, calm..."
              value={data.safePlaceFeeling}
              onChange={(e) => onUpdate({ safePlaceFeeling: e.target.value })}
            />
          </div>
        </div>

        <div className="card" style={{ background: 'rgba(34, 211, 238, 0.1)', border: '1px solid rgba(34, 211, 238, 0.2)' }}>
          <h3 style={{ marginBottom: '0.75rem', color: 'var(--accent)' }}>💡 Take a moment</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
            Close your eyes. Breathe slowly. Picture yourself in your safe place. 
            Notice the details — the colors, sounds, smells, temperature. Feel the 
            safety and calm wash over you. When you're ready, open your eyes.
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
            Continue →
          </button>
        </div>
      </div>
    </div>
  );
}
