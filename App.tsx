import React, { useState } from 'react';
import { TerminalLayout } from './components/terminal/TerminalLayout';
import { BootSequence } from './components/terminal/BootSequence';
import { SystemBootLoader } from './components/terminal/SystemBootLoader';
import { UserSelection } from './components/terminal/UserSelection';
import { GlitchedTransition } from './components/terminal/GlitchedTransition';
import { Hub } from './components/terminal/Hub';
import { Profile } from './components/terminal/Profile';
import { MemoryArchive } from './components/terminal/MemoryArchive';
import { QuestLog } from './components/terminal/QuestLog';
import { GuildNode } from './components/terminal/GuildNode';
import { EasterEgg } from './components/terminal/EasterEgg';

type BootPhase = 'system' | 'user_selection' | 'glitch_transition' | 'sequence' | 'complete';

export default function App() {
  const [bootPhase, setBootPhase] = useState<BootPhase>('system');
  const [currentSection, setCurrentSection] = useState<'hub' | 'profile' | 'memory' | 'quest' | 'guild'>('hub');
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [easterEggSeen, setEasterEggSeen] = useState(false);

  const handleSystemBootComplete = () => {
    setBootPhase('user_selection');
  };

  const handleUserSelectionComplete = () => {
    setBootPhase('glitch_transition');
  };

  const handleGlitchTransitionComplete = () => {
    setBootPhase('sequence');
  };

  const handleBootComplete = () => {
    setBootPhase('complete');
  };

  const handleNavigate = (section: string) => {
    setCurrentSection(section as any);
  };

  const handleBackToHub = () => {
    setCurrentSection('hub');
  };

  const handleAllNodesViewed = () => {
    if (!easterEggSeen) {
      setShowEasterEgg(true);
    }
  };

  const handleEasterEggClose = () => {
    setShowEasterEgg(false);
    setEasterEggSeen(true);
    setCurrentSection('guild'); // Redirect to Guild Node as per "ACCESS GRANTED: GUILD NODE" in script
  };

  if (bootPhase === 'system') {
    return (
      <TerminalLayout>
        <SystemBootLoader onComplete={handleSystemBootComplete} />
      </TerminalLayout>
    );
  }

  if (bootPhase === 'user_selection') {
    return (
      <TerminalLayout>
        <UserSelection onComplete={handleUserSelectionComplete} />
      </TerminalLayout>
    );
  }

  if (bootPhase === 'glitch_transition') {
    return <GlitchedTransition onComplete={handleGlitchTransitionComplete} />;
  }

  if (bootPhase === 'sequence') {
    return (
      <TerminalLayout>
        <BootSequence onComplete={handleBootComplete} />
      </TerminalLayout>
    );
  }

  return (
    <TerminalLayout>
      {showEasterEgg && <EasterEgg onClose={handleEasterEggClose} />}

      <div className="min-h-full w-full flex flex-col">
        {currentSection === 'hub' && <Hub onNavigate={handleNavigate} />}
        {currentSection === 'profile' && <Profile onBack={handleBackToHub} />}
        {currentSection === 'memory' && <MemoryArchive onBack={handleBackToHub} onAllNodesViewed={handleAllNodesViewed} />}
        {currentSection === 'quest' && <QuestLog onBack={handleBackToHub} />}
        {currentSection === 'guild' && <GuildNode onBack={handleBackToHub} />}
      </div>
    </TerminalLayout>
  );
}