'use client';

import React, { useState, useEffect } from 'react';

interface TimeCardProps {
  onClick?: () => void;
  className?: string;
}

const TimeCard: React.FC<TimeCardProps> = ({ onClick, className = '' }) => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours} : ${minutes}`);
    };

    // Update time immediately
    updateTime();
    
    // Update time every second
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className={`relative w-[190px] h-[80px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-[10px] overflow-hidden border border-white/20 transition-all duration-300 hover:bg-white/60 hover:border-white/30">
        
        {/* Content Container */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Time Display */}
          <div className="flex items-center justify-center">
            <h2 className="font-black text-[28px] leading-[36px] text-black tracking-wider">
              {currentTime}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeCard;
