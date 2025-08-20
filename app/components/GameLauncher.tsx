'use client';

import React, { useState } from 'react';
import LetsDriveUI from './LetsDriveUI';
import LauncherPlay from './LauncherPlay';
import LauncherNews from './LauncherNews';
import LauncherEvents from './LauncherEvents';

type ScreenType = 'launcher' | 'game-modes' | 'news' | 'events';

const GameLauncher: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('launcher');

  const handleDriveClick = () => {
    setCurrentScreen('game-modes');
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

  const handleNewsItemClick = (itemId: string) => {
    console.log(`News item clicked: ${itemId}`);
    // Add your news item handling logic here
  };

  const handleGameModeSelect = (mode: string) => {
    console.log(`Starting game mode: ${mode}`);
    // Add your game start logic here
    // This could navigate to the actual game or show a loading screen
  };

  return (
    <div className="w-full h-screen">
      {currentScreen === 'launcher' && (
        <LauncherPlay onDriveClick={handleDriveClick} onNewsClick={handleNewsClick} />
      )}
      
      {currentScreen === 'game-modes' && (
        <LetsDriveUI 
          onGameModeSelect={handleGameModeSelect}
          onBackClick={handleBackClick}
        />
      )}
      
      {currentScreen === 'news' && (
        <LauncherNews 
          onNewsItemClick={handleNewsItemClick}
          onGoToEvents={handleEventsClick}
        />
      )}

      {currentScreen === 'events' && (
        <LauncherEvents 
          onBackToNews={handleNewsClick}
        />
      )}
    </div>
  );
};

export default GameLauncher;
