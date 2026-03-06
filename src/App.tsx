import { useState } from 'react';
import { Welcome } from './components/Welcome';
import { SafePlace } from './components/SafePlace';
import { TargetMemory } from './components/TargetMemory';
import { Session } from './components/Session';
import { Closing } from './components/Closing';
import './App.css';

export type Phase = 'welcome' | 'safe-place' | 'target' | 'session' | 'closing';

export interface SessionData {
  safePlace: string;
  safePlaceImage: string;
  safePlaceFeeling: string;
  targetMemory: string;
  negativeBeliefs: string;
  positiveBeliefs: string;
  emotionIntensity: number;
  bodyLocation: string;
}

function App() {
  const [phase, setPhase] = useState<Phase>('welcome');
  const [sessionData, setSessionData] = useState<SessionData>({
    safePlace: '',
    safePlaceImage: '',
    safePlaceFeeling: '',
    targetMemory: '',
    negativeBeliefs: '',
    positiveBeliefs: '',
    emotionIntensity: 5,
    bodyLocation: '',
  });

  const updateSessionData = (data: Partial<SessionData>) => {
    setSessionData(prev => ({ ...prev, ...data }));
  };

  return (
    <div className="app">
      {phase === 'welcome' && (
        <Welcome onContinue={() => setPhase('safe-place')} />
      )}
      {phase === 'safe-place' && (
        <SafePlace 
          data={sessionData}
          onUpdate={updateSessionData}
          onContinue={() => setPhase('target')}
          onBack={() => setPhase('welcome')}
        />
      )}
      {phase === 'target' && (
        <TargetMemory
          data={sessionData}
          onUpdate={updateSessionData}
          onContinue={() => setPhase('session')}
          onBack={() => setPhase('safe-place')}
        />
      )}
      {phase === 'session' && (
        <Session
          data={sessionData}
          onUpdate={updateSessionData}
          onComplete={() => setPhase('closing')}
          onSafePlace={() => setPhase('safe-place')}
        />
      )}
      {phase === 'closing' && (
        <Closing
          data={sessionData}
          onRestart={() => {
            setPhase('welcome');
            setSessionData({
              safePlace: '',
              safePlaceImage: '',
              safePlaceFeeling: '',
              targetMemory: '',
              negativeBeliefs: '',
              positiveBeliefs: '',
              emotionIntensity: 5,
              bodyLocation: '',
            });
          }}
        />
      )}
    </div>
  );
}

export default App;
