'use client';

import React from 'react';
import Image from 'next/image';
import LeftSidebar from './ui/LeftSidebar';
import RightSidebar from './ui/RightSidebar';
import { User } from 'lucide-react';

interface LauncherEventsProps {
  onBackToNews: () => void;
  onGoToLauncher: () => void;
  onGoToGameModes: () => void;
  onMailClick: () => void;
  onTrailerClick: () => void;
  currentScreen: string;
}

const LauncherEvents: React.FC<LauncherEventsProps> = ({
  onBackToNews,
  onGoToLauncher,
  onGoToGameModes,
  onMailClick,
  onTrailerClick,
  currentScreen
}) => {
  const handlePlayClick = () => {
    onGoToGameModes();
  };

  const handleNewsClick = () => {
    onBackToNews();
  };

  const handleEventClick = () => {
    // Already on events page
    console.log('Already on events page');
  };

  const handleMailClick = () => {
    console.log('Mail clicked on Events');
  };

  const handleTrailerClick = () => {
    console.log('Trailer clicked on Events');
  };

  const handleUserClick = () => {
    console.log('User clicked on Events');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked on Events');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked on Events');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked on Events');
  };

  const handlePowerClick = () => {
    console.log('Power clicked on Events');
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
        activeSection="event"
        onPlayClick={handlePlayClick}
        onNewsClick={onBackToNews}
        onEventClick={onBackToNews}
        onMailClick={onMailClick}
        onTrailerClick={onTrailerClick}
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
            EVENTS
          </h1>
        </div>

        {/* Column Labels */}
        <div className="px-4 mb-2">
          <div className="hidden xl:grid grid-cols-3 gap-6 text-white/80 text-sm font-semibold tracking-wide">
            <div>Holidays</div>
            <div>Special</div>
            <div>Week</div>
          </div>
          <div className="hidden md:grid xl:hidden grid-cols-2 gap-6 text-white/80 text-sm font-semibold tracking-wide">
            <div>Holidays</div>
            <div>Special</div>
          </div>
        </div>

        <div className="flex-1 px-4 pb-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="bg-black/20 backdrop-blur-md border border-white/20 rounded-[20px] p-6">
              <div className="h-[160px] bg-white/10 border border-white/20 rounded-[16px] mb-4"></div>
              <h3 className="text-white font-black tracking-wide mb-2">Event {idx + 1}</h3>
              <p className="text-white/80 text-sm">Details about the event and schedule.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LauncherEvents;


