'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import StatsCard from './ui/StatsCard';
import BackButton from './ui/BackButton';
import LetsDriveCard from './ui/LetsDriveCard';
import GarageCard from './ui/GarageCard';
import GiftDropCard from './ui/GiftDropCard';
import NewsCard from './ui/NewsCard';
import AchievementCard from './ui/AchievementCard';
import FaqCard from './ui/FaqCard';
import SettingsCard from './ui/SettingsCard';
import TimeCard from './ui/TimeCard';
import Tutorial from './Tutorial';

interface GameAreaProps {
  onNewsClick: () => void;
  onEventsClick: () => void;
  onGoToLauncher: () => void;
  onGoToGameModes: () => void;
  onGoToLetsDrive: () => void;
  currentScreen: string;
  showTutorial?: boolean;
  tutorialStep?: number;
  onTutorialComplete?: () => void;
  onTutorialSkip?: () => void;
  onTutorialNext?: () => void;
  onTutorialPrevious?: () => void;
}

const GameArea: React.FC<GameAreaProps> = ({
  onNewsClick,
  onEventsClick,
  onGoToLauncher,
  onGoToGameModes,
  onGoToLetsDrive,
  currentScreen,
  showTutorial = false,
  tutorialStep = 1,
  onTutorialComplete,
  onTutorialSkip,
  onTutorialNext,
  onTutorialPrevious
}) => {
  const handleBackClick = () => {
    onGoToGameModes();
  };

  const handleLetsDriveClick = () => {
    onGoToLetsDrive();
  };

  // Handle Esc key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onGoToLauncher();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onGoToLauncher]);

  return (
    <div className="relative w-full h-screen bg-black overflow-y-auto no-scrollbar z-30">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/game-area-backround.svg"
          alt="Game Area Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Section 1: StatsCard Section */}
      <div className="relative w-full h-15 flex items-center justify-end pr-8 pt-4">
        <StatsCard />
      </div>

      {/* Section 2: Main Cards Section */}
      <div className="relative w-full min-h-[500px] flex items-center justify-center py-5">
        <div className="flex items-start justify-center gap-4">
          {/* Left Column */}
          <div className="flex flex-col gap-4 w-[280px]">
            <GarageCard 
              onClick={() => console.log('Garage clicked!')}
              className="w-[280px] h-[300px]"
              data-tutorial-target="garage-card"
            />
            <div className="flex justify-end">
              <FaqCard 
                onClick={() => console.log('FAQ clicked!')}
                className="w-[190px] h-[230px]"
                data-tutorial-target="faq-card"
              />
            </div>
          </div>
          {/* Middle Column */}
          <div className="flex flex-col gap-4 w-[600px]">
            <LetsDriveCard 
              onClick={handleLetsDriveClick}
              className="w-[600px] h-[300px]"
              data-tutorial-target="lets-drive-card"
            />
            <div className="flex gap-4">
              <NewsCard 
                onClick={() => console.log('News clicked!')}
                className="w-[400px] h-[280px]"
                data-tutorial-target="news-card"
              />
              <AchievementCard 
                onClick={() => console.log('Achievement clicked!')}
                className="w-[190px] h-[230px]"
                data-tutorial-target="achievement-card"
              />
            </div>
          </div>
          {/* Right Column */}
          <div className="flex flex-col gap-4">
            <GiftDropCard 
              onClick={() => console.log('Gift Drop clicked!')}
              className="w-[280px] h-[300px]"
              data-tutorial-target="gift-drop-card"
            />
            <div className="flex flex-col gap-4" data-tutorial-target="settings-time-cards">
              <SettingsCard 
                onClick={() => console.log('Settings clicked!')}
                className="w-[190px] h-[80px]"
              />
              <TimeCard 
                onClick={() => console.log('Time clicked!')}
                className="w-[190px] h-[80px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: BackButton Section */}
      <div className="absolute bottom-0 w-full h-20 flex items-center pl-8 pb-4">
        <BackButton onClick={handleBackClick} />
      </div>

      {/* Tutorial Overlay */}
      {showTutorial && (
        <Tutorial
          onComplete={onTutorialComplete || (() => {})}
          onSkip={onTutorialSkip || (() => {})}
          onNext={onTutorialNext || (() => {})}
          onPrevious={onTutorialPrevious || (() => {})}
          currentStep={tutorialStep}
        />
      )}
    </div>
  );
};

export default GameArea;
