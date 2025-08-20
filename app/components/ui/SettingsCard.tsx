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
      className={`relative w-[238px] h-[100px] cursor-pointer ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-white rounded-[10px] overflow-hidden border border-gray-200">
        
        {/* Content Container */}
        <div className="absolute inset-0 flex items-center justify-between px-6">
          {/* Settings Icon */}
          <div className="flex items-center justify-center">
            <Settings className="w-8 h-8 text-[#8E8E8E]" />
          </div>

          {/* SETTINGS Text */}
          <div className="flex items-center justify-center">
            <h2 className="font-black text-[20px] leading-[28px] text-[#8E8E8E] tracking-wider">
              SETTINGS
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsCard;
