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
      className={`relative w-[280px] h-[300px] cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:shadow-[0_0_30px_rgba(255,206,0,0.4)] ${className}`}
      onClick={onClick}
    >
      {/* Main Container */}
      <div className="absolute inset-0 bg-[#FFCE00] rounded-[10px] overflow-hidden transition-all duration-300 hover:bg-[#FFD700]">
        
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

        {/* GIFT DROP Text - Centered */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="font-black text-[40px] leading-[48px] text-black tracking-wider">
            GIFT DROP
          </h2>
        </div>

        {/* SEND A GIFT Text - Bottom */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center">
          <p className="font-normal text-[14px] leading-[18px] text-black">
            SEND A GIFT
          </p>
        </div>
      </div>
    </div>
  );
};

export default GiftDropCard;
