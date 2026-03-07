import { useState } from 'react';

interface WelcomeProps {
  onContinue: () => void;
}

export function Welcome({ onContinue }: WelcomeProps) {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [acceptedDisclaimer, setAcceptedDisclaimer] = useState(false);

  return (
    <div className="phase-screen">
      <div className="container container-narrow">
        <div className="phase-header">
          <span className="phase-icon">🌿</span>
          <h1 className="phase-title">EMDR Self-Guided Session</h1>
          <p className="phase-subtitle">
            A research-backed approach to processing difficult memories
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>What is EMDR?</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.8 }}>
            Eye Movement Desensitization and Reprocessing (EMDR) is an evidence-based 
            psychotherapy recognized by the{' '}
            <a href="https://www.who.int/publications/i/item/9789241505406" target="_blank" rel="noopener noreferrer" className="link">
              World Health Organization
            </a>{' '}
            and the{' '}
            <a href="https://www.apa.org/ptsd-guideline/treatments/eye-movement-reprocessing" target="_blank" rel="noopener noreferrer" className="link">
              American Psychological Association
            </a>{' '}
            for treating PTSD. Research suggests that bilateral stimulation during memory 
            recall reduces emotional intensity by taxing{' '}
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4387929/" target="_blank" rel="noopener noreferrer" className="link">
              working memory
            </a>.
          </p>
          <ul className="feature-list">
            <li>Reduces vividness and emotional intensity of difficult memories</li>
            <li>Standard bilateral stimulation: ~1 Hz (1 cycle/second)</li>
            <li>Typical set duration: 24-30 seconds</li>
            <li>You remain in control throughout</li>
          </ul>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '1rem' }}>
            <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3122545/" target="_blank" rel="noopener noreferrer" className="link">
              Read more about the EMDR framework →
            </a>
          </p>
        </div>

        <div className="warning-box" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          <p style={{ color: '#f87171', marginBottom: '0.75rem' }}>
            <strong>⚠️ Important Safety Information</strong>
          </p>
          <p style={{ color: '#fca5a5', fontSize: '0.9rem', lineHeight: 1.7 }}>
            Self-guided bilateral stimulation is <strong>NOT recommended</strong> for:
          </p>
          <ul style={{ color: '#fca5a5', fontSize: '0.9rem', marginTop: '0.5rem', paddingLeft: '1.25rem', lineHeight: 1.8 }}>
            <li>Complex trauma or C-PTSD</li>
            <li>Dissociative disorders</li>
            <li>Active suicidal ideation</li>
            <li>Recent acute trauma (within 3 months)</li>
            <li>Psychosis or severe mental illness</li>
            <li>Epilepsy or seizure disorders</li>
          </ul>
          <p style={{ color: '#fca5a5', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            If any apply, please work with a{' '}
            <a href="https://www.emdria.org/find-an-emdr-therapist/" target="_blank" rel="noopener noreferrer" style={{ color: '#fca5a5', textDecoration: 'underline' }}>
              licensed EMDR therapist
            </a>{' '}
            instead.
          </p>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>This Session Follows the 8-Phase Protocol:</h3>
          <ol style={{ color: 'var(--text-muted)', paddingLeft: '1.25rem', lineHeight: 2 }}>
            <li><strong>Preparation</strong> — Safety information (this screen)</li>
            <li><strong>Safe Place</strong> — Resource installation for self-regulation</li>
            <li><strong>Assessment</strong> — Target memory, negative/positive cognitions, SUD rating</li>
            <li><strong>Desensitization</strong> — Bilateral stimulation with check-ins</li>
            <li><strong>Body Scan</strong> — Notice residual tension (integrated into closing)</li>
            <li><strong>Closure</strong> — Grounding and breathing exercises</li>
          </ol>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '1rem' }}>
            <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3122545/" target="_blank" rel="noopener noreferrer" className="link">
              Learn about the 8-phase protocol →
            </a>
          </p>
        </div>

        <div className="info-box">
          <p>
            <strong>Before you begin:</strong> Find a quiet, comfortable space where you 
            won't be interrupted for 20-30 minutes. Have water nearby. Sit upright with 
            your screen at eye level. Remember: you can pause or stop at any time.
          </p>
        </div>

        {!acceptedDisclaimer && (
          <button 
            className="btn btn-secondary btn-large" 
            onClick={() => setShowDisclaimer(true)}
            style={{ width: '100%', marginBottom: '1rem' }}
          >
            View Legal Disclaimer
          </button>
        )}

        <div className="btn-group">
          <button 
            className="btn btn-primary btn-large" 
            onClick={onContinue}
            disabled={!acceptedDisclaimer}
            style={{ opacity: acceptedDisclaimer ? 1 : 0.5 }}
          >
            Begin Session →
          </button>
        </div>

        {!acceptedDisclaimer && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '1rem' }}>
            Please read and accept the disclaimer to continue
          </p>
        )}

        {/* Disclaimer Modal */}
        {showDisclaimer && (
          <div className="checkin-modal">
            <div className="checkin-content" style={{ maxWidth: '600px', maxHeight: '80vh', overflow: 'auto' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>⚖️ Legal Disclaimer</h2>
              
              <div style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                <p style={{ marginBottom: '1rem' }}>
                  <strong>FOR EDUCATIONAL AND INFORMATIONAL PURPOSES ONLY</strong>
                </p>
                
                <p style={{ marginBottom: '1rem' }}>
                  This web application provides general information about bilateral stimulation 
                  techniques based on EMDR (Eye Movement Desensitization and Reprocessing) 
                  principles. It is <strong>not</strong> a substitute for professional medical 
                  advice, diagnosis, or treatment.
                </p>

                <p style={{ marginBottom: '1rem' }}>
                  <strong>NOT MEDICAL ADVICE:</strong> The content provided does not constitute 
                  medical or psychological advice. This tool is not intended to diagnose, treat, 
                  cure, or prevent any disease or mental health condition.
                </p>

                <p style={{ marginBottom: '1rem' }}>
                  <strong>NOT A LICENSED MEDICAL PROCEDURE:</strong> Using this application 
                  does not constitute receiving EMDR therapy. True EMDR therapy must be 
                  administered by a trained, licensed mental health professional who can 
                  properly assess your needs, monitor your responses, and adapt treatment 
                  accordingly.
                </p>

                <p style={{ marginBottom: '1rem' }}>
                  <strong>ASSUMPTION OF RISK:</strong> By using this application, you acknowledge 
                  that processing traumatic or distressing memories can trigger strong emotional 
                  and physical reactions. You assume full responsibility for your use of this tool.
                </p>

                <p style={{ marginBottom: '1rem' }}>
                  <strong>SEEK PROFESSIONAL HELP:</strong> If you are experiencing severe trauma, 
                  PTSD, dissociation, suicidal thoughts, or any mental health crisis, please seek 
                  help from a qualified mental health professional immediately.
                </p>

                <p style={{ marginBottom: '1rem' }}>
                  <strong>EMERGENCY RESOURCES:</strong>
                </p>
                <ul style={{ paddingLeft: '1.25rem', marginBottom: '1rem' }}>
                  <li>National Suicide Prevention Lifeline: 988</li>
                  <li>Crisis Text Line: Text HOME to 741741</li>
                  <li>International Association for Suicide Prevention: <a href="https://www.iasp.info/resources/Crisis_Centres/" target="_blank" rel="noopener noreferrer" className="link">Crisis Centers</a></li>
                </ul>

                <p>
                  <strong>NO WARRANTY:</strong> This application is provided "as is" without 
                  any warranties. The developers are not liable for any damages arising from 
                  your use of this application.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={acceptedDisclaimer}
                    onChange={(e) => setAcceptedDisclaimer(e.target.checked)}
                    style={{ marginTop: '0.25rem' }}
                  />
                  <span style={{ color: 'var(--text)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    I understand that this is for educational purposes only, not medical advice 
                    or a licensed medical procedure. I accept full responsibility for my use of 
                    this tool and will seek professional help if needed.
                  </span>
                </label>
              </div>

              <div className="btn-group" style={{ marginTop: '1.5rem' }}>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowDisclaimer(false)}
                  disabled={!acceptedDisclaimer}
                >
                  I Understand & Accept
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
