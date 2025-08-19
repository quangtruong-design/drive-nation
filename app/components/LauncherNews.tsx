'use client';

import React from 'react';
import Image from 'next/image';
import { Play, Newspaper, Calendar, Mail, Video, User, Power } from 'lucide-react';

interface LauncherNewsProps {
  onNewsItemClick: (itemId: string) => void;
}

const LauncherNews: React.FC<LauncherNewsProps> = ({ onNewsItemClick }) => {
  const handlePlayClick = () => {
    console.log('Play button clicked');
    // Add your play logic here
  };

  const handleNewsClick = () => {
    console.log('News clicked');
    // Add your news logic here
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
    <div className="relative w-full h-screen bg-white rounded-[40px] overflow-hidden">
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
        <div className="absolute bottom-8 left-4">
          <div className="w-[60px] h-[180px] bg-black rounded-[28px] flex flex-col items-center justify-center py-4 space-y-3">
            {/* News - Active state */}
            <button
              onClick={handleNewsClick}
              className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
            >
              <Newspaper className="w-5 h-5 text-white" />
            </button>

            {/* Event */}
            <button
              onClick={handleEventClick}
              className="w-10 h-10 bg-[#202020] rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <Calendar className="w-5 h-5 text-white" />
            </button>

            {/* Mail */}
            <button
              onClick={handleMailClick}
              className="w-10 h-10 bg-[#202020] rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <Mail className="w-5 h-5 text-white" />
            </button>

            {/* Trailer */}
            <button
              onClick={handleTrailerClick}
              className="w-10 h-10 bg-[#202020] rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <Video className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="absolute right-0 top-0 w-24 h-full bg-white/10 backdrop-blur-md">
        {/* User Profile */}
        <div className="absolute top-5 right-4">
          <button
            onClick={handleUserClick}
            className="w-[60px] h-[60px] bg-[#ffce00] rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors"
          >
            <User className="w-7 h-7 text-black" />
          </button>
        </div>

        {/* Power Button */}
        <div className="absolute bottom-20 right-4">
          <button
            onClick={handlePowerClick}
            className="w-[50px] h-[50px] bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <Power className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="absolute left-32 right-32 top-0 h-full flex flex-col">
        {/* Header Section */}
        <div className="flex items-center justify-between pt-8 mb-8">
          {/* Logo */}
          <div className="w-[120px] h-[48px]">
            <Image
              src="/images/logo.png"
              alt="Drive Nation Logo"
              width={120}
              height={48}
              className="w-full h-full"
            />
          </div>

          {/* Account Info */}
          <div className="flex items-center gap-4">
            <div className="text-white">
              <div className="text-lg font-bold">ACCOUNT WITH THE USERNAME</div>
              <div className="text-xs">TIME PLAY TODAY</div>
            </div>
            <div className="w-[45px] h-[45px] bg-black rounded-full flex items-center justify-center">
              <div className="w-5 h-5 bg-gray-300"></div>
            </div>
          </div>
        </div>

        {/* NEWS Title */}
        <div className="mb-8">
          <h1 className="text-white font-black text-8xl leading-[130px]">
            NEWS
          </h1>
        </div>

        {/* News Content Grid */}
        <div className="flex-1 grid grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Featured News Article */}
            <div 
              className="bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] p-6 cursor-pointer hover:bg-opacity-30 transition-all duration-200"
              onClick={() => onNewsItemClick('featured')}
            >
              <div className="h-[215px] bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] mb-4"></div>
              <h3 className="text-white text-lg font-bold mb-2">Featured News Article</h3>
              <p className="text-white text-sm opacity-80">
                Latest updates and announcements about Drive Nation
              </p>
            </div>

            {/* Small News Items */}
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((item) => (
                <div 
                  key={item}
                  className="bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] p-4 cursor-pointer hover:bg-opacity-30 transition-all duration-200"
                  onClick={() => onNewsItemClick(`small-${item}`)}
                >
                  <div className="w-[179px] h-[179px] bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] mb-3"></div>
                  <h4 className="text-white text-sm font-semibold">News Item {item}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Large News Article */}
            <div 
              className="bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] p-6 cursor-pointer hover:bg-opacity-30 transition-all duration-200"
              onClick={() => onNewsItemClick('large')}
            >
              <div className="h-[223px] bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] mb-4"></div>
              <h3 className="text-white text-lg font-bold mb-2">Major News Update</h3>
              <p className="text-white text-sm opacity-80">
                Important information about upcoming features and events
              </p>
            </div>

            {/* Side News Items */}
            <div className="flex gap-4">
              <div 
                className="flex-1 bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] p-4 cursor-pointer hover:bg-opacity-30 transition-all duration-200"
                onClick={() => onNewsItemClick('side-1')}
              >
                <div className="h-[208px] bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] mb-3"></div>
                <h4 className="text-white text-sm font-semibold">Side News 1</h4>
              </div>
              <div 
                className="w-[179px] h-[179px] bg-gray-300 bg-opacity-20 border border-gray-400 rounded-[20px] cursor-pointer hover:bg-opacity-30 transition-all duration-200"
                onClick={() => onNewsItemClick('side-2')}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LauncherNews;
