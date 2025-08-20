'use client';

import React from 'react';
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

interface GameAreaProps {
  onNewsClick: () => void;
  onEventsClick: () => void;
  onGoToLauncher: () => void;
  onGoToGameModes: () => void;
  currentScreen: string;
}

const GameArea: React.FC<GameAreaProps> = ({
  onNewsClick,
  onEventsClick,
  onGoToLauncher,
  onGoToGameModes,
  currentScreen
}) => {
  const handleBackClick = () => {
    onGoToGameModes();
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-y-auto no-scrollbar">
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
        <div className="flex items-start justify-center gap-1">
          {/* Left Column */}
          <div className="flex flex-col gap-1 w-[280px]">
            <GarageCard 
              onClick={() => console.log('Garage clicked!')}
              className="w-[280px] h-[300px]"
            />
            <div className="flex justify-end">
              <FaqCard 
                onClick={() => console.log('FAQ clicked!')}
                className="w-[190px] h-[230px]"
              />
            </div>
          </div>
          {/* Middle Column */}
          <div className="flex flex-col gap-1 w-[600px]">
            <LetsDriveCard 
              onClick={() => console.log('Let\'s Drive clicked!')}
              className="w-[600px] h-[300px]"
            />
            <div className="flex gap-1">
              <NewsCard 
                onClick={() => console.log('News clicked!')}
                className="w-[400px] h-[280px]"
              />
              <AchievementCard 
                onClick={() => console.log('Achievement clicked!')}
                className="w-[190px] h-[230px]"
              />
            </div>
          </div>
          {/* Right Column */}
          <div className="flex flex-col gap-1">
            <GiftDropCard 
              onClick={() => console.log('Gift Drop clicked!')}
              className="w-[280px] h-[300px]"
            />
            <div className="flex flex-col gap-1">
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
    </div>
  );
};

export default GameArea;
