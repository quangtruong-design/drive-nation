'use client';

import React from 'react';
import Image from 'next/image';
import Button from './ui/Button';
import Card from './ui/Card';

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
}

const LetsDriveUI: React.FC<LetsDriveUIProps> = ({ onGameModeSelect, onBackClick }) => {
  const handleTabClick = () => {
    console.log('Tab button clicked');
    // Add your tab logic here
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner.png"
          alt="Drive Nation Banner"
          fill
          className="object-cover"
          priority
        />
        {/* Semi-transparent overlay */}
        <div className="absolute inset-0 bg-gray-500 bg-opacity-50"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Header Section */}
        <div className="flex-1 flex items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-black font-black text-5xl leading-[54px] mb-4 tracking-wider">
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
                onClick={handleTabClick}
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

        {/* Right side navigation indicator */}
        <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
          <div className="w-[60px] h-[60px] bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default LetsDriveUI;
