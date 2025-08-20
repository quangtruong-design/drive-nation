'use client';

import React from 'react';
import Image from 'next/image';

interface GiftDropCardProps {
  onClick?: () => void;
  className?: string;
}

const GiftDropCard: React.FC<GiftDropCardProps> = ({ onClick, className = '' }) => {
  return (
    <div 
      className={`relative w-[351px] h-[376px] cursor-pointer transition-transform duration-200 hover:scale-105 ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-[#FFCE00] rounded-[10px] overflow-hidden">
        
        {/* Gift Icon - Top Center */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
          <Image
            src="/images/gift-drop-icon.svg"
            alt="Gift Drop"
            width={80}
            height={80}
            className="w-20 h-20"
            priority
          />
        </div>

        {/* GIFT DROP Text - Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="font-black text-[48px] leading-[56px] text-black tracking-wider">
            GIFT DROP
          </h2>
        </div>

        {/* SEND A GIFT Text - Bottom */}
        <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center">
          <p className="text-black text-[16px] leading-[20px] font-bold">
            SEND A GIFT
          </p>
        </div>
      </div>
    </div>
  );
};

export default GiftDropCard;
