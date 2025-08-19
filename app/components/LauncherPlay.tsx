'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Newspaper, Calendar, Mail, Video, User, Power } from 'lucide-react';

interface LauncherPlayProps {
  onDriveClick: () => void;
  onNewsClick: () => void;
}

const LauncherPlay: React.FC<LauncherPlayProps> = ({ onDriveClick, onNewsClick }) => {
  const [showRightSidebar, setShowRightSidebar] = useState(false);

  const handlePlayClick = () => {
    console.log('Play button clicked');
    // Add your play logic here
  };

  const handleNewsClick = () => {
    setShowRightSidebar(true);
    // Add a delay before calling the parent onNewsClick
    setTimeout(() => {
      onNewsClick();
    }, 300); // 300ms delay for animation
  };

  const handleEventClick = () => {
    console.log('Event clicked');
    // Add your event logic here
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
    // Add your user logic here
  };

  const handlePowerClick = () => {
    console.log('Power clicked');
    // Add your power logic here
  };

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner.png"
          alt="Drive Nation Banner"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Left Sidebar */}
      <div className="absolute left-0 top-0 w-24 h-full bg-white/10 backdrop-blur-md">
        {/* Play Button */}
        <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
          <button
            onClick={handlePlayClick}
            className="w-[50px] h-[50px] bg-black rounded-full flex items-center justify-center relative hover:bg-gray-800 transition-colors"
          >
            <Play className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Navigation Icons */}
        <div className="absolute bottom-10 left-4">
          <div className="w-[60px] h-full bg-black rounded-[28px] flex flex-col items-center justify-center py-4 space-y-3">
            {/* News */}
            <button
              onClick={onNewsClick}
              className="w-10 h-10 bg-[#202020] rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors flex-shrink-0"
            >
              <Newspaper className="w-5 h-5 text-white" />
            </button>

            {/* Event */}
            <button
              onClick={handleEventClick}
              className="w-10 h-10 bg-[#202020] rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors flex-shrink-0"
            >
              <Calendar className="w-5 h-5 text-white" />
            </button>

            {/* Mail */}
            <button
              onClick={handleMailClick}
              className="w-10 h-10 bg-[#202020] rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors flex-shrink-0"
            >
              <Mail className="w-5 h-5 text-white" />
            </button>

            {/* Trailer */}
            <button
              onClick={handleTrailerClick}
              className="w-10 h-10 bg-[#202020] text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors flex-shrink-0"
            >
              <Video className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

                    {/* Right Sidebar */}
              <div className={`absolute right-0 top-0 w-24 h-full transition-all duration-300 ease-in-out ${
                showRightSidebar
                  ? 'bg-transparent backdrop-blur-lg shadow-lg'
                  : 'bg-transparent'
              }`}>
        {/* User Profile */}
        {/* <div className="absolute top-5 right-4">
          <div className="w-[60px] h-[60px] bg-black rounded-full flex items-center justify-center">
            <User className="w-7 h-7 text-white" />
          </div>
        </div> */}

        {/* Power Button */}
        <div className="absolute bottom-20 right-4">
          <div className="w-[50px] h-[50px] bg-black rounded-full flex items-center justify-center">
            <Power className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="absolute left-32 right-32 top-0 h-full flex flex-col items-center justify-center">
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
                <div className="w-[50px] h-[50px] bg-gray-300 rounded-full flex items-center justify-center border-2 border-gray-400">
                  <Play className="w-8 h-8 text-gray-600" />
                </div>
              </div>
              
              {/* DRIVE Text */}
              <span className="text-white text-2xl font-bold leading-10">
                DRIVE
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Account Info */}
      <div className="absolute top-8 right-8">
        <div className="flex items-center gap-4">
          <div className="text-white">
            <div className="text-lg font-bold">ACCOUNT WITH THE USERNAME</div>
            <div className="text-xs">TIME PLAY TODAY</div>
          </div>
          <div className="w-[45px] h-[45px] bg-[#ffce00] rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-black" />
          </div>
        </div>
      </div>

      {/* Social Network Icons - Right Sidebar Middle */}
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
        <div className="flex flex-col items-end justify-center space-y-4">
          {/* Facebook */}
          <div className="w-[50px] h-[50px] bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
          
          {/* Twitter/X */}
          <div className="w-[50px] h-[50px] bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </div>
          
          {/* Instagram */}
          <div className="w-[50px] h-[50px] bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.49.49-1.297.807-2.026.807s-1.536-.317-2.026-.807c-.49-.49-.807-1.297-.807-2.026s.317-1.536.807-2.026c.49-.49 1.297-.807 2.026-.807s1.536.317 2.026.807c.49.49.807 1.297.807 2.026s-.317 1.536-.807 2.026z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LauncherPlay;
