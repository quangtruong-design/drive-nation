'use client';

import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
import LeftSidebar from './ui/LeftSidebar';
import RightSidebar from './ui/RightSidebar';

interface LauncherTrailerProps {
  onGoToLauncher: () => void;
  onGoToGameModes: () => void;
  onNewsClick: () => void;
  onEventsClick: () => void;
  onMailClick: () => void;
  currentScreen: string;
}

const LauncherTrailer: React.FC<LauncherTrailerProps> = ({
  onGoToLauncher,
  onGoToGameModes,
  onNewsClick,
  onEventsClick,
  onMailClick,
  currentScreen
}) => {
  const handlePlayClick = () => {
    onGoToGameModes();
  };

  const handleNewsClick = () => {
    onNewsClick();
  };

  const handleEventClick = () => {
    onEventsClick();
  };

  const handleMailClick = () => {
    onMailClick();
  };

  const handleTrailerClick = () => {
    // Already on trailer page
    console.log('Already on trailer page');
  };

  const handleUserClick = () => {
    console.log('User clicked on Trailer');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked on Trailer');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked on Trailer');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked on Trailer');
  };

  const handlePowerClick = () => {
    console.log('Power clicked on Trailer');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image src="/images/banner.png" alt="Drive Nation Banner" fill className="object-cover brightness-50" priority />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Left Sidebar */}
      <LeftSidebar
        activeSection="trailer"
        onPlayClick={handlePlayClick}
        onNewsClick={handleNewsClick}
        onEventClick={handleEventClick}
        onMailClick={handleMailClick}
        onTrailerClick={handleTrailerClick}
        onLogoClick={onGoToLauncher}
        onPlayButtonClick={onGoToGameModes}
      />

      {/* Right Sidebar */}
      <RightSidebar
        onUserClick={handleUserClick}
        onXIconClick={handleXIconClick}
        onYouTubeClick={handleYouTubeClick}
        onCustomerClick={handleCustomerClick}
        onPowerClick={handlePowerClick}
      />

      {/* Content */}
      <div className="absolute left-24 md:left-28 lg:left-28 right-24 md:right-28 lg:right-28 top-0 h-full flex flex-col overflow-y-auto overflow-x-hidden no-scrollbar">
        {/* Account Info - Top Right */}
        <div className="flex items-center justify-end gap-2 md:gap-4 pt-8 mb-6 px-4">
          <div className="text-white text-right">
            <div className="text-sm md:text-lg font-black tracking-wide">ACCOUNT WITH THE USERNAME</div>
            <div className="text-xs font-medium opacity-80">TIME PLAY TODAY</div>
          </div>
          <div className="w-[35px] h-[35px] md:w-[45px] md:h-[45px] bg-black rounded-full flex items-center justify-center border border-white/20">
            <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
        </div>

        <div className="px-4 mb-6">
          <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wider text-shadow-lg">
            TRAILER
          </h1>
        </div>

        {/* Video Container */}
        <div className="flex-1 px-4 pb-8">
          <div className="bg-black/20 backdrop-blur-md border border-white/20 rounded-[20px] p-[10px] h-full flex items-center justify-center">
            <div className="w-full h-full">
              <video
                src="https://github.com/quangtruong-design/regent-studio/releases/download/v1.0.0/shot_1.mp4"
                title="Drive Nation Trailer"
                className="w-full h-full rounded-lg"
                controls
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LauncherTrailer;
