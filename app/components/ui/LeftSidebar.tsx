'use client';

import React from 'react';
import Image from 'next/image';
import { Play, Newspaper, Calendar, Mail, Video } from 'lucide-react';
import Button from './Button';

interface LeftSidebarProps {
  activeSection: 'launcher' | 'game-modes' | 'lets-drive' | 'game-area' | 'news' | 'event' | 'mail' | 'trailer';
  onPlayClick: () => void;
  onNewsClick: () => void;
  onEventClick: () => void;
  onMailClick: () => void;
  onTrailerClick: () => void;
  onLogoClick?: () => void;
  onPlayButtonClick?: () => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({
  onPlayClick,
  onNewsClick,
  onEventClick,
  onMailClick,
  onTrailerClick,
  onLogoClick,
  onPlayButtonClick,
  activeSection = 'launcher'
}) => {
  return (
    <div className="absolute left-0 top-0 w-20 md:w-24 h-full">
      {/* Background with backdrop blur - same as right sidebar */}
      <div className="absolute inset-0 bg-gray-300/10 backdrop-blur-[5px] rounded-l-[40px]"></div>
      
      {/* Logo in top left */}
      <div className="absolute top-6 left-2 md:left-4">
        <button
          onClick={onLogoClick}
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center relative hover:opacity-80 transition-opacity cursor-pointer"
        >
          <Image
            src="/images/Drive-Nation-logo.svg"
            alt="Drive Nation Logo"
            width={71}
            height={28}
            className="w-full h-full"
          />
        </button>
      </div>

      {/* Main Play Button */}
      <div className="absolute top-1/2 left-2 md:left-4 transform -translate-y-1/2">
        <Button
          onClick={onPlayButtonClick || onPlayClick}
          variant="primary"
          size="sm"
          className="w-[45px] h-[45px] md:w-[50px] md:h-[50px] rounded-full p-0 border border-white/20"
        >
          <Play className="w-5 h-5 md:w-6 md:h-6" />
        </Button>
      </div>

      {/* Navigation Icons */}
      <div className="absolute bottom-8 left-2 md:left-4">
        <div className="w-[50px] md:w-[60px] bg-black/20 backdrop-blur-md rounded-[28px] flex flex-col items-center justify-center py-3 md:py-4 space-y-2 md:space-y-3 border border-white/10">
          {/* News - Active state (gray) */}
          <button
            onClick={onNewsClick}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
              activeSection === 'news' 
                ? 'bg-gray-500 hover:bg-gray-600' 
                : 'bg-black hover:bg-gray-800'
            }`}
          >
            <Newspaper className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>

          {/* Event */}
          <button
            onClick={onEventClick}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
              activeSection === 'event' 
                ? 'bg-gray-500 hover:bg-gray-600' 
                : 'bg-black hover:bg-gray-800'
            }`}
          >
            <Calendar className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>

          {/* Mail */}
          <button
            onClick={onMailClick}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
              activeSection === 'mail' 
                ? 'bg-gray-500 hover:bg-gray-600' 
                : 'bg-black hover:bg-gray-800'
            }`}
          >
            <Mail className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>

          {/* Trailer */}
          <button
            onClick={onTrailerClick}
            className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
              activeSection === 'trailer' 
                ? 'bg-gray-500 hover:bg-gray-600' 
                : 'bg-black hover:bg-gray-800'
            }`}
          >
            <Video className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
