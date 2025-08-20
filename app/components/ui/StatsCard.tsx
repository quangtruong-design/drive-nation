'use client';

import React from 'react';

interface StatsCardProps {
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ className = '' }) => {
  return (
    <div className={`relative w-[200px] h-[60px] rounded-[8px] overflow-hidden ${className}`}>
      {/* Left Section - White Background with "DC" */}
      <div className="absolute left-0 top-0 w-[25%] h-full bg-white flex items-center justify-center">
        <span className="font-black text-black text-lg tracking-wider">DC</span>
      </div>
      
      {/* Right Section - Light Blue-Gray Background with "220,305" */}
      <div className="absolute right-0 top-0 w-[75%] h-full bg-[#8BA4B8]/50 flex items-center justify-center">
        <span className="font-semibold text-white text-lg">220,305</span>
      </div>
    </div>
  );
};

export default StatsCard;
