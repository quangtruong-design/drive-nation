'use client';

import React from 'react';
import Image from 'next/image';
import { Play, User } from 'lucide-react';
import LeftSidebar from './ui/LeftSidebar';
import RightSidebar from './ui/RightSidebar';

interface LauncherPlayProps {
  onDriveClick: () => void;
  onNewsClick: () => void;
  onEventsClick: () => void;
  onMailClick: () => void;
  onTrailerClick: () => void;
  onPlayClick: () => void;
  onGoToLauncher: () => void;
  currentScreen: string;
}

const LauncherPlay: React.FC<LauncherPlayProps> = ({
  onDriveClick,
  onNewsClick,
  onEventsClick,
  onMailClick,
  onTrailerClick,
  onPlayClick,
  onGoToLauncher,
  currentScreen
}) => {
  const handlePlayClick = () => {
    onPlayClick();
  };

  const handleEventClick = () => {
    onEventsClick();
  };

  const handleMailClick = () => {
    console.log('Mail clicked');
    // Add your mail logic here
  };

  const handleTrailerClick = () => {
    console.log('Trailer clicked');
    // Add your trailer logic here
  };

  const handleUserClick = () => {
    console.log('User clicked');
  };

  const handleXIconClick = () => {
    console.log('X Icon clicked');
  };

  const handleYouTubeClick = () => {
    console.log('YouTube clicked');
  };

  const handleCustomerClick = () => {
    console.log('Customer clicked');
  };

  const handlePowerClick = () => {
    console.log('Power clicked');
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
        activeSection="launcher"
        onPlayClick={handlePlayClick}
        onNewsClick={onNewsClick}
        onEventClick={onEventsClick}
        onMailClick={onMailClick}
        onTrailerClick={onTrailerClick}
        onLogoClick={onGoToLauncher}
        onPlayButtonClick={onDriveClick}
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
      <div className="absolute left-24 md:left-28 lg:left-28 right-24 md:right-28 lg:right-28 top-[-100px] h-full flex flex-col items-center justify-center">
        {/* Account Info - Top Right */}
        <div className="flex items-center justify-end gap-2 md:gap-4 pt-8 mb-8 px-4 w-full">
          <div className="text-white text-right">
            <div className="text-sm md:text-lg font-black tracking-wide">ACCOUNT WITH THE USERNAME</div>
            <div className="text-xs font-medium opacity-80">TIME PLAY TODAY</div>
          </div>
          <div className="w-[35px] h-[35px] md:w-[45px] md:h-[45px] bg-black rounded-full flex items-center justify-center border border-white/20">
            <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
        </div>

        {/* Logo */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <Image
              src="/images/logo.png"
              alt="Drive Nation Logo"
              width={2000}
              height={1000}
              className="w-auto h-auto max-w-full max-h-full"
            />
          </div>
        </div>

        {/* DRIVE Button */}
        <div className="flex justify-start w-full pl-32 -mt-10">
          <button
            onClick={onDriveClick}
            className="relative group"
          >
            <div className="w-[257px] h-[100px] bg-white/10 backdrop-blur-md border border-white/20 rounded-[80px] flex items-center justify-center relative overflow-hidden hover:bg-white/20 transition-all duration-200">
              {/* Play Icon */}
              <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
                <div className="w-[50px] h-[50px] bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                  <Play className="w-8 h-8 text-white" />
                </div>
              </div>
              
              {/* DRIVE Text */}
              <span className="text-white text-2xl font-black leading-10 tracking-wider">
                DRIVE
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LauncherPlay;
