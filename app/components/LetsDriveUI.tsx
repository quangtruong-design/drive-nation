'use client';

import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';
import LeftSidebar from './ui/LeftSidebar';
import RightSidebar from './ui/RightSidebar';

interface GameModeCardProps {
  title: string;
  onClick: () => void;
}

const GameModeCard: React.FC<GameModeCardProps> = ({ title, onClick }) => {
  return (
    <Card 
      variant="game-mode"
      className="w-[450px] h-[650px] cursor-pointer flex items-end justify-center pb-8"
      onClick={onClick}
    >
      <h3 className="text-black font-black text-4xl leading-[54px] text-center max-w-[350px] tracking-wide">
        {title}
      </h3>
    </Card>
  );
};

interface LetsDriveUIProps {
  onGameModeSelect: (mode: string) => void;
  onBackClick: () => void;
  onNewsClick: () => void;
  onEventsClick: () => void;
  onMailClick: () => void;
  onTrailerClick: () => void;
  onGoToLauncher: () => void;
  currentScreen: string;
}

const LetsDriveUI: React.FC<LetsDriveUIProps> = ({ 
  onGameModeSelect, 
  onBackClick, 
  onNewsClick, 
  onEventsClick, 
  onMailClick,
  onTrailerClick,
  onGoToLauncher,
  currentScreen 
}) => {
  const handlePlayClick = () => {
    // Already on game modes page
    console.log('Already on game modes page');
  };

  const handleEventClick = () => {
    onEventsClick();
  };

  const handleMailClick = () => {
    console.log('Mail clicked on Game Modes');
  };

  const handleTrailerClick = () => {
    console.log('Trailer clicked on Game Modes');
  };

  const handleUserClick = () => {
    console.log('User clicked on Game Modes');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked on Game Modes');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked on Game Modes');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked on Game Modes');
  };

  const handlePowerClick = () => {
    console.log('Power clicked on Game Modes');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner.png"
          alt="Drive Nation Banner"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Left Sidebar */}
      <LeftSidebar
        activeSection="game-modes"
        onPlayClick={handlePlayClick}
        onNewsClick={onNewsClick}
        onEventClick={onEventsClick}
        onMailClick={onMailClick}
        onTrailerClick={onTrailerClick}
        onLogoClick={onGoToLauncher}
      />

      {/* Right Sidebar */}
      <RightSidebar
        onUserClick={handleUserClick}
        onXIconClick={handleXIconClick}
        onYouTubeClick={handleYouTubeClick}
        onCustomerClick={handleCustomerClick}
        onPowerClick={handlePowerClick}
      />

      {/* Main Content */}
      <div className="absolute left-24 md:left-28 lg:left-28 right-24 md:right-28 lg:right-28 top-0 h-full flex flex-col">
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

        {/* Header Section */}
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-white font-black text-5xl leading-[54px] mb-4 tracking-wider">
              CHOSE MODE
            </h1>
            
            {/* Game Mode Cards */}
            <div className="flex gap-6 justify-center">
              <GameModeCard 
                title="Street Racing" 
                onClick={() => onGameModeSelect('Street Racing')}
              />
              <GameModeCard 
                title="Drift & Drag Racing" 
                onClick={() => onGameModeSelect('Drift & Drag Racing')}
              />
              <GameModeCard 
                title="Tokyo Team Rush" 
                onClick={() => onGameModeSelect('Tokyo Team Rush')}
              />
            </div>
          </div>
        </div>

        {/* Bottom Section with Dark Overlay */}
        <div className="bg-black h-[442px] flex items-center justify-center relative">
          <div className="text-center">
            <h2 className="text-[#ffce00] font-black text-2xl leading-8 mb-4 tracking-wider">
              LET&apos;S DRIVE
            </h2>
            <p className="text-white text-sm leading-5 font-medium">
              Drive Fast, Rule the Streets!
            </p>
          </div>
        </div>

        {/* Navigation Elements */}
        <div className="absolute top-20 left-8">
          <div className="bg-black/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => console.log('Tab clicked')}
                variant="outline"
                size="sm"
                className="bg-[#ffce00]/20 border-[#ffce00] text-[#ffce00] text-xs px-2 py-1"
              >
                Tab
              </Button>
              <Button
                onClick={onBackClick}
                variant="ghost"
                size="sm"
                className="text-white text-2xl font-black px-0"
              >
                BACK
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LetsDriveUI;
