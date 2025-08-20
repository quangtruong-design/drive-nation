'use client';

import React, { useState } from 'react';
import LetsDriveUI from './LetsDriveUI';
import LauncherPlay from './LauncherPlay';
import LauncherNews from './LauncherNews';
import LauncherEvents from './LauncherEvents';
import LauncherMail from './LauncherMail';
import LauncherTrailer from './LauncherTrailer';
import GameArea from './GameArea';
import Tutorial from './Tutorial';

type ScreenType = 'launcher' | 'game-modes' | 'lets-drive' | 'news' | 'events' | 'mail' | 'trailer' | 'game-area' | 'tutorial';

const GameLauncher: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('launcher');
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(1);

  const handleDriveClick = () => {
    setShowTutorial(true);
    setTutorialStep(1);
    setCurrentScreen('game-area');
  };

  const handlePlayClick = () => {
    setShowTutorial(true);
    setTutorialStep(1);
    setCurrentScreen('game-area');
  };

  const handleBackClick = () => {
    setCurrentScreen('launcher');
  };

  const handleNewsClick = () => {
    setCurrentScreen('news');
  };

  const handleEventsClick = () => {
    setCurrentScreen('events');
  };

  const handleMailClick = () => {
    setCurrentScreen('mail');
  };

  const handleTrailerClick = () => {
    setCurrentScreen('trailer');
  };

  const handleTutorialComplete = () => {
    setShowTutorial(false);
    setCurrentScreen('game-area');
  };

  const handleTutorialSkip = () => {
    setShowTutorial(false);
    setCurrentScreen('game-area');
  };

  const handleTutorialNext = () => {
    if (tutorialStep < 7) {
      setTutorialStep(tutorialStep + 1);
    } else {
      handleTutorialComplete();
    }
  };

  const handleTutorialPrevious = () => {
    if (tutorialStep > 1) {
      setTutorialStep(tutorialStep - 1);
    }
  };

  const handleNewsItemClick = (itemId: string) => {
    // Add your news item handling logic here
  };

  const handleGameModeSelect = () => {
    setShowTutorial(true);
    setTutorialStep(1);
    setCurrentScreen('game-area');
  };

  const handleGoToLauncher = () => {
    setCurrentScreen('launcher');
  };

  const handleGoToGameModes = () => {
    setCurrentScreen('game-modes');
  };

  const handleGoToLetsDrive = () => {
    setCurrentScreen('lets-drive');
  };

  return (
    <div className="w-full h-screen">
      {currentScreen === 'launcher' && (
        <LauncherPlay 
          onDriveClick={handleDriveClick} 
          onNewsClick={handleNewsClick}
          onEventsClick={handleEventsClick}
          onMailClick={handleMailClick}
          onTrailerClick={handleTrailerClick}
          onPlayClick={handlePlayClick}
          onGoToLauncher={handleGoToLauncher}
          currentScreen={currentScreen}
        />
      )}
      
      {currentScreen === 'game-modes' && (
        <LetsDriveUI 
          onGameModeSelect={handleGameModeSelect}
          onBackClick={handleBackClick}
          onNewsClick={handleNewsClick}
          onEventsClick={handleEventsClick}
          onMailClick={handleMailClick}
          onTrailerClick={handleTrailerClick}
          onGoToLauncher={handleGoToLauncher}
          onGoToGameArea={() => setCurrentScreen('game-area')}
          currentScreen={currentScreen}
        />
      )}
      
      {currentScreen === 'lets-drive' && (
        <LetsDriveUI 
          onGameModeSelect={handleGameModeSelect}
          onBackClick={() => setCurrentScreen('game-area')}
          onNewsClick={handleNewsClick}
          onEventsClick={handleEventsClick}
          onMailClick={handleMailClick}
          onTrailerClick={handleTrailerClick}
          onGoToLauncher={handleGoToLauncher}
          onGoToGameArea={() => setCurrentScreen('game-area')}
          currentScreen={currentScreen}
        />
      )}
      
      {currentScreen === 'news' && (
        <LauncherNews 
          onNewsItemClick={handleNewsItemClick}
          onGoToEvents={handleEventsClick}
          onGoToLauncher={() => setCurrentScreen('launcher')}
          onGoToGameModes={handleDriveClick}
          onMailClick={handleMailClick}
          onTrailerClick={handleTrailerClick}
          currentScreen={currentScreen}
        />
      )}

      {currentScreen === 'events' && (
        <LauncherEvents 
          onBackToNews={handleNewsClick}
          onGoToLauncher={() => setCurrentScreen('launcher')}
          onGoToGameModes={handleDriveClick}
          onMailClick={handleMailClick}
          onTrailerClick={handleTrailerClick}
          currentScreen={currentScreen}
        />
      )}

      {currentScreen === 'mail' && (
        <LauncherMail
          onGoToLauncher={handleGoToLauncher}
          onGoToGameModes={handleGoToGameModes}
          onNewsClick={handleNewsClick}
          onEventsClick={handleEventsClick}
          currentScreen={currentScreen}
        />
      )}

      {currentScreen === 'trailer' && (
        <LauncherTrailer
          onGoToLauncher={handleGoToLauncher}
          onGoToGameModes={handleGoToGameModes}
          onNewsClick={handleNewsClick}
          onEventsClick={handleEventsClick}
          onMailClick={handleMailClick}
          currentScreen={currentScreen}
        />
      )}

      {currentScreen === 'game-area' && (
        <GameArea
          onNewsClick={handleNewsClick}
          onEventsClick={handleEventsClick}
          onGoToLauncher={handleGoToLauncher}
          onGoToGameModes={handleGoToGameModes}
          onGoToLetsDrive={handleGoToLetsDrive}
          currentScreen={currentScreen}
          showTutorial={showTutorial}
          tutorialStep={tutorialStep}
          onTutorialComplete={handleTutorialComplete}
          onTutorialSkip={handleTutorialSkip}
          onTutorialNext={handleTutorialNext}
          onTutorialPrevious={handleTutorialPrevious}
        />
      )}
    </div>
  );
};

export default GameLauncher;
