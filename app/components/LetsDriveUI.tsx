'use client';

import React from 'react';
import Image from 'next/image';

interface GameModeCardProps {
  title: string;
  onClick: () => void;
}

const GameModeCard: React.FC<GameModeCardProps> = ({ title, onClick }) => {
  return (
    <div 
      className="w-[450px] h-[650px] bg-gray-300 rounded-lg cursor-pointer hover:bg-gray-400 transition-colors duration-200 flex items-end justify-center pb-8"
      onClick={onClick}
    >
      <h3 className="text-black font-black text-4xl leading-[54px] text-center max-w-[350px]">
        {title}
      </h3>
    </div>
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
            <h1 className="text-black font-black text-5xl leading-[54px] mb-4">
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
            <h2 className="text-[#ffce00] font-black text-2xl leading-8 mb-4">
              LET&apos;S DRIVE
            </h2>
            <p className="text-white text-sm leading-5">
              Drive Fast, Rule the Streets!
            </p>
          </div>
        </div>

        {/* Navigation Elements */}
        <div className="absolute top-20 left-8">
          <div className="bg-black bg-opacity-10 rounded-sm p-2">
            <div className="flex items-center gap-4">
              <button
                onClick={handleTabClick}
                className="bg-[#ffce00] bg-opacity-20 border border-[#ffce00] rounded px-2 py-1 text-[#ffce00] text-xs font-bold"
              >
                Tab
              </button>
              <button
                onClick={onBackClick}
                className="text-white text-2xl font-bold"
              >
                BACK
              </button>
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
