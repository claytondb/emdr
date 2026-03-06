interface WelcomeProps {
  onContinue: () => void;
}

export function Welcome({ onContinue }: WelcomeProps) {
  return (
    <div className="phase-screen">
      <div className="container container-narrow">
        <div className="phase-header">
          <span className="phase-icon">🌿</span>
          <h1 className="phase-title">EMDR Self-Guided Session</h1>
          <p className="phase-subtitle">
            A gentle journey toward healing
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>What is EMDR?</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.8 }}>
            Eye Movement Desensitization and Reprocessing (EMDR) is a therapeutic technique 
            that helps process difficult memories and experiences. By following bilateral 
            stimulation (like a moving light) while holding a memory in mind, your brain 
            can reprocess the experience in a healthier way.
          </p>
          <ul className="feature-list">
            <li>Reduces emotional intensity of difficult memories</li>
            <li>Helps your brain process trauma naturally</li>
            <li>Used by therapists worldwide since the 1980s</li>
            <li>You remain in control throughout</li>
          </ul>
        </div>

        <div className="warning-box">
          <p>
            ⚠️ <strong>Important:</strong> This tool is not a replacement for professional therapy. 
            If you're dealing with severe trauma, PTSD, or mental health conditions, please 
            work with a licensed EMDR therapist. Stop immediately if you feel overwhelmed.
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>This Session Includes:</h3>
          <ul className="feature-list">
            <li><strong>Safe Place Visualization</strong> — Create a mental sanctuary</li>
            <li><strong>Target Memory Selection</strong> — Choose what to process</li>
            <li><strong>Bilateral Stimulation</strong> — Follow the moving light</li>
            <li><strong>Check-ins</strong> — Monitor your emotional state</li>
            <li><strong>Closing & Grounding</strong> — Return to the present</li>
          </ul>
        </div>

        <div className="info-box">
          <p>
            <strong>Before you begin:</strong> Find a quiet, comfortable space where you 
            won't be interrupted. Have water nearby. Remember: you can pause or stop at 
            any time.
          </p>
        </div>

        <div className="btn-group">
          <button className="btn btn-primary btn-large" onClick={onContinue}>
            Begin Session →
          </button>
        </div>
      </div>
    </div>
  );
}
