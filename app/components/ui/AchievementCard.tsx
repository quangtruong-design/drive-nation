'use client';

import React from 'react';
import Image from 'next/image';

interface AchievementCardProps {
  onClick?: () => void;
  className?: string;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ onClick, className = '' }) => {
  return (
    <div 
      className={`relative w-[242px] h-[288px] cursor-pointer transition-transform duration-200 hover:scale-105 -mt-15 ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 top-0 bg-[#65B9FF] rounded-[10px] overflow-hidden">
        
        {/* Achievement Icon - Higher Position */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
          <Image
            src="/images/achievement.svg"
            alt="Achievement"
            width={158}
            height={153}
            className="w-[158px] h-[153px]"
            priority
          />
        </div>

        {/* White Box at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[72px] bg-white"></div>

        {/* ACHIEVEMENT Text - In White Box */}
        <div className="absolute bottom-0 left-0 right-0 h-[72px] flex items-center justify-center">
          <h2 className="font-black text-[24px] leading-[32px] text-black tracking-wider">
            ACHIEVEMENT
          </h2>
        </div>
      </div>
    </div>
  );
};

export default AchievementCard;
