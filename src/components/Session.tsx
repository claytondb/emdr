import { useState, useEffect, useRef, useCallback } from 'react';
import type { SessionData } from '../App';

interface SessionProps {
  data: SessionData;
  onUpdate: (data: Partial<SessionData>) => void;
  onComplete: () => void;
  onSafePlace: () => void;
}

type SessionState = 'instructions' | 'processing' | 'paused' | 'checkin';

export function Session({ data, onUpdate, onComplete, onSafePlace }: SessionProps) {
  const [state, setState] = useState<SessionState>('instructions');
  const [position, setPosition] = useState(50);
  const directionRef = useRef<1 | -1>(1);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [setNumber, setSetNumber] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [checkinIntensity, setCheckinIntensity] = useState(data.emotionIntensity);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [setTimeRemaining, setSetTimeRemaining] = useState(0);
  
  // Rotating guidance prompts (therapeutic cues based on EMDR protocol)
  const guidancePrompts = [
    "Follow the light with your eyes...",
    "Hold the memory lightly in awareness",
    "Just notice what comes up",
    "Thoughts, feelings, images, sensations...",
    "You don't need to force anything",
    "Let your mind process naturally",
    "Stay with whatever arises",
    "Breathe naturally and easily",
    "Notice where you feel it in your body",
    "It's safe to feel what you feel",
    "Your brain knows how to heal",
    "Just observe, don't judge",
  ];
  
  // Settings - Research-backed defaults:
  // Standard BLS: ~1 Hz (1 cycle/second), sets of 24 seconds
  // Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC4387929/
  const [speed, setSpeed] = useState(1); // seconds per full cycle (1 Hz)
  const [setDuration, setSetDuration] = useState(24); // seconds per set (standard 24 passes)
  const [dotSize, setDotSize] = useState(40);
  const [dotColor, setDotColor] = useState('#22d3ee');
  const [soundEnabled, setSoundEnabled] = useState(false);
  
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const setElapsedRef = useRef<number>(0); // Accumulated time in current set (ms)

  const playTone = useCallback((pan: number) => {
    if (!soundEnabled) return;
    
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const panNode = ctx.createStereoPanner();
    
    oscillator.type = 'sine';
    oscillator.frequency.value = 440;
    
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    
    panNode.pan.value = pan;
    
    oscillator.connect(gainNode);
    gainNode.connect(panNode);
    panNode.connect(ctx.destination);
    
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.1);
  }, [soundEnabled]);

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const delta = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;
    
    // Update elapsed times
    setElapsedTime(prev => prev + delta / 1000);
    setElapsedRef.current += delta;
    
    // Update time remaining
    const remaining = Math.max(0, setDuration - setElapsedRef.current / 1000);
    setSetTimeRemaining(remaining);
    
    // Cycle guidance prompts every 4 seconds
    const promptIndex = Math.floor(setElapsedRef.current / 4000) % guidancePrompts.length;
    setCurrentPromptIndex(promptIndex);
    
    // Calculate position (0-100)
    const cycleMs = speed * 1000;
    const progress = (delta / cycleMs) * 100;
    
    setPosition(prev => {
      let newPos = prev + progress * directionRef.current;
      
      if (newPos >= 95) {
        directionRef.current = -1;
        playTone(1); // Right ear
        return 95;
      } else if (newPos <= 5) {
        directionRef.current = 1;
        playTone(-1); // Left ear
        return 5;
      }
      
      return newPos;
    });
    
    // Check if set is complete
    if (setElapsedRef.current / 1000 >= setDuration) {
      setState('checkin');
      return;
    }
    
    animationRef.current = requestAnimationFrame(animate);
  }, [speed, setDuration, playTone, guidancePrompts.length]);

  useEffect(() => {
    if (state === 'processing') {
      lastTimeRef.current = 0;
      animationRef.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [state, animate]);

  const startProcessing = () => {
    setElapsedRef.current = 0;
    setState('processing');
  };

  const pauseProcessing = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setState('paused');
  };

  const resumeProcessing = () => {
    setState('processing');
  };

  const handleCheckinContinue = () => {
    onUpdate({ emotionIntensity: checkinIntensity });
    setSetNumber(prev => prev + 1);
    setElapsedRef.current = 0;
    setState('processing');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="session-container">
      {/* Header */}
      <div className="session-header">
        <div>
          <span style={{ color: 'var(--text-muted)', marginRight: '1rem' }}>
            Set {setNumber}
          </span>
          <span className="timer-display">{formatTime(elapsedTime)}</span>
        </div>
        <div className="session-controls">
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setShowSettings(true)}
          >
            ⚙️ Settings
          </button>
          <button 
            className="btn btn-outline btn-sm"
            onClick={onSafePlace}
          >
            🏡 Safe Place
          </button>
        </div>
      </div>

      {/* Main area */}
      <div className="session-main">
        {state === 'instructions' && (
          <div className="instructions-overlay">
            <div className="instructions-content">
              <h2>Ready to Begin</h2>
              <p>
                Follow the moving light with your eyes while holding your target 
                memory lightly in mind. Don't force anything — just notice what 
                comes up: thoughts, feelings, images, body sensations.
              </p>
              <p>
                After each set, we'll check in on your distress level. You can 
                pause anytime or go to your safe place.
              </p>
              <button className="btn btn-primary btn-large" onClick={startProcessing}>
                Start Set {setNumber}
              </button>
            </div>
          </div>
        )}

        <div className="bilateral-line" />
        <div 
          className="bilateral-dot"
          style={{
            left: `${position}%`,
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: `${dotSize}px`,
            height: `${dotSize}px`,
            background: `radial-gradient(circle at 30% 30%, ${dotColor}, ${dotColor}88)`,
            boxShadow: `0 0 30px ${dotColor}, 0 0 60px ${dotColor}44`,
          }}
        />
        
        {/* Guidance overlay during processing */}
        {state === 'processing' && (
          <div className="guidance-overlay">
            <p className="guidance-prompt" key={currentPromptIndex}>
              {guidancePrompts[currentPromptIndex]}
            </p>
            <div className="progress-container">
              <div 
                className="progress-bar"
                style={{ 
                  width: `${((setDuration - setTimeRemaining) / setDuration) * 100}%`,
                  background: dotColor,
                }}
              />
            </div>
            <p className="time-remaining">
              {Math.ceil(setTimeRemaining)}s remaining
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="session-footer">
        {state === 'processing' && (
          <button className="btn btn-secondary" onClick={pauseProcessing}>
            ⏸️ Pause
          </button>
        )}
        {state === 'paused' && (
          <>
            <button className="btn btn-primary" onClick={resumeProcessing}>
              ▶️ Resume
            </button>
            <button className="btn btn-secondary" onClick={onComplete}>
              End Session
            </button>
          </>
        )}
        {state === 'instructions' && (
          <button className="btn btn-secondary" onClick={onComplete}>
            End Session
          </button>
        )}
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <>
          <div className="settings-overlay" onClick={() => setShowSettings(false)} />
          <div className="settings-panel open">
            <div className="settings-header">
              <h3>Settings</h3>
              <button className="settings-close" onClick={() => setShowSettings(false)}>×</button>
            </div>
            
            <div className="form-group">
              <label className="form-label">
                Speed (seconds per cycle)
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', fontWeight: 'normal' }}>
                  Research standard: 1.0s (1 Hz)
                </span>
              </label>
              <input
                type="range"
                className="slider"
                min="0.5"
                max="2"
                step="0.1"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
              <div className="slider-labels">
                <span>Faster (1.2 Hz)</span>
                <span>{speed.toFixed(1)}s</span>
                <span>Slower</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Set duration (seconds)
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', fontWeight: 'normal' }}>
                  Research standard: 24s (24 passes)
                </span>
              </label>
              <input
                type="range"
                className="slider"
                min="15"
                max="45"
                step="3"
                value={setDuration}
                onChange={(e) => setSetDuration(Number(e.target.value))}
              />
              <div className="slider-labels">
                <span>15s</span>
                <span>{setDuration}s</span>
                <span>45s</span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Dot size</label>
              <input
                type="range"
                className="slider"
                min="20"
                max="80"
                value={dotSize}
                onChange={(e) => setDotSize(Number(e.target.value))}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Dot color</label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['#22d3ee', '#8b5cf6', '#34d399', '#f472b6', '#fbbf24', '#ffffff'].map(color => (
                  <button
                    key={color}
                    onClick={() => setDotColor(color)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: color,
                      border: dotColor === color ? '3px solid white' : 'none',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                />
                Enable bilateral audio tones
              </label>
            </div>
          </div>
        </>
      )}

      {/* Check-in Modal - SUD Scale (Subjective Units of Disturbance) */}
      {state === 'checkin' && (
        <div className="checkin-modal">
          <div className="checkin-content">
            <h2>SUD Check-in</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Subjective Units of Disturbance Scale
            </p>
            <p>
              Take a breath. Notice what came up during that set.<br />
              When you think of the target memory now, what's your distress level?
            </p>
            
            <div className="slider-value">{checkinIntensity}</div>
            <div className="slider-container" style={{ marginBottom: '1.5rem' }}>
              <input
                type="range"
                className="slider"
                min="0"
                max="10"
                value={checkinIntensity}
                onChange={(e) => setCheckinIntensity(Number(e.target.value))}
              />
              <div className="slider-labels">
                <span>0 (Neutral)</span>
                <span>10 (Worst possible)</span>
              </div>
            </div>

            <div className="btn-group">
              <button className="btn btn-primary" onClick={handleCheckinContinue}>
                Continue Processing
              </button>
              <button className="btn btn-secondary" onClick={onComplete}>
                End Session
              </button>
            </div>
            
            {checkinIntensity <= 1 && (
              <p style={{ marginTop: '1rem', color: 'var(--success)', fontSize: '0.9rem' }}>
                🎉 Excellent! SUD of 0-1 indicates successful processing. Consider moving 
                to the closing phase.
              </p>
            )}
            {checkinIntensity === 2 && (
              <p style={{ marginTop: '1rem', color: 'var(--success)', fontSize: '0.9rem' }}>
                Great progress! A few more sets may bring this to 0-1.
              </p>
            )}
            {checkinIntensity >= 8 && setNumber >= 3 && (
              <p style={{ marginTop: '1rem', color: 'var(--warning)', fontSize: '0.9rem' }}>
                If distress isn't decreasing, consider ending the session and returning 
                to your safe place. Some memories need professional support.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
