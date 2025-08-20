'use client';

import React from 'react';
import Image from 'next/image';
import { User } from 'lucide-react';
import Card from './ui/Card';
import LeftSidebar from './ui/LeftSidebar';
import RightSidebar from './ui/RightSidebar';

interface LauncherNewsProps {
  onNewsItemClick: (itemId: string) => void;
  onGoToEvents: () => void;
  onGoToLauncher: () => void;
  onGoToGameModes: () => void;
  onMailClick: () => void;
  onTrailerClick: () => void;
  currentScreen: string;
}

const LauncherNews: React.FC<LauncherNewsProps> = ({
  onNewsItemClick,
  onGoToEvents,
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
    // Already on news page
    console.log('Already on news page');
  };

  const handleEventClick = () => {
    onGoToEvents();
  };

  const handleMailClick = () => {
    console.log('Mail clicked on News');
  };

  const handleTrailerClick = () => {
    console.log('Trailer clicked on News');
  };

  const handleUserClick = () => {
    console.log('User clicked on News');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked on News');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked on News');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked on News');
  };

  const handlePowerClick = () => {
    console.log('Power clicked on News');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image - Dark forest/misty background */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner.png"
          alt="Drive Nation Banner"
          fill
          className="object-cover brightness-50"
          priority
        />
        {/* Dark overlay for better contrast */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Left Sidebar */}
      <LeftSidebar
        activeSection="news"
        onPlayClick={handlePlayClick}
        onNewsClick={onGoToLauncher}
        onEventClick={onGoToEvents}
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

      {/* Main Content Area */}
      <div className="absolute left-24 md:left-28 lg:left-28 right-24 md:right-28 lg:right-28 top-0 h-full flex flex-col overflow-y-auto overflow-x-hidden no-scrollbar">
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

        {/* NEWS Title */}
        <div className="mb-8 px-4">
          <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wider text-shadow-lg">
            NEWS
          </h1>
        </div>

        {/* News Content Grid */}
        <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 pb-8 px-4">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Featured News Article - Large horizontal card */}
            <Card
              variant="news"
              className="p-6 cursor-pointer card-hover"
              onClick={() => onNewsItemClick('featured')}
            >
              <div className="h-[215px] bg-gray-300/20 border border-gray-400/50 rounded-[20px] mb-4 flex items-center justify-center">
                <div className="text-white/50 text-sm">Featured Image Placeholder</div>
              </div>
              <h3 className="text-white text-lg font-black mb-2 tracking-wide">Featured News Article</h3>
              <p className="text-white text-sm opacity-80 leading-relaxed">
                Latest updates and announcements about Drive Nation
              </p>
            </Card>

            {/* Small News Items - 3 horizontal cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {[1, 2, 3].map((item) => (
                <Card
                  key={item}
                  variant="news"
                  className="p-4 cursor-pointer card-hover"
                  onClick={() => onNewsItemClick(`small-${item}`)}
                >
                  <div className="w-full h-[179px] bg-gray-300/20 border border-gray-400/50 rounded-[20px] mb-3 flex items-center justify-center">
                    <div className="text-white/50 text-xs">Image {item}</div>
                  </div>
                  <h4 className="text-white text-sm font-black tracking-wide">News Item {item}</h4>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Large News Article - Tall vertical card */}
            <Card
              variant="news"
              className="p-6 cursor-pointer card-hover"
              onClick={() => onNewsItemClick('large')}
            >
              <div className="h-[223px] bg-gray-300/20 border border-gray-400/50 rounded-[20px] mb-4 flex items-center justify-center">
                <div className="text-white/50 text-sm">Major Update Image</div>
              </div>
              <h3 className="text-white text-lg font-black mb-2 tracking-wide">Major News Update</h3>
              <p className="text-white text-sm opacity-80 leading-relaxed">
                Important information about upcoming features and events
              </p>
            </Card>

            {/* Side News Items - 2 horizontal cards (same height) */}
            <div className="flex flex-col xl:flex-row gap-4">
              <Card
                variant="news"
                className="flex-1 p-4 cursor-pointer card-hover min-h-[270px]"
                onClick={() => onNewsItemClick('side-1')}
              >
                <div className="h-[208px] bg-gray-300/20 border border-gray-400/50 rounded-[20px] mb-3 flex items-center justify-center">
                  <div className="text-white/50 text-xs">Side News 1</div>
                </div>
                <h4 className="text-white text-sm font-black tracking-wide">Side News 1</h4>
              </Card>
              <Card
                variant="news"
                className="flex-1 p-4 cursor-pointer card-hover min-h-[270px]"
                onClick={() => onNewsItemClick('side-2')}
              >
                <div className="h-[208px] bg-gray-300/20 border border-gray-400/50 rounded-[20px] mb-3 flex items-center justify-center">
                  <div className="text-white/50 text-xs">Side News 2</div>
                </div>
                <h4 className="text-white text-sm font-black tracking-wide">Side News 2</h4>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LauncherNews;
