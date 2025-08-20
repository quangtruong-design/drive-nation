'use client';

import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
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
  const handlePlayClick = () => {
    onGoToGameModes();
  };

  const handleEventClick = () => {
    onEventsClick();
  };

  const handleMailClick = () => {
    console.log('Mail clicked on Game Area');
  };

  const handleTrailerClick = () => {
    console.log('Trailer clicked on Game Area');
  };

  const handleUserClick = () => {
    console.log('User clicked on Game Area');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked on Game Area');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked on Game Area');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked on Game Area');
  };

  const handlePowerClick = () => {
    console.log('Power clicked on Game Area');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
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

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col overflow-y-auto no-scrollbar">
        {/* Account Info - Top Right */}
        <div className="flex items-center justify-end gap-2 md:gap-4 pt-8 mb-8 px-4">
          <div className="text-white text-right">
            <div className="text-sm md:text-lg font-black tracking-wide">ACCOUNT WITH THE USERNAME</div>
            <div className="text-xs font-medium opacity-80">TIME PLAY TODAY</div>
          </div>
          <div className="w-[35px] h-[35px] md:w-[45px] md:h-[45px] bg-black rounded-full flex items-center justify-center border border-white/20">
            <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
        </div>

        {/* Game Area Content */}
        <div className="flex-1 flex flex-col min-h-[800px] px-8">
          {/* Top Section - Game Area Title and Stats */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-6">
              <h1 className="text-white font-black text-4xl md:text-5xl tracking-wider">
                GAME AREA
              </h1>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] px-4 py-2">
                  <span className="text-white font-bold text-sm">LEVEL 1</span>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] px-4 py-2">
                  <span className="text-white font-bold text-sm">SCORE: 0</span>
                </div>
              </div>
            </div>
            
            {/* Game Mode Selector */}
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200">
                STREET RACING
              </button>
              <button className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200">
                DRIFT & DRAG
              </button>
              <button className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200">
                TOKYO TEAM RUSH
              </button>
            </div>
          </div>

          {/* Main Game Area Container */}
          <div className="flex-1 flex flex-col gap-6 mb-8">
            {/* Cards Layout: 3 columns with stacked items */}
            <div className="flex items-start justify-center gap-1">
              {/* Left Column */}
              <div className="flex flex-col gap-1 w-[351px]">
                <GarageCard 
                  onClick={() => console.log('Garage clicked!')}
                  className="w-[351px] h-[376px]"
                />
                <div className="flex justify-end">
                  <FaqCard 
                    onClick={() => console.log('FAQ clicked!')}
                    className="w-[242px] h-[288px]"
                  />
                </div>
              </div>
              {/* Middle Column */}
              <div className="flex flex-col gap-1 w-[753px]">
                <LetsDriveCard 
                  onClick={() => console.log('Let\'s Drive clicked!')}
                  className="w-[753px] h-[376px]"
                />
                <div className="flex gap-1">
                  <NewsCard 
                    onClick={() => console.log('News clicked!')}
                    className="w-[501px] h-[351px]"
                  />
                  <AchievementCard 
                    onClick={() => console.log('Achievement clicked!')}
                    className="w-[242px] h-[288px]"
                  />
                </div>
              </div>
              {/* Right Column */}
              <div className="flex flex-col gap-1">
                <GiftDropCard 
                  onClick={() => console.log('Gift Drop clicked!')}
                  className="w-[351px] h-[376px]"
                />
                <div className="flex flex-col gap-1">
                  <SettingsCard 
                    onClick={() => console.log('Settings clicked!')}
                    className="w-[238px] h-[100px]"
                  />
                  <TimeCard 
                    onClick={() => console.log('Time clicked!')}
                    className="w-[238px] h-[100px]"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Game Controls and Info */}
            <div className="flex justify-center">
              <div className="w-[351px] space-y-6">
                {/* Game Controls */}
                <div className="bg-black/30 backdrop-blur-md border border-white/20 rounded-[30px] p-6">
                  <h3 className="text-white font-black text-xl mb-4 tracking-wider">GAME CONTROLS</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">WASD / Arrow Keys</span>
                      <span className="text-white font-bold text-sm">Move</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Space</span>
                      <span className="text-white font-bold text-sm">Brake</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Shift</span>
                      <span className="text-white font-bold text-sm">Boost</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Enter</span>
                      <span className="text-white font-bold text-sm">Pause</span>
                    </div>
                  </div>
                </div>

                {/* Game Stats */}
                <div className="bg-black/30 backdrop-blur-md border border-white/20 rounded-[30px] p-6">
                  <h3 className="text-white font-black text-xl mb-4 tracking-wider">STATISTICS</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Total Races</span>
                      <span className="text-white font-bold text-sm">0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Wins</span>
                      <span className="text-white font-bold text-sm">0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Best Time</span>
                      <span className="text-white font-bold text-sm">--:--</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-sm">Total Distance</span>
                      <span className="text-white font-bold text-sm">0 km</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button className="w-full py-4 bg-white border border-white rounded-[20px] text-black font-black text-lg hover:bg-white/90 transition-all duration-200">
                    START GAME
                  </button>
                  <button className="w-full py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200">
                    SETTINGS
                  </button>
                  <button className="w-full py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-[20px] text-white font-bold hover:bg-white/20 transition-all duration-200">
                    LEADERBOARD
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameArea;
