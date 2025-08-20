'use client';

import React from 'react';
import Image from 'next/image';
import Button from './ui/Button';
import Card from './ui/Card';

interface GameModeCardProps {
  title: string;
  imageSrc: string;
  onClick: () => void;
}

const GameModeCard: React.FC<GameModeCardProps> = ({ title, imageSrc, onClick }) => {
  return (
    <Card 
      variant="game-mode"
      className="w-[280px] h-[400px] cursor-pointer flex flex-col items-center justify-end pb-6 relative overflow-hidden transform transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:shadow-[#ffce00]/30"
      onClick={onClick}
    >
      {/* Background Image */}
      <div className="absolute inset-0 transition-all duration-300 ease-out">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-all duration-300 ease-out"></div>
      </div>
      
      {/* Highlight Border on Hover */}
      <div className="absolute inset-0 border-2 border-transparent hover:border-[#ffce00] hover:shadow-[0_0_20px_rgba(255,206,0,0.6)] transition-all duration-300 ease-out rounded-lg"></div>
      
      {/* Title */}
      <h3 className="text-white font-black text-2xl leading-tight text-center max-w-[240px] tracking-wide relative z-10 drop-shadow-lg transform transition-all duration-300 ease-out hover:scale-110 hover:text-[#ffce00]">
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
  onGoToGameArea: () => void;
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
  onGoToGameArea,
  currentScreen 
}) => {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image - letsdrive.svg */}
      <div className="absolute inset-0">
        <Image
          src="/images/letsdrive.svg"
          alt="Let's Drive Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col">
        {/* Header Section */}
        <div className="flex-1 flex items-center justify-center pt-10">
          <div className="text-center">
            <h1 className="text-white font-black text-4xl md:text-5xl leading-tight mb-8 tracking-wider drop-shadow-lg">
              CHOOSE MODE
            </h1>
            
            {/* Game Mode Cards */}
            <div className="flex gap-4 md:gap-6 justify-center flex-wrap">
              <GameModeCard 
                title="Street Racing" 
                imageSrc="/images/shibuya-new.svg"
                onClick={() => onGameModeSelect('Street Racing')}
              />
              <GameModeCard 
                title="Drift & Drag Racing" 
                imageSrc="/images/banner.svg"
                onClick={() => onGameModeSelect('Drift & Drag Racing')}
              />
              <GameModeCard 
                title="Tokyo Team Rush" 
                imageSrc="/images/letsdrive.svg"
                onClick={() => onGameModeSelect('Tokyo Team Rush')}
              />
            </div>
          </div>
        </div>

        {/* Navigation Elements - Moved to bottom */}
        <div className="absolute bottom-8 left-8">
          <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => console.log('Tab clicked')}
                variant="outline"
                size="sm"
                className="bg-[#ffce00]/20 border-[#ffce00] text-[#ffce00] text-xs px-2 py-1"
              >
                Tab
              </Button>
              <button
                onClick={onGoToGameArea}
                className="text-white text-xl font-black px-0 opacity-50 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
              >
                BACK
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LetsDriveUI;
