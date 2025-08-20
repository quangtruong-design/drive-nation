'use client';

import React from 'react';
import { Settings } from 'lucide-react';

interface SettingsCardProps {
  onClick?: () => void;
  className?: string;
}

const SettingsCard: React.FC<SettingsCardProps> = ({ onClick, className = '' }) => {
  return (
    <div 
      className={`relative w-[190px] h-[80px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-white rounded-[10px] overflow-hidden border border-gray-200 transition-all duration-300 hover:bg-gray-50 hover:border-gray-300">
        
        {/* Content Container */}
        <div className="absolute inset-0 flex items-center justify-between px-6">
          {/* Settings Icon */}
          <div className="flex items-center justify-center">
            <Settings className="w-8 h-8 text-[#8E8E8E]" />
          </div>

          {/* SETTINGS Text */}
          <div className="flex items-center justify-center">
            <h2 className="font-black text-[16px] leading-[24px] text-[#8E8E8E] tracking-wider">
              SETTINGS
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsCard;
